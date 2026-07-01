// TODO: replace with proper auth (NextAuth, Clerk, or similar) before scaling beyond single-admin use
//
// Simplified launch auth: single shared password from ADMIN_PASSWORD env var,
// stored as an HTTP-only session cookie. NOT production-grade.

export const ADMIN_SESSION_COOKIE = "nykia_admin_session";

export async function createAdminSessionToken(): Promise<string> {
  const password = process.env.ADMIN_PASSWORD ?? "";
  const data = new TextEncoder().encode(`nykia-admin:${password}`);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export function isValidAdminPassword(password: string): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) {
    return false;
  }
  return password === expected;
}

export async function isValidAdminSession(
  sessionValue: string | undefined,
): Promise<boolean> {
  if (!sessionValue) {
    return false;
  }
  const expected = await createAdminSessionToken();
  return sessionValue === expected;
}

// TODO: Replace with the production domain when deploying.
export const ADMIN_SITE_BASE_URL = "https://nykiabluxuryhair.com";

export function buildInventoryQrUrl(wigId: string): string {
  return `${ADMIN_SITE_BASE_URL}/admin/inventory?id=${encodeURIComponent(wigId)}`;
}
