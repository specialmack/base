import { sampleLogging } from "@base/common";
import { getRequest } from "./request.js";

const baseUrl = import.meta.env.VITE_BACKEND_URL;

class Api {
  async pingBackend(): Promise<string> {
    console.log("PING");
    sampleLogging();

    return getRequest<string>(`${baseUrl}/ping`);
  }
}

export const API = new Api();
