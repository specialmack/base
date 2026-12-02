/**
 * Envelope for every backend response, shared by backend and frontend.
 * Check `error` to narrow to the success or failure case.
 */
export type ApiSuccess<T> = { error: false; data: T };
export type ApiFailure = { error: true; message: string };

export type ApiResponse<T> = ApiSuccess<T> | ApiFailure;

/**
 * Wraps a payload in a success envelope. Use `null` for responses without a payload,
 * since `undefined` is dropped when serialized to JSON.
 */
export function createApiSuccess<T>(data: T): ApiSuccess<T> {
  return { error: false, data };
}

export function createApiFailure(message: string): ApiFailure {
  return { error: true, message };
}

/**
 * Checks the envelope shape of a parsed response body. It cannot check the type of `data`.
 */
export function isApiResponse(value: unknown): value is ApiResponse<unknown> {
  if (typeof value !== "object" || value === null || !("error" in value)) {
    return false;
  }

  if (value.error === false) {
    return "data" in value;
  }

  return (
    value.error === true &&
    "message" in value &&
    typeof value.message === "string"
  );
}
