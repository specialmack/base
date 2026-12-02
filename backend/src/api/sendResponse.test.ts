import type { Response } from "express";
import { sendFailureResponse, sendSuccessResponse } from "./sendResponse.js";

function createResponseMock() {
  const response = { status: vi.fn(), json: vi.fn() };
  response.status.mockReturnValue(response);
  return response;
}

describe("sendResponse", () => {
  it("sends a success envelope", () => {
    const response = createResponseMock();

    sendSuccessResponse(response as unknown as Response, "pong");

    expect(response.status).toHaveBeenCalledWith(200);
    expect(response.json).toHaveBeenCalledWith({ error: false, data: "pong" });
  });

  it("sends a failure envelope", () => {
    const response = createResponseMock();

    sendFailureResponse(response as unknown as Response, new Error("boom"));

    expect(response.status).toHaveBeenCalledWith(500);
    expect(response.json).toHaveBeenCalledWith({
      error: true,
      message: "boom",
    });
  });
});
