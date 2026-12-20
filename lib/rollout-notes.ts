import type { Note } from './notes';

export const ROLLOUT_NOTES: Note[] = [
  {
    "no": "AN-009",
    "slug": "static-storefront-catalogue-snapshot",
    "title": "How should a static storefront share its catalogue snapshot?",
    "metaTitle": "Sharing one catalogue snapshot with React",
    "description": "Render the storefront and initialise React from the same catalogue snapshot, then revalidate after hydration without trusting cached prices at checkout.",
    "summary": "Fetch one catalogue snapshot for the build, render every page from it, and give the browser that same initial data. Revalidating after hydration is a separate operation. Checkout still needs the server’s current commercial rules.",
    "published": "2026-12-20",
    "editorialDate": "2026-12-11",
    "subject": "Web publishing engineering",
    "facts": [
      {
        "parameter": "Rendering boundary",
        "value": "One immutable build snapshot"
      },
      {
        "parameter": "Client boundary",
        "value": "Same initial data, then revalidation"
      },
      {
        "parameter": "Authority",
        "value": "Server validates the actual order"
      }
    ],
    "tags": [
      "Web engineering",
      "Static publishing",
      "static"
    ],
    "faq": [
      {
        "question": "Does the snapshot make the catalogue permanently current?",
        "answer": "No. It makes the initial render coherent. Revalidation and server-side order validation still handle changes after the build."
      },
      {
        "question": "Should hydration warnings be suppressed for prices?",
        "answer": "First investigate the source and timing of the two values. Hiding a warning does not establish which price the order endpoint will accept."
      }
    ]
  },
  {
    "no": "AN-010",
    "slug": "canonical-urls-static-export",
    "title": "How do static exports keep canonical URLs consistent?",
    "metaTitle": "Canonical URLs across a static export",
    "description": "Choose the final served URL once and reuse it in links, canonical metadata, structured data, feeds and the sitemap; verify the production redirects.",
    "summary": "Choose the URL that production actually serves successfully and derive every public reference from that policy. Directory exports and file-style exports can have different slash behaviour. Verify the result over HTTP instead of assuming the development server represents it.",
    "published": "2026-12-20",
    "editorialDate": "2026-12-12",
    "subject": "Web publishing engineering",
    "facts": [
      {
        "parameter": "Policy input",
        "value": "Production response and redirects"
      },
      {
        "parameter": "Shared output",
        "value": "Links, canonical, schema, feed, sitemap"
      },
      {
        "parameter": "Limit",
        "value": "Canonical is a search signal"
      }
    ],
    "tags": [
      "Web engineering",
      "Static publishing",
      "static"
    ],
    "faq": [
      {
        "question": "Should every static site use trailing slashes?",
        "answer": "No. Choose the convention that matches the site’s production output and redirect policy, then use it consistently."
      },
      {
        "question": "Does a canonical tag guarantee that URL is indexed?",
        "answer": "No. It is a canonicalisation signal. Search engines consider other information and may choose a different representative."
      }
    ]
  },
  {
    "no": "AN-011",
    "slug": "json-ld-html-serialization",
    "title": "How do you safely embed JSON-LD inside an HTML script?",
    "metaTitle": "Serialising JSON-LD safely in HTML",
    "description": "Treat JSON serialisation and HTML script embedding as separate boundaries, escape less-than characters and check that structured data round-trips correctly.",
    "summary": "JSON.stringify produces JSON, but placing that JSON inside an HTML script adds another parsing boundary. Escape less-than characters in the serialised string before embedding it. Keep schema values faithful to the visible page.",
    "published": "2026-12-20",
    "editorialDate": "2026-12-13",
    "subject": "Web publishing engineering",
    "facts": [
      {
        "parameter": "Data format",
        "value": "JSON-LD"
      },
      {
        "parameter": "Embedding context",
        "value": "HTML script text"
      },
      {
        "parameter": "Verification",
        "value": "Parse HTML, then parse the JSON"
      }
    ],
    "tags": [
      "Web engineering",
      "Static publishing",
      "JSON"
    ],
    "faq": [
      {
        "question": "Is JSON.stringify alone sufficient for every HTML context?",
        "answer": "No. It serialises JSON. The surrounding HTML context still needs an appropriate embedding strategy."
      },
      {
        "question": "Should FAQ schema contain additional invisible answers?",
        "answer": "No. Keep the structured questions and answers aligned with the content readers can see."
      }
    ]
  },
  {
    "no": "AN-012",
    "slug": "publication-editorial-revision-dates",
    "title": "Which date belongs in an article’s publication metadata?",
    "metaTitle": "Publication, revision and editorial dates",
    "description": "Keep publication separate from editorial grouping and substantive revision dates, then use those meanings consistently across the visible page and feeds.",
    "summary": "datePublished describes when the article was published, while dateModified describes a genuine revision. An editorial date can organise a series without changing either fact. Label it separately and keep all machine-readable publication references consistent.",
    "published": "2026-12-20",
    "editorialDate": "2026-12-14",
    "subject": "Web publishing engineering",
    "facts": [
      {
        "parameter": "Publication",
        "value": "First public release"
      },
      {
        "parameter": "Modification",
        "value": "Substantive content revision"
      },
      {
        "parameter": "Editorial date",
        "value": "Clearly labelled series context"
      }
    ],
    "tags": [
      "Web engineering",
      "Static publishing",
      "datePublished"
    ],
    "faq": [
      {
        "question": "Can an editorial series use dates from before release?",
        "answer": "Yes, as clearly labelled editorial context. Keep the actual publication date separate and do not imply the page was publicly available earlier."
      },
      {
        "question": "Does a rebuild make an article newly modified?",
        "answer": "Not by itself. Use a modification date for a meaningful content revision, with a separate policy for deployment records."
      }
    ]
  },
  {
    "no": "AN-013",
    "slug": "rss-feed-from-content-registry",
    "title": "How do you generate an RSS feed from an article registry?",
    "metaTitle": "An RSS feed from the article registry",
    "description": "Generate RSS items from the same published registry as the article index, with stable canonical GUIDs, correctly escaped XML and original publication dates.",
    "summary": "Use the published article registry as the feed source and derive each item’s URL, identity and publication date from it. Serialise XML correctly and parse the generated file before release. A feed is another representation of the catalogue, not a second editorial database.",
    "published": "2026-12-20",
    "editorialDate": "2026-12-15",
    "subject": "Web publishing engineering",
    "facts": [
      {
        "parameter": "Format",
        "value": "RSS 2.0, valid XML"
      },
      {
        "parameter": "Item identity",
        "value": "Stable GUID"
      },
      {
        "parameter": "Source",
        "value": "Same published registry as the index"
      }
    ],
    "tags": [
      "Web engineering",
      "Static publishing",
      "generate"
    ],
    "faq": [
      {
        "question": "Should a rebuild assign new GUIDs to existing articles?",
        "answer": "No. Keep item identity stable so feed readers can recognise an existing entry across releases."
      },
      {
        "question": "Can an HTML fallback count as a working RSS endpoint?",
        "answer": "No. Fetch the feed path and parse the response as XML; a successful HTTP status alone does not establish that the feed was served."
      }
    ]
  },
  {
    "no": "AN-014",
    "slug": "static-note-registry-mdx-bodies",
    "title": "How do you keep static MDX routes and their metadata together?",
    "metaTitle": "Keeping MDX routes and metadata together",
    "description": "Use one published-note registry for route parameters, metadata and discovery, and verify that every entry resolves to a statically imported MDX body.",
    "summary": "A published-note registry can drive static route parameters, metadata, the index and discovery files. Each entry still needs a resolvable body at build time. Check both directions so an entry without prose and a body without a publication record are caught early.",
    "published": "2026-12-20",
    "editorialDate": "2026-12-16",
    "subject": "Web publishing engineering",
    "facts": [
      {
        "parameter": "Registry",
        "value": "Published route and metadata"
      },
      {
        "parameter": "Body map",
        "value": "Statically imported MDX components"
      },
      {
        "parameter": "Invariant",
        "value": "One body per published registry entry"
      }
    ],
    "tags": [
      "Web engineering",
      "Static publishing",
      "Next"
    ],
    "faq": [
      {
        "question": "Is a route parameter list sufficient without the MDX body?",
        "answer": "No. The exported route must resolve to a real body and render successfully during the build."
      },
      {
        "question": "Should review drafts be included by scanning every MDX file?",
        "answer": "Only if publication state is explicitly filtered. A file’s existence does not mean it is approved for the public registry."
      }
    ]
  },
  {
    "no": "AN-015",
    "slug": "anchors-with-client-navigation",
    "title": "How can client-side navigation preserve ordinary link behaviour?",
    "metaTitle": "Ordinary links with client-side navigation",
    "description": "Use real anchors with useful hrefs, and intercept only the unmodified primary click when the client router can complete the navigation.",
    "summary": "Keep navigation as an anchor with a real href, then enhance the ordinary primary click when a client router is ready. Leave modified clicks and other native link actions alone. The address must also resolve without the current JavaScript state.",
    "published": "2026-12-20",
    "editorialDate": "2026-12-17",
    "subject": "Web publishing engineering",
    "facts": [
      {
        "parameter": "Baseline",
        "value": "Anchor with a real href"
      },
      {
        "parameter": "Enhancement",
        "value": "Unmodified primary click only"
      },
      {
        "parameter": "Fallback",
        "value": "Address resolves directly"
      }
    ],
    "tags": [
      "Web engineering",
      "Static publishing",
      "SPA"
    ],
    "faq": [
      {
        "question": "Should a filter control also become a link?",
        "answer": "Not automatically. A button is suitable for an action; use a link when the control navigates to a meaningful address."
      },
      {
        "question": "Can a framework Link replace a custom interception helper?",
        "answer": "Yes. Use its documented behaviour and verify the resulting href, modified-click behaviour and direct destination response."
      }
    ]
  },
  {
    "no": "AN-016",
    "slug": "tenant-scoped-cms-import-identity",
    "title": "How should a CMS import identify an entry within a tenant?",
    "metaTitle": "Tenant-scoped identity for CMS imports",
    "description": "Combine an authorised tenant context with stable source identity, database uniqueness and explicit collision checks before treating an import retry as safe.",
    "summary": "Identify imported content by a stable source key within an authorised tenant, backed by database uniqueness. A retry should recognise that identity rather than create a second article. Slug collisions and changed payloads still need explicit handling.",
    "published": "2026-12-20",
    "editorialDate": "2026-12-18",
    "subject": "Web publishing engineering",
    "facts": [
      {
        "parameter": "Boundary",
        "value": "Authorised tenant context"
      },
      {
        "parameter": "Identity",
        "value": "Tenant plus stable source key"
      },
      {
        "parameter": "Collision policy",
        "value": "Check existing content; do not silently overwrite"
      }
    ],
    "tags": [
      "Web engineering",
      "Static publishing",
      "tenant"
    ],
    "faq": [
      {
        "question": "Does DO NOTHING prove an import retry succeeded correctly?",
        "answer": "No. It only reports a conflict outcome. Check that the existing record represents the intended entry and that no unrelated content was changed."
      },
      {
        "question": "May an importer disable tenant protections to simplify publishing?",
        "answer": "No. Keep the established authorisation boundary and database restrictions; use a narrowly scoped operation for the intended tenant."
      }
    ]
  },
  {
    "no": "AN-017",
    "slug": "json-import-attributes-build-chain",
    "title": "Why can a JSON import work locally and fail during deployment?",
    "metaTitle": "JSON imports across the deployment toolchain",
    "description": "Check every parser and runtime in the build chain when JSON import syntax behaves differently locally and during deployment.",
    "summary": "A deployment can parse a module through a different toolchain from the one that ran it locally. JSON import attributes depend on the relevant host and parser support. Check the whole chain before changing syntax or choosing a different data-loading boundary.",
    "published": "2026-12-20",
    "editorialDate": "2026-12-19",
    "subject": "Web publishing engineering",
    "facts": [
      {
        "parameter": "Language feature",
        "value": "Import attributes"
      },
      {
        "parameter": "Compatibility boundary",
        "value": "Every parser and runtime that reads the module"
      },
      {
        "parameter": "Alternative",
        "value": "A reviewed generated data module, where appropriate"
      }
    ],
    "tags": [
      "Web engineering",
      "Static publishing",
      "JSON"
    ],
    "faq": [
      {
        "question": "Is removing the import attribute always a safe fix?",
        "answer": "No. A host can require an attribute for JSON modules. Check the relevant runtime and parser requirements before changing the form."
      },
      {
        "question": "Does a frontend build test an edge-function compiler too?",
        "answer": "Only if that command actually includes the function compilation. Verify the production build stages rather than assuming they share a parser."
      }
    ]
  },
  {
    "no": "AN-018",
    "slug": "type-only-imports-content-registries",
    "title": "Why use type-only imports in a content registry?",
    "metaTitle": "Type-only imports in content registries",
    "description": "Use import type for metadata contracts that are needed only by the type checker, and inspect runtime dependencies separately from type relationships.",
    "summary": "A metadata module can need another module’s type without needing its runtime values. import type makes that distinction explicit and is erased from emitted JavaScript. Runtime helpers still form real dependencies and need their own dependency design.",
    "published": "2026-12-20",
    "editorialDate": "2026-12-20",
    "subject": "Web publishing engineering",
    "facts": [
      {
        "parameter": "Contract",
        "value": "Compile-time metadata shape"
      },
      {
        "parameter": "Syntax",
        "value": "import type"
      },
      {
        "parameter": "Runtime check",
        "value": "Inspect value imports separately"
      }
    ],
    "tags": [
      "Web engineering",
      "Static publishing",
      "TypeScript"
    ],
    "faq": [
      {
        "question": "Does import type validate CMS JSON at runtime?",
        "answer": "No. It supplies a compile-time contract. External data still needs validation at the application boundary."
      },
      {
        "question": "Does a type-only import remove every circular dependency?",
        "answer": "No. It removes that type-only relationship from emitted JavaScript. Cycles formed by value imports need separate attention."
      }
    ]
  }
];
