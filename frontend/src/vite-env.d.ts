/// <reference types="vite/client" />

// Variables from the root .env file that are exposed to the frontend (VITE_ prefix only).
interface ImportMetaEnv {
  readonly VITE_BACKEND_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
