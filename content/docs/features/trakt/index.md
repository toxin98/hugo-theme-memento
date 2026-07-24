---
lastmod: 2026-07-24T13:00:00.000Z
publishDate: 2026-07-23T18:00:00.000Z
title: Gallery
tags: []
---

![alt text](create-an-api-application.png)
create an API application

![alt text](edit-the-application.png)
edit the application

![alt text](copy-the-client-id.png)
copy the `Client ID`

create `.dev.vars` and write `TRAKT_CLIENT_ID=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`, it's for local development

run `npx wrangler dev`

for deploy, run `npx wrangler secret put TRAKT_CLIENT_ID`
