"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";

export interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
}

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function Accordion({ items }: AccordionProps) {
  const baseId = useId();
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-surface-variant border-y border-surface-variant">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `${baseId}-${item.id}-panel`;
        const buttonId = `${baseId}-${item.id}-button`;

        return (
          <div key={item.id}>
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className={cn(
                "flex w-full items-center justify-between gap-gutter py-stack-md text-left",
                "font-body text-label-md uppercase text-primary transition-colors hover:text-deep-gold",
              )}
            >
              <span>{item.title}</span>
              <ChevronDown
                className={cn(
                  "size-gutter shrink-0 transition-transform duration-200",
                  isOpen && "rotate-180",
                )}
                aria-hidden
              />
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-stack-md"
            >
              <div className="font-body text-body-md text-on-surface-variant [&_li]:ml-gutter [&_li]:list-disc [&_ol]:flex [&_ol]:list-decimal [&_ol]:flex-col [&_ol]:gap-unit [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-unit">
                {item.content}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Accordion;
