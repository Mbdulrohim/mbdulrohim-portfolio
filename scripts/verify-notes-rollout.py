"""Validate the ten new exported notes; --live validates the canonical public site."""
from pathlib import Path
import json,re,sys,urllib.request,urllib.error,xml.etree.ElementTree as ET
from html.parser import HTMLParser
from email.utils import parsedate_to_datetime
from urllib.parse import urlsplit
root=Path(__file__).resolve().parents[1]
posts=json.loads((root/'lib/rollout-notes.ts').read_text().split('= ',1)[1].rstrip().removesuffix(';'))
origin='https://mbdulrohim.dev';live='--live'in sys.argv
normal=lambda s:re.sub(r'\s+',' ',s).strip()
class Page(HTMLParser):
 def __init__(self,markup):
  super().__init__();self.text=[];self.headings=[];self.links=[];self.canonicals=[];self.meta={};self.schemas=[];self.h=False;self.script=False;self.ld=False;self.scriptData=[];self.rss=[];self.feed(markup)
 def handle_starttag(self,t,a):
  a=dict(a)
  if t=='h1':self.h=True
  if t in ['script','style']:self.script=True;self.ld=a.get('type')=='application/ld+json';self.scriptData=[]
  if t=='a'and a.get('href'):self.links.append(a['href'])
  if t=='meta':self.meta[a.get('name')or a.get('property')]=a.get('content')
  if t=='link'and a.get('rel')=='canonical':self.canonicals.append(a.get('href'))
  if t=='link'and a.get('type')=='application/rss+xml':self.rss.append(a.get('href'))
 def handle_data(self,s):
  if self.script:
   if self.ld:self.scriptData.append(s)
  else:
   self.text.append(s)
   if self.h:self.headings.append(s)
 def handle_endtag(self,t):
  if t in ['p','h1','h2','h3','li','dd','dt','td','th','div','section','header','figure','span']:self.text.append(' ')
  if t=='h1':self.h=False
  if t in ['script','style']:
   if self.ld:
    v=json.loads(''.join(self.scriptData));self.schemas.extend(v if isinstance(v,list)else[v])
   self.script=False;self.ld=False
cache={}
def read(path):
 if path in cache:return cache[path]
 if live:
  try: response=urllib.request.urlopen(urllib.request.Request(origin+path,headers={'User-Agent':'PublicationVerification/1.0','Cache-Control':'no-cache'}),timeout=40)
  except urllib.error.HTTPError as error: raise AssertionError(f'{path}: HTTP {error.code}') from error
  with response:
   assert response.status==200 and response.url.rstrip('/')==(origin+path).rstrip('/'),(path,response.url)
   result=response.read().decode()
 else:
  p=root/'out'/path.lstrip('/')
  if path=='/':p=p/'index.html'
  elif not p.suffix:p=p.with_suffix('.html')
  result=p.read_text()
 cache[path]=result;return result
assert len(posts)==10 and len({p['slug']for p in posts})==10
index=Page(read('/notes'));site=Page(read('/'));sitemap=ET.fromstring(read('/sitemap.xml'));locs={x.text for x in sitemap.iter()if x.tag.endswith('loc')};rss=ET.fromstring(read('/notes/rss.xml'));items={i.findtext('link'):i for i in rss.findall('./channel/item')};assert len(items)>=18
assert '/notes'in site.links and '/notes/rss.xml'in index.links
links=set()
def mdPlain(s):
 s=re.sub(r'\[([^\]]+)\]\([^)]*\)',r'\1',s)
 return normal(s.replace('`','').replace('**',''))
for post in posts:
 path='/notes/'+post['slug'];markup=read(path);p=Page(markup);text=normal(''.join(p.text))
 assert p.headings==[post['title']],(path,p.headings)
 assert p.meta['description']==post['description']
 assert p.canonicals==[origin+path]
 assert 'noindex'not in p.meta.get('robots','')
 assert origin+'/notes/rss.xml'in p.rss,(path,'missing RSS alternate')
 assert path in index.links and path in site.links and origin+path in locs
 assert 'Published 20 Dec 2026'in text and 'Editorial date: '+post['editorialDate']in text
 assert post['summary']in text
 # Check prose outside script/data payloads, not just the hydration transport.
 body=(root/'content/notes'/(post['slug']+'.mdx')).read_text();withoutCode=re.sub(r'```[\s\S]*?```','',body)
 for block in withoutCode.split('\n\n'):
  if not block.strip():continue
  expected=mdPlain(re.sub(r'^##?\s+','',block))
  assert expected in text,(path,'missing visible prose',expected[:75])
 article=[v for v in p.schemas if v.get('@type')=='TechArticle'];assert len(article)==1
 a=article[0];assert a['headline']==post['title']and a['datePublished']==post['published']and a['dateModified']==post['published']
 assert a['url']==origin+path and a['mainEntityOfPage']==origin+path
 faq=[v for v in p.schemas if v.get('@type')=='FAQPage'];assert len(faq)==1 and len(faq[0]['mainEntity'])==len(post['faq'])
 for question,expected in zip(faq[0]['mainEntity'],post['faq']):
  assert question['name']==expected['question'] and question['acceptedAnswer']['text']==expected['answer']
  assert expected['question']in text and expected['answer']in text
 assert parsedate_to_datetime(items[origin+path].findtext('pubDate')).date().isoformat()==post['published']
 # Cloudflare rewrites mailto anchors through its browser email-protection service; those are not document routes.
 links.update(h for h in p.links if h.startswith('/')and not h.startswith('//')and not h.startswith('/cdn-cgi/'))
for path in links:
 clean=urlsplit(path).path
 if clean=='/notes/rss.xml':continue
 assert Page(read(clean)).headings,(path,'missing visible main heading')
print(json.dumps(dict(mode='public production'if live else'local Next static export',newArticles=10,totalRSSArticles=len(items),internalLinksChecked=len(links),checks='Visible full prose outside scripts, H1, metadata/canonicals, true publication and separate editorial dates, TechArticle/visible FAQ schema, native homepage/index, sitemap, RSS and all internal links'),indent=2))
