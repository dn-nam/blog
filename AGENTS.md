# AGENTS.md

- The site is a Next.js app in `web/`. Run every command below from there.
- Install: `npm ci`. Preview: `npm run dev`. Before pushing: `npm run lint` and `npm run build`.
- Vercel (project `personal-site`, root directory `web`) publishes every push to `main` at https://namdinh.xyz.
- The contact form emails through Resend and stores nothing. Its variables are in `web/.env.example`.
- `mcp/` is the old blog's MCP server, a Cloudflare Worker that is still deployed. The blog it reads and writes was removed from this repo.
