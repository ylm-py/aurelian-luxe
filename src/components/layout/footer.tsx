import Link from "next/link";
import { Camera, Globe, Play } from "lucide-react";

import { NewsletterForm } from "@/components/common/newsletter-form";
import {
  FOOTER_CARE_LINKS,
  FOOTER_COLLECTION_LINKS,
  SITE_DESCRIPTION,
  SITE_NAME,
  SOCIAL_LINKS,
} from "@/constants/site";

const SOCIAL_ICONS = { instagram: Camera, pinterest: Globe, youtube: Play, globe: Globe } as const;

export function Footer() {
  return (
    <footer className="border-outline-variant/50 bg-surface-container-high border-t">
      <div className="container-luxe grid grid-cols-1 gap-10 py-16 md:grid-cols-4 md:gap-8">
        <div className="flex flex-col gap-4 md:col-span-1">
          <span className="font-display text-primary text-2xl">{SITE_NAME.toUpperCase()}</span>
          <p className="text-on-surface-variant max-w-xs text-sm">{SITE_DESCRIPTION}</p>
          <div className="flex items-center gap-3 pt-2">
            {SOCIAL_LINKS.map((social) => {
              const Icon = SOCIAL_ICONS[social.icon];
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary flex h-8 w-8 items-center justify-center rounded-full border transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>

        <FooterLinkColumn title="Collections" links={FOOTER_COLLECTION_LINKS} />
        <FooterLinkColumn title="Client Care" links={FOOTER_CARE_LINKS} />

        <div className="flex flex-col gap-4">
          <h3 className="label-tracking text-on-surface text-xs">Newsletter</h3>
          <p className="text-on-surface-variant text-sm">
            Join our exclusive circle for seasonal collection previews and private events.
          </p>
          <NewsletterForm />
        </div>
      </div>

      <div className="border-outline-variant/50 border-t">
        <div className="container-luxe text-on-surface-variant flex flex-col items-center justify-between gap-3 py-6 text-xs md:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {SITE_NAME} Fine Jewelry. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/" className="hover:text-primary">
              Privacy Policy
            </Link>
            <Link href="/" className="hover:text-primary">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLinkColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="label-tracking text-on-surface text-xs">{title}</h3>
      <ul className="flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-on-surface-variant hover:text-primary text-sm transition-colors"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
