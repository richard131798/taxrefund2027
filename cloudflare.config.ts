import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  accountId: 'YOUR_CLOUDFLARE_ACCOUNT_ID',
  worker: {
    name: 'taxrefund2027',
    entrypoint: './src/worker.ts',
    compatibilityDate: '2026-11-30',
    domains: ['taxrefund2027.com', 'www.taxrefund2027.com'],
    assets: {
      runWorkerFirst: true,
      notFoundHandling: '404-page',
    },
    env: {
      ASSETS: bindings.assets(),
      DB: bindings.d1({
        id: '4d7e62a2-dfa1-4316-a0fa-499c48f77cdd',
        name: 'taxrefund2027-db',
      }),
      ADMIN_PASSWORD: bindings.secret(),
      SESSION_SECRET: bindings.secret(),
      RESEND_API_KEY: bindings.secret(),
      // CREEM_WEBHOOK_SECRET: bindings.secret(), // Uncomment & bind real whsec_... in .env.secrets when Creem Live is enabled
    },
  },
});
