"use client";

import { formatPrice } from "@/lib/products";
import { mockOrders } from "@/lib/admin/inventory";

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

const ORDER_STATUS_STYLES = {
  Processing: "bg-soft-gold/30 text-tertiary-container border-soft-gold",
  Shipped: "bg-inverse-on-surface text-on-surface border-surface-variant",
  Delivered: "bg-surface-container text-on-surface-variant border-surface-variant",
} as const;

export default function AdminOrdersPage() {
  return (
    <div className="px-margin-mobile py-stack-md lg:px-gutter lg:py-stack-lg">
      <div className="mb-stack-md">
        <p className="font-body text-label-md uppercase text-on-surface-variant">
          Fulfillment
        </p>
        <h1 className="font-headline text-headline-md text-primary">Orders</h1>
      </div>

      <div className="overflow-hidden rounded-lg border border-surface-variant bg-surface-container-lowest shadow-ambient">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] border-collapse text-left">
            <thead className="border-b border-surface-variant bg-inverse-on-surface">
              <tr>
                {[
                  "Order #",
                  "Customer Name",
                  "Items",
                  "Total",
                  "Status",
                  "Date",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="px-stack-md py-stack-sm font-body text-label-md uppercase text-on-surface-variant"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-variant font-body text-body-md">
              {mockOrders.map((order) => (
                <tr
                  key={order.id}
                  className="text-on-surface transition-colors hover:bg-surface-container-low"
                >
                  <td className="px-stack-md py-stack-sm font-medium">
                    {order.id}
                  </td>
                  <td className="px-stack-md py-stack-sm">{order.customerName}</td>
                  <td className="px-stack-md py-stack-sm text-on-surface-variant">
                    {order.items}
                  </td>
                  <td className="px-stack-md py-stack-sm font-bold">
                    {formatPrice(order.total)}
                  </td>
                  <td className="px-stack-md py-stack-sm">
                    <span
                      className={cn(
                        "inline-flex rounded-full border px-stack-sm py-unit font-body text-caption uppercase",
                        ORDER_STATUS_STYLES[order.status],
                      )}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="px-stack-md py-stack-sm text-on-surface-variant">
                    {order.date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
