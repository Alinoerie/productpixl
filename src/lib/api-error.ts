import { NextResponse } from "next/server";

export type ApiErrorCode =
  | "UNAUTHORIZED"
  | "NOT_FOUND"
  | "BAD_REQUEST"
  | "INVALID_FORMAT"
  | "INVALID_MODULE_ID"
  | "INSUFFICIENT_CREDITS"
  | "RATE_LIMITED"
  | "INTERNAL_ERROR"
  | "NOT_CONFIGURED"
  | "BRAND_REQUIRED";

export function apiError(
  code: ApiErrorCode,
  message: string,
  status: number
) {
  return NextResponse.json({ error: { code, message } }, { status });
}
