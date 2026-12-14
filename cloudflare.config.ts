import {defineConfig} from 'cf/config';

export default defineConfig({
  worker: {
    name: 'weleda-webcenter-text-export',
    compatibilityDate: '2025-04-04',
    compatibilityFlags: ['nodejs_compat'],
    entrypoint: './workers/app.ts',
    observability: {
      enabled: true,
    },
  },
});
