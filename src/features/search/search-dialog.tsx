"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ROUTES } from "@/constants/routes";

/** Lightweight quick-search entry point in the header. Submits to the shop
 * listing page, which performs the actual text filtering, keeping search
 * state co-located with the results that display it. */
export function SearchDialog({ trigger }: { trigger: React.ReactNode }) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push(`${ROUTES.shop}?q=${encodeURIComponent(query)}`);
  }

  return (
    <Sheet>
      <SheetTrigger asChild>{trigger}</SheetTrigger>
      <SheetContent side="right" className="max-w-sm">
        <SheetHeader>
          <SheetTitle>Search</SheetTitle>
        </SheetHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            autoFocus
            placeholder="Search rings, necklaces, earrings…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <SheetClose asChild>
            <Button type="submit" className="w-full" disabled={!query.trim()}>
              <Search className="h-4 w-4" /> Search
            </Button>
          </SheetClose>
        </form>
      </SheetContent>
    </Sheet>
  );
}
