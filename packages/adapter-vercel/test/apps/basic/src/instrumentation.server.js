import { VERCEL } from '$app/env/private';

globalThis.__INSTRUMENTATION_ENV_LOADED__ = VERCEL === '1';
