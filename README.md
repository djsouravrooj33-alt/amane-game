# Amane 12-Game Hub (Cloudflare Workers + Durable Objects)

## Setup Instructions
1. `@BotFather`-e giye `@amane_ai_bot`-er **Inline Mode -> Turn On** ebong **Inline Feedback -> 100%** koro.
2. Tomar 3-te channel (`@amane_friends`, `@amanefriends`, `@amane_friends_backup`)-e `@amane_ai_bot`-ke **Admin** banao jate bot member join check korte pare.
3. GitHub repo-te `worker.js` ebong `wrangler.toml` upload kore Cloudflare Workers-er sathe connect koro (ba Termux theke `npx wrangler deploy` chalao).
4. Deploy shesh hole browser-e open koro: `https://tomar-worker-url.workers.dev/setup`
