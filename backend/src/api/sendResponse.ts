import {
  type ApiResponse,
  createApiFailure,
  createApiSuccess,
} from "@base/common";
import type { ErrorRequestHandler, Response } from "express";

/**
 * Sends `data` in a success envelope. Pass `null` for responses without a payload.
 */
export function sendSuccessResponse<T>(
  response: Response<ApiResponse<T>>,
  data: T,
  status = 200,
): void {
  response.status(status).json(createApiSuccess(data));
}

/**
 * Sends a failure envelope with the error's message.
 * Defaults to 500; pass a 4xx status for errors caused by the request.
 */
export function sendFailureResponse(
  response: Response<ApiResponse<never>>,
  error: unknown,
  status = 500,
): void {
  response.status(status).json(createApiFailure(getErrorMessage(error)));
}

/**
 * Last middleware: turns errors thrown in route handlers (Express 5 also catches rejected
 * promises) into a failure envelope instead of Express's default HTML error page.
 */
export const apiErrorHandler: ErrorRequestHandler = (
  error,
  _request,
  response,
  next,
) => {
  if (response.headersSent) {
    next(error);
    return;
  }

  console.error(error);
  sendFailureResponse(response, error, getErrorStatus(error));
};

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;
  return "Unknown error";
}

// Errors from Express middleware (e.g. invalid JSON from express.json()) carry an HTTP status.
function getErrorStatus(error: unknown): number {
  if (typeof error === "object" && error !== null && "status" in error) {
    const { status } = error;
    if (typeof status === "number" && status >= 400 && status < 600)
      return status;
  }
  return 500;
}
