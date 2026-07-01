"use server";

import {
  ADMIN_SESSION_COOKIE,
  createAdminSessionToken,
  isValidAdminPassword,
} from "@/lib/admin-auth";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// TODO: replace with proper auth (NextAuth, Clerk, or similar) before scaling beyond single-admin use

export async function loginAdmin(
  _prevState: { error?: string } | undefined,
  formData: FormData,
): Promise<{ error?: string } | undefined> {
  const password = String(formData.get("password") ?? "");

  if (!isValidAdminPassword(password)) {
    return { error: "Invalid password. Please try again." };
  }

  const cookieStore = await cookies();
  const token = await createAdminSessionToken();

  cookieStore.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  redirect("/admin");
}

export async function logoutAdmin() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_SESSION_COOKIE);
  redirect("/admin/login");
}
