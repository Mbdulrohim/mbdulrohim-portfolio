import fs from 'node:fs';
import path from 'node:path';
const dir='docs/blog-publications';
const records=fs.readdirSync(dir).filter(n=>/^daily-.*\.json$/.test(n)).map(n=>JSON.parse(fs.readFileSync(path.join(dir,n),'utf8'))).filter(r=>r.publicationPrecision==='day');
function walk(dir){for(const n of fs.readdirSync(dir)){const p=path.join(dir,n);if(fs.statSync(p).isDirectory())walk(p);else if(n.endsWith('.xml')){let s=fs.readFileSync(p,'utf8'),changed=false;if(!s.includes('<rss'))continue;for(const r of records){s=s.replace(/<item>[\s\S]*?<\/item>/g,item=>{if(!item.includes(r.slug))return item;changed=true;return item.replace(/<pubDate>[\s\S]*?<\/pubDate>/,`<dc:date>${r.date}</dc:date>`);});}if(changed){if(!s.includes('xmlns:dc='))s=s.replace('<rss ','<rss xmlns:dc="http://purl.org/dc/elements/1.1/" ');fs.writeFileSync(p,s);}}}}
walk(fs.existsSync('out')?'out':'dist');
