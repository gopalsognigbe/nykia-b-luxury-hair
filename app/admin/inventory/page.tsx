"use client";

import type { WigInventoryStatus } from "@/lib/admin/inventory";
import {
  inventorySummary,
  wigInventory,
} from "@/lib/admin/inventory";
import {
  ChevronLeft,
  ChevronRight,
  Filter,
  MoreVertical,
  QrCode,
  Search,
  SortAsc,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

const STATUS_STYLES: Record<WigInventoryStatus, string> = {
  "IN STOCK":
    "border-surface-variant bg-inverse-on-surface text-on-surface",
  SOLD: "border-surface-variant bg-surface text-on-surface-variant opacity-70",
  "IN PRODUCTION":
    "border-soft-gold bg-soft-gold/30 text-tertiary-container",
};

function StatusBadge({ status }: { status: WigInventoryStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-stack-sm py-unit",
        "font-body text-caption uppercase tracking-wider",
        STATUS_STYLES[status],
      )}
    >
      {status}
    </span>
  );
}

export default function AdminInventoryPage() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return wigInventory;
    }
    return wigInventory.filter(
      (item) =>
        item.id.toLowerCase().includes(normalized) ||
        item.styleName.toLowerCase().includes(normalized) ||
        item.color.toLowerCase().includes(normalized),
    );
  }, [query]);

  return (
    <div className="px-margin-mobile py-stack-md lg:px-gutter lg:py-stack-lg">
      <header className="mb-stack-md flex flex-wrap items-end justify-between gap-stack-sm">
        <div>
          <p className="font-body text-label-md uppercase text-on-surface-variant">
            Stock Management
          </p>
          <h1 className="font-headline text-headline-md text-primary">
            Wig Inventory
          </h1>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-unit rounded bg-primary px-gutter py-stack-sm font-body text-label-md uppercase text-on-primary shadow-ambient transition-colors hover:bg-deep-gold"
        >
          Add New Wig
        </button>
      </header>

      <div className="mb-stack-md grid grid-cols-1 gap-stack-sm md:grid-cols-3">
        {[
          { label: "Total Units", value: inventorySummary.totalUnits },
          { label: "Available", value: inventorySummary.available },
          { label: "Sold (30 Days)", value: inventorySummary.soldLast30Days },
        ].map((card, index) => (
          <div
            key={card.label}
            className={cn(
              "relative overflow-hidden rounded-lg border border-surface-variant bg-surface-container-lowest p-stack-md shadow-ambient",
              index === 2 && "before:absolute before:bottom-0 before:right-0 before:top-0 before:w-unit before:bg-deep-gold/20",
            )}
          >
            <p className="font-body text-label-md uppercase text-on-surface-variant">
              {card.label}
            </p>
            <p className="mt-unit font-headline text-headline-lg text-primary">
              {card.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mb-stack-sm flex flex-wrap items-center justify-between gap-stack-sm">
        <div className="relative w-full max-w-md">
          <Search className="absolute bottom-stack-sm left-0 size-gutter text-outline" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by ID, style or color"
            className="w-full border-0 border-b border-secondary-container bg-transparent py-stack-sm pl-gutter font-body text-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:border-deep-gold focus:outline-none"
          />
        </div>
        <div className="flex gap-unit">
          <button
            type="button"
            className="inline-flex items-center gap-unit rounded border border-primary px-stack-sm py-stack-sm font-body text-label-md uppercase text-primary transition-colors hover:bg-inverse-on-surface"
          >
            <Filter className="size-gutter" aria-hidden />
            Filter
          </button>
          <button
            type="button"
            className="inline-flex items-center gap-unit rounded border border-primary px-stack-sm py-stack-sm font-body text-label-md uppercase text-primary transition-colors hover:bg-inverse-on-surface"
          >
            <SortAsc className="size-gutter" aria-hidden />
            Sort
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-surface-variant bg-surface-container-lowest shadow-ambient">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead className="border-b border-surface-variant bg-inverse-on-surface">
              <tr>
                {[
                  "Wig ID",
                  "Style Name",
                  "Length",
                  "Color",
                  "Status",
                  "Actions",
                ].map((heading) => (
                  <th
                    key={heading}
                    className={cn(
                      "px-stack-md py-stack-sm font-body text-label-md uppercase text-on-surface-variant",
                      heading === "Actions" && "text-right",
                    )}
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-variant font-body text-body-md text-on-surface">
              {filtered.map((item) => (
                <tr
                  key={item.id}
                  className="transition-colors hover:bg-surface-container-low"
                >
                  <td className="px-stack-md py-stack-sm font-medium">
                    {item.id}
                  </td>
                  <td className="px-stack-md py-stack-sm font-headline text-headline-sm">
                    {item.styleName}
                  </td>
                  <td className="px-stack-md py-stack-sm text-on-surface-variant">
                    {item.length}
                  </td>
                  <td className="px-stack-md py-stack-sm text-on-surface-variant">
                    {item.color}
                  </td>
                  <td className="px-stack-md py-stack-sm">
                    <StatusBadge status={item.status} />
                  </td>
                  <td className="px-stack-md py-stack-sm text-right">
                    <Link
                      href={`/admin/qr-generator?wigId=${encodeURIComponent(item.id)}`}
                      className="inline-flex rounded-full p-unit text-on-surface-variant transition-colors hover:bg-inverse-on-surface hover:text-deep-gold"
                      title="Generate QR"
                    >
                      <QrCode className="size-gutter" aria-hidden />
                    </Link>
                    <button
                      type="button"
                      className="ml-unit inline-flex rounded-full p-unit text-on-surface-variant transition-colors hover:bg-inverse-on-surface hover:text-primary"
                      aria-label="More actions"
                    >
                      <MoreVertical className="size-gutter" aria-hidden />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-stack-sm border-t border-surface-variant bg-surface-container-lowest px-stack-md py-stack-sm">
          <span className="font-body text-caption text-on-surface-variant">
            Showing 1 to {filtered.length} of {inventorySummary.totalUnits}{" "}
            entries
          </span>
          <div className="flex items-center gap-unit">
            <button
              type="button"
              disabled
              className="rounded p-unit text-outline disabled:opacity-50"
              aria-label="Previous page"
            >
              <ChevronLeft className="size-gutter" />
            </button>
            {[1, 2, 3].map((page) => (
              <button
                key={page}
                type="button"
                className={cn(
                  "rounded px-stack-sm py-unit font-body text-caption",
                  page === 1
                    ? "bg-inverse-on-surface text-primary"
                    : "text-on-surface-variant hover:bg-surface-container",
                )}
              >
                {page}
              </button>
            ))}
            <span className="px-unit text-on-surface-variant">…</span>
            <button
              type="button"
              className="rounded p-unit text-outline hover:text-primary"
              aria-label="Next page"
            >
              <ChevronRight className="size-gutter" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
