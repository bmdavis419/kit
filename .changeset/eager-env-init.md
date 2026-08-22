---
'@sveltejs/kit': patch
'@sveltejs/adapter-node': patch
'@sveltejs/adapter-cloudflare': patch
'@sveltejs/adapter-vercel': patch
'@sveltejs/adapter-netlify': patch
---

fix: populate env vars before `instrumentation.server.js` is evaluated
