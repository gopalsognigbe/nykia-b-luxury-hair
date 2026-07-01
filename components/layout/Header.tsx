// Component: Header — Site Layout

"use client";

import BagDrawer from "@/components/cart/BagDrawer";
import MobileNav from "@/components/layout/MobileNav";
import Badge from "@/components/ui/Badge";
import { BrandWordmark } from "@/components/ui/BrandWordmark";
import { Container } from "@/components/ui/Container";
import { useCart } from "@/context/CartContext";
import { getCollectionIcon } from "@/lib/collection-icons";
import { collections } from "@/lib/collections";
import { Menu, ShoppingBag, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

const NAV_LINKS = [
  { href: "/shop", label: "Shop" },
  { href: "/consultation", label: "Consultation" },
  { href: "/about", label: "About Us" },
] as const;

const shopCtaClasses = cn(
  "inline-flex items-center justify-center rounded font-body transition-all duration-200 ease-out",
  "border-0 bg-primary text-on-primary hover:scale-105 hover:bg-deep-gold",
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-gold",
  "gap-stack-sm px-gutter py-stack-sm text-label-md",
);

export function Header() {
  const pathname = usePathname();
  const { cartCount } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [isCollectionsOpen, setIsCollectionsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setBagOpen(false);
    setIsCollectionsOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen || bagOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, bagOpen]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full overflow-visible bg-surface transition-all duration-300",
          scrolled && "border-b border-outline-variant bg-surface/95 backdrop-blur-sm",
        )}
        onMouseLeave={() => setIsCollectionsOpen(false)}
      >
        <Container>
          <div className="flex items-center justify-between gap-gutter py-stack-sm">
            <BrandWordmark href="/" className="shrink-0" />

            <div className="flex flex-1 items-center justify-end gap-gutter">
              <nav
                className="hidden items-center gap-gutter md:flex"
                aria-label="Main navigation"
              >
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="font-body text-label-md uppercase text-primary transition-colors hover:text-deep-gold"
                  >
                    {link.label}
                  </Link>
                ))}

                <div
                  className="relative"
                  onMouseEnter={() => setIsCollectionsOpen(true)}
                >
                  <Link
                    href="/collections"
                    className="font-body text-label-md uppercase text-primary transition-colors hover:text-deep-gold"
                    aria-haspopup="true"
                    aria-expanded={isCollectionsOpen}
                  >
                    Collections
                  </Link>
                </div>
              </nav>

              <Link href="/shop" className={cn(shopCtaClasses, "hidden sm:inline-flex")}>
                <span className="hidden lg:inline">Shop the Collection</span>
                <span className="lg:hidden">Shop Now</span>
              </Link>

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setBagOpen(true);
                }}
                aria-label={`Open bag${cartCount > 0 ? `, ${cartCount} items` : ""}`}
                className={cn(
                  "relative inline-flex items-center justify-center p-unit text-primary",
                  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-gold",
                )}
              >
                <ShoppingBag className="size-gutter" aria-hidden />
                {cartCount > 0 && (
                  <span className="absolute -right-unit -top-unit flex size-gutter items-center justify-center rounded-full bg-deep-gold font-body text-caption font-bold text-on-primary">
                    {cartCount > 9 ? "9+" : cartCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                className={cn(
                  "inline-flex items-center justify-center p-unit text-primary md:hidden",
                  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-gold",
                )}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                onClick={() => setMenuOpen((open) => !open)}
              >
                {menuOpen ? (
                  <X className="size-gutter" aria-hidden />
                ) : (
                  <Menu className="size-gutter" aria-hidden />
                )}
              </button>
            </div>
          </div>
        </Container>

        <div
          className={cn(
            "absolute inset-x-0 top-full z-50 hidden border-t border-outline-variant bg-surface shadow-ambient md:block",
            "transition-all duration-200",
            isCollectionsOpen
              ? "pointer-events-auto translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-2 opacity-0",
          )}
          onMouseEnter={() => setIsCollectionsOpen(true)}
        >
          <Container className="py-stack-md">
            <div className="grid grid-cols-2 gap-gutter lg:grid-cols-5">
              {collections.map((collection) => {
                const Icon = getCollectionIcon(collection.icon);

                return (
                  <Link
                    key={collection.id}
                    href={collection.href}
                    className={cn(
                      "group flex flex-col gap-stack-sm rounded-lg p-stack-sm",
                      "transition-colors hover:bg-surface-container",
                    )}
                  >
                    <Icon
                      className="size-gutter text-deep-gold"
                      aria-hidden
                    />
                    <span className="flex flex-wrap items-center gap-unit font-body text-label-md uppercase text-primary group-hover:text-deep-gold">
                      {collection.name}
                      {collection.comingSoon && (
                        <Badge className="py-0">Coming Soon</Badge>
                      )}
                    </span>
                    <span className="font-body text-caption text-on-surface-variant">
                      {collection.shortDescription}
                    </span>
                  </Link>
                );
              })}
            </div>
          </Container>
        </div>
      </header>

      <MobileNav
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        shopCtaClasses={shopCtaClasses}
      />

      <BagDrawer isOpen={bagOpen} onClose={() => setBagOpen(false)} />
    </>
  );
}

export default Header;
