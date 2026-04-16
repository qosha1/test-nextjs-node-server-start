# test-nextjs-node-server-start

Reproduction for full-platform-3l7e.

A Next.js 14 monorepo-style project (`web-app/`) whose `package.json` start script
is `node server.js` — a custom-server pattern that requires Next.js standalone
output to be relocated to the working dir root. With a stock `next build`, no
`server.js` exists at `/app/web-app/server.js`, so the container exits at
startup with `MODULE_NOT_FOUND`.

The fix should detect this pattern in `BuildInspector.infer_start_command` and
fall through to `npx next start -H 0.0.0.0 -p 8000` so the Dockerfile's
standalone fallback isn't shadowed by a broken `RUN_COMMAND=npm run start`.
