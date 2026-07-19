"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function GiftMessageField() {
  return (
    <Accordion type="single" collapsible>
      <AccordionItem value="gift-message" className="border-none">
        <AccordionTrigger className="text-sm font-medium tracking-normal normal-case">
          Add a Gift Message
        </AccordionTrigger>
        <AccordionContent>
          <textarea
            aria-label="Gift message"
            rows={3}
            placeholder="Write a personal note to include with your order…"
            className="border-outline-variant placeholder:text-on-surface-variant/70 focus-visible:border-primary w-full rounded border bg-transparent p-3 text-sm focus-visible:outline-none"
          />
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
