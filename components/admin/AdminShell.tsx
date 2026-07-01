"use client";

import { logoutAdmin } from "@/app/admin/actions";
import { BrandWordmarkStatic } from "@/components/ui/BrandWordmark";
import {
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  QrCode,
  Settings,
  ShoppingBag,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV_ITEMS: {
  href: string;
  label: string;
  icon: typeof LayoutDashboard;
  exact?: boolean;
}[] = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/inventory", label: "Inventory", icon: Package },
  { href: "/admin/qr-generator", label: "QR Generator", icon: QrCode },
  { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-1 flex-col gap-unit px-stack-sm py-stack-sm">
      {NAV_ITEMS.map(({ href, label, icon: Icon, exact }) => {
        const active = exact
          ? pathname === href
          : pathname.startsWith(href);

        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            className={cn(
              "group relative flex items-center gap-stack-sm rounded px-stack-sm py-stack-sm transition-colors",
              active
                ? "bg-inverse-on-surface text-primary"
                : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface",
            )}
          >
            {active && (
              <>
                <span className="absolute left-0 top-1/2 h-stack-md w-unit -translate-y-1/2 rounded-r bg-deep-gold" />
                <span className="absolute left-1 top-1/2 size-unit -translate-y-1/2 rounded-full bg-soft-gold" />
              </>
            )}
            <Icon
              className={cn(
                "size-gutter shrink-0",
                active ? "text-deep-gold" : "text-outline group-hover:text-primary",
              )}
              aria-hidden
            />
            <span className="font-body text-label-md uppercase">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-surface text-on-surface">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-surface-variant bg-surface-container-lowest shadow-ambient lg:flex">
        <div className="border-b border-surface-variant p-gutter">
          <BrandWordmarkStatic />
          <p className="mt-unit font-body text-caption uppercase tracking-wider text-on-surface-variant">
            Admin
          </p>
        </div>
        <SidebarNav />
        <div className="border-t border-surface-variant p-stack-sm">
          <form action={logoutAdmin}>
            <button
              type="submit"
              className="flex w-full items-center gap-stack-sm px-stack-sm py-stack-sm font-body text-label-md uppercase text-on-surface-variant transition-colors hover:text-error"
            >
              <LogOut className="size-gutter" aria-hidden />
              Log Out
            </button>
          </form>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-surface-variant bg-surface-container-lowest px-margin-mobile py-stack-sm lg:hidden">
          <div>
            <BrandWordmarkStatic />
            <p className="font-body text-caption uppercase text-on-surface-variant">
              Admin
            </p>
          </div>
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((open) => !open)}
            className="p-unit text-primary"
          >
            {mobileOpen ? (
              <X className="size-gutter" />
            ) : (
              <Menu className="size-gutter" />
            )}
          </button>
        </header>

        {mobileOpen && (
          <div className="border-b border-surface-variant bg-surface-container-lowest lg:hidden">
            <SidebarNav onNavigate={() => setMobileOpen(false)} />
            <div className="border-t border-surface-variant p-stack-sm">
              <form action={logoutAdmin}>
                <button
                  type="submit"
                  className="flex w-full items-center gap-stack-sm px-stack-sm py-stack-sm font-body text-label-md uppercase text-on-surface-variant transition-colors hover:text-error"
                >
                  <LogOut className="size-gutter" aria-hidden />
                  Log Out
                </button>
              </form>
            </div>
          </div>
        )}

        <main className="flex-1 overflow-x-hidden">{children}</main>
      </div>
    </div>
  );
}
