# Blog articles

Each `.md` file in this folder is one article. The file name becomes the address:
`betting-on-stencil.md` is published at `/blog/betting-on-stencil`.

Start every file with this header, then write the article in regular Markdown below it:

```
---
title: The article title
date: 2026-11-30
side: engineering
summary: One or two sentences shown on the home page and the blog list.
tags: Stencil, Web Components
---
```

- `side` is `engineering`, `design`, or `both`. It decides which side of the site lists the article.
- `date` is `YYYY-MM-DD`. Newest articles show first.
- `tags` is optional, comma separated.
- Images can go in `public/blog/` and be referenced as `![Alt text](/blog/image.webp)`.
- Files whose name starts with `_` are drafts and are not published.

This README is ignored by the site.
