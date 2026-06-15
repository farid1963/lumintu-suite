import crypto from "crypto";

export function generateCsrfToken() {
  return crypto
    .randomBytes(32)
    .toString("hex");
}

export function verifyCsrfToken(
  token?: string,
  expected?: string
) {
  if (!token) {
    return false;
  }

  if (!expected) {
    return false;
  }

  return token === expected;
}