# TaxRefund2027

Estimate your 2027 IRS federal tax refund with 7-bracket math, $2,200 Child Tax Credit, qualified overtime deduction, EITC, and PATH Act direct deposit dates.

**Live Web App:** [https://taxrefund2027.com/](https://taxrefund2027.com/)

## Key Highlights
- **Free & Browser-First**: Runs directly in the browser with zero signup required.
- **Fast Edge Delivery**: Built with Astro static generation and Cloudflare Workers.
- **Read-Only MCP Server**: Exposes a public Streamable HTTP Model Context Protocol endpoint at `https://taxrefund2027.com/mcp` (server card: `https://taxrefund2027.com/mcp/server-card`).

## Local Development
```bash
npm install
npm run dev
npm run build
```

## Configuration
Copy `wrangler.toml` / `wrangler.jsonc` placeholders (`YOUR_CLOUDFLARE_ACCOUNT_ID`, `YOUR_D1_DATABASE_ID`) to your own Cloudflare account before deploying.

---
Website: https://taxrefund2027.com/
