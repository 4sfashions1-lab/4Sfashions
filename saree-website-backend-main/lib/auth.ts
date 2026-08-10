import crypto from "crypto";

export const ADMIN_SESSION_COOKIE = "4s_admin_session";
const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours

// Credentials are read from env so they can be rotated without a code
// change; the values you gave me are the fallback so this works out of
// the box, but set ADMIN_USERNAME / ADMIN_PASSWORD in your real .env
// (see .env.example) rather than relying on the fallback in production.
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "ADMIN@45";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "Admin@4sfashion";

// Secret used to sign the session cookie. Falls back to a derived value so
// local dev works without extra setup, but set ADMIN_SESSION_SECRET in
// production so sessions aren't forgeable from a guessable default.
const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET || "4s-fashion-dev-secret-change-me";

function timingSafeEqual(a: string, b: string) {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function checkAdminCredentials(username: string, password: string) {
  return (
    timingSafeEqual(username, ADMIN_USERNAME) && timingSafeEqual(password, ADMIN_PASSWORD)
  );
}

function sign(payload: string) {
  return crypto.createHmac("sha256", SESSION_SECRET).update(payload).digest("hex");
}

/** Creates a signed "<expiryMs>.<signature>" token to store in the session cookie. */
export function createSessionToken() {
  const expiry = Date.now() + SESSION_TTL_MS;
  const payload = String(expiry);
  return `${payload}.${sign(payload)}`;
}

/** Validates a session token's signature and expiry. */
export function isValidSessionToken(token: string | undefined | null): boolean {
  if (!token) return false;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;
  if (sign(payload) !== signature) return false;
  const expiry = Number(payload);
  if (Number.isNaN(expiry) || Date.now() > expiry) return false;
  return true;
}

export const SESSION_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: SESSION_TTL_MS / 1000,
};
