import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

// The .env file lives in the repo root, shared with the backend.
const envDir = fileURLToPath(new URL("..", import.meta.url));

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  if (!loadEnv(mode, envDir).VITE_BACKEND_URL) {
    throw new Error(
      "Missing environment variable VITE_BACKEND_URL. Copy .env.example to .env in the repo root.",
    );
  }

  return {
    envDir,
    plugins: [react(), tailwindcss()],
    build: {
      outDir: "build",
    },
  };
});
