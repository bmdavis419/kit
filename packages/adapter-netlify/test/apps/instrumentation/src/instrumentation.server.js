import { URL } from '$app/env/private';

globalThis.__INSTRUMENTATION_RAN__ = true;
globalThis.__INSTRUMENTATION_ENV_LOADED__ = typeof URL === 'string';
