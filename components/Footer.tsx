import Link from "next/link";
import { Mail } from "lucide-react";
import { SITE, type Locale } from "@/lib/config";
import type { Dict } from "@/lib/dictionaries";
import { Logo } from "./Logo";
import { LangSwitchClient } from "./LangSwitchClient";

export function Footer({ locale, t }: { locale: Locale; t: Dict }) {
  return (
    <footer className="px-3 pb-28 md:px-6 md:pb-6">
      <div data-reveal className="on-dark mx-auto max-w-[1280px] rounded-[32px] bg-deep text-white md:rounded-[40px]">
        <div className="flex flex-col gap-8 p-7 md:flex-row md:items-center md:justify-between md:p-10">
          <Logo locale={locale} tagline={t.footer.tagline} tone="light" />
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-white/80">
            {t.nav.items.map((i) => (
              <Link key={i.id} href={`/${locale}/onepage#${i.id}`} className="hover:text-lime">
                {i.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-wrap items-center gap-5 text-[15px]">
            <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 text-white hover:text-lime">
              <Mail size={17} className="text-lime" aria-hidden /> {SITE.email}
            </a>
            <span className="[&_a]:text-white/60 [&_a:hover]:text-white [&_a[aria-current]]:text-lime [&_svg]:text-white/60">
              <LangSwitchClient locale={locale} label={t.footer.languageLinks} />
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-2 border-t border-white/10 px-7 py-5 text-[13px] text-white/60 md:flex-row md:justify-between md:px-10">
          <p>
            © {new Date().getFullYear()} {SITE.name}. {t.footer.rights}{" "}
            <a href={SITE.dmConsultantUrl} className="underline-offset-2 hover:text-white hover:underline">{t.footer.service}</a>
          </p>
          <p className="flex gap-5">
            <a href={SITE.privacyUrl} className="hover:text-white">{t.footer.privacy}</a>
            <a href={SITE.termsUrl} className="hover:text-white">{t.footer.terms}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
