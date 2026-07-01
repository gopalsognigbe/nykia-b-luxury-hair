// Component: Bag Drawer — Cart

"use client";

import { useCart } from "@/context/CartContext";
import {
  buildCartWhatsAppUrl,
  formatPrice,
  products,
} from "@/lib/products";
import { Minus, Plus, Trash2, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";

export interface BagDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export default function BagDrawer({ isOpen, onClose }: BagDrawerProps) {
  const { items, cartTotal, cartCount, updateQuantity, removeFromBag } =
    useCart();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const cartLines = items
    .map((item) => {
      const product = products.find((entry) => entry.id === item.productId);
      if (!product) {
        return null;
      }
      return { item, product };
    })
    .filter(
      (
        line,
      ): line is {
        item: (typeof items)[number];
        product: (typeof products)[number];
      } => line !== null,
    );

  const whatsAppUrl = buildCartWhatsAppUrl(items);

  return (
    <div
      className={cn(
        "fixed inset-0 z-[60]",
        isOpen ? "pointer-events-auto" : "pointer-events-none",
      )}
      aria-hidden={!isOpen}
    >
      <button
        type="button"
        className={cn(
          "absolute inset-0 bg-primary/20 transition-opacity duration-300",
          isOpen ? "opacity-100" : "opacity-0",
        )}
        aria-label="Close bag"
        onClick={onClose}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        className={cn(
          "absolute right-0 top-0 flex h-full w-full max-w-md flex-col",
          "bg-surface shadow-ambient transition-transform duration-300 ease-out",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-surface-variant px-margin-mobile py-stack-sm">
          <h2 className="font-headline text-headline-sm text-primary">
            Your Bag
            {cartCount > 0 && (
              <span className="ml-stack-sm font-body text-label-md text-on-surface-variant">
                ({cartCount})
              </span>
            )}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className={cn(
              "p-unit text-primary transition-colors hover:text-deep-gold",
              "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-gold",
            )}
          >
            <X className="size-gutter" aria-hidden />
          </button>
        </div>

        {cartLines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-stack-md px-margin-mobile text-center">
            <p className="font-headline text-headline-sm text-primary">
              Your bag is empty
            </p>
            <p className="font-body text-body-md text-on-surface-variant">
              Discover handcrafted pieces made with care — find your perfect
              match in the collection.
            </p>
            <Link
              href="/shop"
              onClick={onClose}
              className={cn(
                "inline-flex items-center justify-center rounded font-body transition-all duration-200 ease-out",
                "border-0 bg-primary text-on-primary hover:scale-105 hover:bg-deep-gold",
                "gap-stack-sm px-stack-md py-stack-sm text-body-md",
              )}
            >
              Browse the Collection
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-margin-mobile py-stack-sm">
              {cartLines.map(({ item, product }) => (
                <li
                  key={product.id}
                  className="flex gap-stack-sm border-b border-surface-variant py-stack-sm last:border-b-0"
                >
                  <Link
                    href={`/shop/${product.slug}`}
                    onClick={onClose}
                    className="relative aspect-[4/5] w-20 shrink-0 overflow-hidden rounded bg-secondary-container"
                  >
                    <Image
                      src={product.images[0]}
                      alt={product.imageLabels[0]}
                      fill
                      sizes="80px"
                      className="object-cover object-center"
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col gap-unit">
                    <div className="flex items-start justify-between gap-stack-sm">
                      <div className="min-w-0">
                        <Link
                          href={`/shop/${product.slug}`}
                          onClick={onClose}
                          className="font-headline text-headline-sm text-primary transition-colors hover:text-deep-gold"
                        >
                          {product.name}
                        </Link>
                        <p className="font-body text-body-md text-on-surface-variant">
                          {product.length} {product.color}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromBag(product.id)}
                        aria-label={`Remove ${product.name} from bag`}
                        className="shrink-0 p-unit text-on-surface-variant transition-colors hover:text-primary"
                      >
                        <Trash2 className="size-gutter" aria-hidden />
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-stack-sm">
                      <div className="inline-flex items-center rounded border border-outline-variant">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${product.name}`}
                          onClick={() =>
                            updateQuantity(product.id, item.quantity - 1)
                          }
                          className="p-unit text-primary transition-colors hover:text-deep-gold"
                        >
                          <Minus className="size-unit" aria-hidden />
                        </button>
                        <span className="min-w-unit px-stack-sm text-center font-body text-body-md text-primary">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${product.name}`}
                          onClick={() =>
                            updateQuantity(product.id, item.quantity + 1)
                          }
                          className="p-unit text-primary transition-colors hover:text-deep-gold"
                        >
                          <Plus className="size-unit" aria-hidden />
                        </button>
                      </div>
                      <p className="font-body text-body-md font-bold text-primary">
                        {formatPrice(product.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-surface-variant px-margin-mobile py-stack-md">
              <div className="mb-stack-md flex items-center justify-between">
                <span className="font-body text-label-md uppercase text-on-surface-variant">
                  Subtotal
                </span>
                <span className="font-headline text-headline-sm text-deep-gold">
                  {formatPrice(cartTotal)}
                </span>
              </div>

              <p className="mb-stack-md font-body text-body-md text-on-surface-variant">
                Online checkout is launching soon. To complete your order today,
                finalize it with our team via WhatsApp.
              </p>

              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className={cn(
                  "inline-flex w-full items-center justify-center rounded font-body transition-all duration-200 ease-out",
                  "border-0 bg-primary text-on-primary hover:scale-105 hover:bg-deep-gold",
                  "gap-stack-sm px-stack-md py-stack-sm text-body-md",
                )}
              >
                Finalize via WhatsApp
              </a>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
