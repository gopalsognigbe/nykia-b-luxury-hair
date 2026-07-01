// Page: Admin root — redirects to inventory

import { redirect } from "next/navigation";

export default function AdminPage() {
  redirect("/admin/inventory");
}
