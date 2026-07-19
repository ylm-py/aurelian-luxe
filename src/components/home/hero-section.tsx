import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";

const HERO_IMAGE_URL =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDlkk1s5Lo8iyKwOmC2zRctd_xFTOW6Jm3zRxivRpQ39vEpMEt5qsNRIyD_jQUVAtGp7Mv0OCc7fQVbGLuXENhyI7xShAHcBws6rBoHamluoOPcdFu_HrIuVLCSRU2YhjBPeT3f40pa4l4KJX4l9L463Z_FSBEMM7IqFfn0yTSomNjqvqxOs2sUlDQ4Sjsb_IX2TTO_iGYVPeQ9sDq_fyKhYfQr5b5GRcEtGnaNOdrmjHnCK-EcgFAGKRgr3slN-osUxXNpY4GN1nw";

export function HeroSection() {
  return (
    <section className="relative flex h-[85vh] min-h-[560px] items-center justify-center overflow-hidden">
      <Image
        src={HERO_IMAGE_URL}
        alt="A sculptural stone vase draped with a diamond necklace, styled in warm neutral tones"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="bg-inverse-surface/35 absolute inset-0" aria-hidden="true" />

      <div className="text-inverse-on-surface relative z-10 flex max-w-2xl flex-col items-center gap-6 px-6 text-center">
        <p className="label-tracking text-xs">The Aurelian High Jewelry Collection</p>
        <h1 className="font-display text-4xl leading-tight md:text-6xl">
          Timeless Elegance, Crafted for Forever
        </h1>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href={ROUTES.shop}>Shop the Collection</Link>
          </Button>
          <Button
            asChild
            variant="secondary"
            size="lg"
            className="border-inverse-on-surface/70 text-inverse-on-surface hover:border-inverse-on-surface hover:bg-inverse-on-surface/10 hover:text-inverse-on-surface"
          >
            <Link href="#bespoke">Bespoke Design</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
