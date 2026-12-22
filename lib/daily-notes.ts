import type { Note } from "./notes";
export const DAILY_NOTES: Note[] = [
  {
    "no": "AN-019",
    "slug": "verify-production-git-remote-before-release",
    "title": "How do you identify the Git remote that actually feeds production?",
    "summary": "Identify the hosting project’s configured source repository and branch, then match its successful deployed commit. A local remote named origin is a convention, not proof of production ownership. A public mirror can be valid source code while still being the wrong release destination.",
    "description": "Match the hosting project’s source repository, branch and deployed commit before releasing from a checkout with multiple remotes or a public mirror.",
    "metaTitle": "Verify the Git remote that feeds production",
    "published": "2026-12-22",
    "subject": "Web publishing engineering",
    "facts": [
      {
        "parameter": "Source evidence",
        "value": "Hosting project, repository, branch and deployed commit"
      },
      {
        "parameter": "Local convention",
        "value": "Remote names do not establish production ownership"
      }
    ],
    "tags": [
      "Web engineering",
      "Release operations"
    ],
    "faq": [
      {
        "question": "Does origin always feed production?",
        "answer": "No. Inspect the configured hosting source and the remote URL rather than relying on the local name."
      },
      {
        "question": "Does a push prove a website is live?",
        "answer": "No. Verify the matching deployment and its intended public result."
      }
    ]
  }
];
