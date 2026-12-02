import { type ApiResponse, sampleLogging } from "@base/common";
import express, { type Response } from "express";
import cors from "cors";
import {
  apiErrorHandler,
  sendFailureResponse,
  sendSuccessResponse,
} from "./api/sendResponse.js";
import { env } from "./env.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/ping", (_req, res: Response<ApiResponse<string>>) => {
  console.log("PINGED");
  sampleLogging();
  sendSuccessResponse(res, "pong");
});

// Must be registered after all routes.
app.use((req, res: Response<ApiResponse<never>>) => {
  sendFailureResponse(res, `Not found: ${req.method} ${req.path}`, 404);
});
app.use(apiErrorHandler);

app.listen(env.backendPort, () => {
  console.log(`Server is running on http://localhost:${env.backendPort}`);
});
