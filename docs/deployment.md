# Deployment

The landing page runs on the same aaPanel VPS as the admin system:

| Address | What | Where on the server |
|---|---|---|
| https://kidzzy-coders.com | This landing page | `/www/wwwroot/kidzzy-landing`, PM2 process `kidzzy-landing`, port 3001 |
| https://www.kidzzy-coders.com | Redirects to the address above | Same site |
| https://app.kidzzy-coders.com | Admin system (kidzzy-admin repo) | Unchanged |
| https://kidzzy-coders.vercel.app | Old address, redirects to kidzzy-coders.com | Vercel |

## How a deploy works

1. A push to `main` starts `.github/workflows/deploy.yml`.
2. The **build** job runs `npm ci`, lint, typecheck and `next build` on GitHub, with
   `output: "standalone"`. The result is a small folder with `server.js` and only the
   `node_modules` it needs. `public/` and `.next/static/` are copied next to it.
3. The **deploy** job waits for approval on the `production` environment, then:
   - checks that `app/` and `shared/.env` exist on the server,
   - copies the build with `rsync --delete --delay-updates` into `app/`,
   - restarts (or starts the first time) the PM2 process `kidzzy-landing`,
   - checks that https://kidzzy-coders.com answers.

The server never runs `npm install` or a build, so a deploy does not use its little RAM
and CPU. The running site uses about 80 MB of RAM.

Pull requests run only the build job, as a check.

## Server layout

```
/www/wwwroot/kidzzy-landing/
  app/            build copied by the workflow (replaced on every deploy)
  shared/.env     server settings, mode 600, never in git
```

`shared/.env`:

```
PORT=3001
HOSTNAME=127.0.0.1
NODE_ENV=production
SUBSCRIPTIONS_WEBHOOK_URL=<Apps Script web app URL>
SUBSCRIPTIONS_WEBHOOK_SECRET=<same value as WEBHOOK_SECRET in Script Properties>
```

PM2 starts `server.js` with `node --env-file=../shared/.env`, so a change to `.env` needs
`pm2 restart kidzzy-landing`.

`HOSTNAME=127.0.0.1` keeps port 3001 closed to the internet; only Nginx reaches it.

## Nginx (aaPanel)

The site `kidzzy-coders.com` (with `www.kidzzy-coders.com` as a second domain) has:

- a reverse proxy from `/` to `http://127.0.0.1:3001`, which passes the `Host` header,
- a Let's Encrypt certificate for both names, with HTTPS forced.

Next.js itself sends `www` and the old Vercel address to `https://kidzzy-coders.com`
(see `redirects()` in `next.config.ts`).

## GitHub settings (repo motaheresa/kidzzy-coders)

- Environment `production` with a required reviewer.
- Environment secrets: `SSH_HOST`, `SSH_PRIVATE_KEY`, `SSH_KNOWN_HOSTS` (same values as kidzzy-admin).
- Repository variable: `SSH_USER=deploy`.

## Useful commands on the server (as `deploy`)

```
pm2 status
pm2 logs kidzzy-landing --lines 50
pm2 restart kidzzy-landing
```

## Rolling back

Re-run the deploy workflow of an older commit from the Actions tab
("Re-run all jobs"), or revert the commit on `main`.
