// Section: Product CTA — Product Detail Page

"use client";

import Button from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import type { Product } from "@/lib/products";
import { buildWhatsAppUrl } from "@/lib/products";
import { MessageCircle } from "lucide-react";

export interface ProductCTAProps {
  product: Product;
  className?: string;
}

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export default function ProductCTA({ product, className }: ProductCTAProps) {
  const { addToBag } = useCart();
  const { showToast } = useToast();
  const whatsAppUrl = buildWhatsAppUrl(product.name);

  function handleAddToBag() {
    addToBag(product);
    showToast("Added to your bag");
  }

  return (
    <div className={cn("mt-auto flex flex-col gap-unit pt-stack-sm", className)}>
      <Button fullWidth size="lg" onClick={handleAddToBag}>
        Add to Bag
      </Button>
      <a
        href={whatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "inline-flex w-full items-center justify-center rounded font-body transition-all duration-200 ease-out",
          "border border-primary bg-transparent text-primary hover:bg-surface-container-low",
          "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-gold",
          "gap-stack-sm px-stack-md py-stack-sm text-body-md",
        )}
      >
        <MessageCircle className="size-gutter" aria-hidden />
        Consult via WhatsApp
      </a>
    </div>
  );
}
