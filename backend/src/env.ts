import dotenv from "dotenv";
import { fileURLToPath } from "node:url";

// The .env file lives in the repo root, shared with the frontend. The path is the same
// from src/ (tsx) and build/ (node), whatever the working directory is.
// Variables already set in the environment take precedence over the file.
dotenv.config({
  path: fileURLToPath(new URL("../../.env", import.meta.url)),
  quiet: true,
});

function requireEnv(name: string): string {
  const value = process.env[name];
  if (value === undefined || value === "") {
    throw new Error(
      `Missing environment variable ${name}. Copy .env.example to .env in the repo root.`,
    );
  }
  return value;
}

function requirePort(name: string): number {
  const port = Number(requireEnv(name));
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(
      `Environment variable ${name} must be a port number, got "${process.env[name]}".`,
    );
  }
  return port;
}

export const env = {
  backendPort: requirePort("BACKEND_PORT"),
};
