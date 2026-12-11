# Deriv Cloud Bot (Cloudflare Workers)

A demo-first M1 candle-direction bot. A completed green one-minute candle signals CALL/UP; a completed red candle signals PUT/DOWN; doji candles are skipped. The bot uses one open contract at a time and one-minute CALL/PUT contracts.

## Important operating limitation

This initial hosted build serves the dashboard from Cloudflare Workers, but the trading loop and Deriv WebSocket run in the browser tab. Keep the dashboard open and the device online while it is trading. Closing the tab, sleeping the device, or losing the connection stops the bot. It is not an always-on background trading service. Do not assume the bot can manage a position after the browser disconnects.

## Configure Deriv OAuth

1. Sign in at https://developers.deriv.com and create a new OAuth application.
2. Set its exact redirect URL to your deployed site root, for example `https://YOUR-WORKER.workers.dev/`.
3. Copy the OAuth Client ID.
4. In Cloudflare Workers & Pages, open this Worker → Settings → Variables and set `DERIV_CLIENT_ID` to that value. Or replace `YOUR_DERIV_CLIENT_ID` in `wrangler.toml` before deploying.
5. The app requests `trade account_manage` scopes. The OAuth client must allow those scopes.

The browser uses Authorization Code + PKCE. The access token stays in the current tab's session memory and is not written to the repository. The token exchange is shown in the app source; for a multi-user public deployment, move token exchange and encrypted session storage fully server-side before sharing the app.

## Deploy

Requires Node.js and a Cloudflare account.

```bash
npm install
npx wrangler login
npx wrangler deploy
```

Open the Workers URL, authorize with Deriv, choose a **demo** account, set the market and stake, and press **Start bot (demo)**.

## Defaults

- Market: R_100
- Stake: 1.00 account currency units
- Combined session take-profit: 0.50
- Combined session stop-loss: 0.10
- Contract duration: 1 minute
- One open trade at a time

## Risk controls and limitations

- The bot refuses non-demo account IDs in this starter build.
- Stop-loss and take-profit are checked against the sum of currently open bot contract P/L. When either limit is hit, the bot stops opening new trades and attempts to sell open contracts where the API marks them sellable; contracts that cannot be sold are monitored until settlement.
- Once the limit is reached and all tracked contracts settle, the bot remains paused. Press Start again to resume.
- The strategy is a simple candle-colour rule, not a predictive model. It can lose money. Test in demo and verify contract availability, minimum stake, and currency on your account before use.
- The app does not guarantee execution at a particular price. It uses the fresh Deriv proposal ask price as the buy price cap.

## API references

- Deriv OAuth and options workflow: https://developers.deriv.com/docs/workflows/
- Deriv best practices: https://developers.deriv.com/docs/best-practices/
- Cloudflare Workers static assets: https://developers.cloudflare.com/workers/static-assets/
