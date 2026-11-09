import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, Calendar, Check, ChevronDown, Cloud, FileText, Globe, Image as ImageIcon, LayoutGrid,
  Mail, Monitor, PenLine, Smartphone, Wrench,
} from "lucide-react";
import { DEMOS, PRICING, SITE, TIER_IDS, tierFirstYear, type Locale } from "@/lib/config";
import type { Dict } from "@/lib/dictionaries";
import { money } from "@/lib/format";
import { demoPath, path } from "@/lib/routes";
import { CtaLink } from "./CtaLink";
import { LoopVideo } from "./LoopVideo";
import { Accent, DeviceScene, Heading, Laptop, Phone, ScrollShot, rd } from "./ui";
import Image from "next/image";

const sectionPad = "px-3 py-10 md:px-6 md:py-16";
const wrap = "mx-auto max-w-[1280px]";
const tick = (cls = "") => (
  <span className={`mt-0.5 grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full bg-lime text-brand ${cls}`}>
    <Check size={13} strokeWidth={3} aria-hidden />
  </span>
);

/* ───────── Examples (design: heading + image cards with lime arrow) ───────── */
const exampleBg = ["from-[#e6efcb] to-[#c9dd9a]", "from-[#f0ecd8] to-[#dccfa6]", "from-[#dbe7df] to-[#b7cdbf]"];
export function Examples({ locale, t }: { locale: Locale; t: Dict }) {
  const e = t.examples;
  return (
    <section id="examples" className={sectionPad}>
      <div className={wrap}>
        <p className="eyebrow">{e.eyebrow}</p>
        <Heading text={e.heading} accent={t.accents.examples} plain className="h2 mt-3 max-w-3xl" />
        <p className="lead mt-5 max-w-2xl">{e.sub}</p>
        <ul className="no-scrollbar -mx-3 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-3 pb-4 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0">
          {DEMOS.map((demo, i) => {
            const c = e.cards[demo];
            return (
              <li key={demo} className="card group relative w-[84%] shrink-0 snap-center p-3.5 sm:w-[60%] md:w-auto">
                <div className={`relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[22px] bg-gradient-to-br ${exampleBg[i]} px-5 pb-6 pt-8`}>
                  <DeviceScene video n={(i + 1) as 1 | 2 | 3} className="max-w-[340px] transition-transform duration-500 group-hover:scale-[1.03]" laptopSizes="(min-width:768px) 300px, 70vw" />
                  <span aria-hidden className="absolute right-3 top-3 grid h-12 w-12 place-items-center rounded-full bg-lime text-brand">
                    <ArrowUpRight size={20} />
                  </span>
                </div>
                <div className="px-3 pb-3 pt-5">
                  <span className="inline-flex rounded-full bg-tint px-3 py-1 text-[12px] font-semibold text-brand">{c.tag}</span>
                  <h3 className="mt-3 text-[22px] font-semibold tracking-tight">{c.name}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{c.desc}</p>
                  <Link href={demoPath(locale, demo)} className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand after:absolute after:inset-0 after:rounded-[28px] hover:underline">
                    {e.viewDemo} <ArrowRight size={16} aria-hidden />
                    <span className="sr-only"> — {c.name}</span>
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="mt-8 flex flex-col items-center gap-4">
          <CtaLink locale={locale} where="examples" href={path(locale, "start")} className="btn-primary">
            {t.hero.cta} <ArrowRight aria-hidden />
          </CtaLink>
          <p className="text-center text-[13px] text-muted">{e.note}</p>
        </div>
      </div>
    </section>
  );
}

/* ───────── Included (video on a laptop + benefit cards) ───────── */
const benefitIcons = [Monitor, Smartphone, LayoutGrid, Mail, PenLine, Cloud];
export function Included({ t }: { t: Dict }) {
  const s = t.included;
  return (
    <section id="included" className={sectionPad}>
      <div className={wrap}>
        <p className="eyebrow">{s.eyebrow}</p>
        <Heading text={s.heading} accent={t.accents.included} plain className="h2 mt-3 max-w-4xl" />
        <div className="mt-10 grid items-stretch gap-4 md:gap-5 lg:grid-cols-[1.05fr_1fr]">
          <div className="relative isolate flex items-center justify-center overflow-hidden rounded-[32px] bg-[linear-gradient(155deg,#e8f0cf_0%,#cfe0a6_60%,#b4cf8c_100%)] px-6 pb-12 pt-10 md:rounded-[40px] md:px-10 md:py-14">
            <span aria-hidden className="absolute -right-12 -top-12 -z-10 h-60 w-60 rounded-full bg-lime/80 blur-3xl" />
            <div className="relative w-full max-w-[560px] pb-[4%]">
              <Laptop className="w-[84%]">
                <LoopVideo src="/mockups/showcase.mp4" poster="/mockups/showcase-poster.jpg" label={s.heading} />
              </Laptop>
              <Phone className="absolute bottom-0 right-0 w-[21%]">
                <ScrollShot name="d2" kind="mob" delay={-6} />
              </Phone>
            </div>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {s.benefits.map((b, i) => {
              const I = benefitIcons[i];
              return (
                <li key={b.title} className="card p-6">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-lime text-brand">
                    <I size={26} strokeWidth={1.7} aria-hidden />
                  </span>
                  <h3 className="mt-5 text-[18px] font-semibold leading-snug tracking-tight">{b.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{b.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="mt-5 rounded-[32px] bg-tint p-6 md:rounded-[40px] md:p-10">
          <h3 className="text-[20px] font-semibold tracking-tight md:text-[24px]">{s.scopeTitle}</h3>
          <ul className="mt-6 grid gap-x-8 gap-y-3.5 text-[15px] sm:grid-cols-2 lg:grid-cols-3">
            {s.scope.map((i) => (
              <li key={i} className="flex items-start gap-3">
                {tick()} {i}
              </li>
            ))}
          </ul>
          <h3 className="mt-8 text-[17px] font-semibold tracking-tight">{s.excludedTitle}</h3>
          <ul className="mt-4 flex flex-wrap gap-2.5 text-[14px]">
            {s.excluded.map((i) => (
              <li key={i} className="rounded-full bg-white px-4 py-2 text-muted">
                {i}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ───────── Process (design: dark rounded section with numbered stepper) ───────── */
export function Process({ t }: { t: Dict }) {
  const p = t.process;
  return (
    <section id="process" className="px-3 py-6 md:px-6 md:py-10">
      <div data-reveal="zoom" className="on-dark relative mx-auto max-w-[1280px] overflow-hidden rounded-[32px] bg-deep p-6 text-white md:rounded-[40px] md:p-14">
        <div aria-hidden className="pointer-events-none absolute right-6 -top-10 hidden w-[130px] rotate-[14deg] md:block lg:w-[160px]">
          <Phone className="relative w-full">
            <Image src="/mockups/d1-mob.jpg" alt="" fill sizes="230px" className="object-cover object-top" />
          </Phone>
        </div>
        <p data-reveal className="eyebrow !text-lime/80">{p.eyebrow}</p>
        <Heading text={p.heading} accent={t.accents.process} className="mt-3 max-w-2xl text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] md:text-[52px]" />
        <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-white/75 md:text-[18px]">{t.hero.delivery.replace(/^\*\s*/, "")}</p>
        <ol className="relative mt-12 grid gap-5 md:grid-cols-4 md:gap-4">
          <span aria-hidden className="absolute left-[19px] top-6 bottom-6 border-l-2 border-dashed border-lime/35 md:bottom-auto md:left-5 md:right-[12.5%] md:top-5 md:h-0 md:border-l-0 md:border-t-2" />
          {p.steps.map((s, i) => (
            <li key={s.title} data-reveal style={rd(200 + i * 140)} className="relative flex flex-col pl-14 md:pl-0">
              <span
                className={`absolute left-0 top-0 z-10 grid h-10 w-10 place-items-center rounded-full text-[16px] font-bold md:static md:mb-5 ${
                  i === 0 ? "bg-lime text-brand" : "border-2 border-lime/60 bg-deep text-white"
                }`}
              >
                {i + 1}
              </span>
              <div className="flex-1 rounded-[24px] border border-white/10 bg-deep-2 p-6 md:p-7">
                <h3 className="text-[20px] font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/70">
                  <strong className="font-semibold text-white">{s.lead}</strong> {s.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────── Pricing (three tiers) ───────── */
export function Pricing({ locale, t }: { locale: Locale; t: Dict }) {
  const p = t.pricing;
  const S = PRICING.services;
  return (
    <section id="pricing" className={sectionPad}>
      <div className={wrap}>
        <p data-reveal className="eyebrow">{p.eyebrow}</p>
        <Heading text={p.heading} accent={t.accents.pricing} className="h2 mt-3 max-w-3xl" />
        <p data-reveal style={rd(160)} className="lead mt-5 max-w-2xl">{p.sub}</p>

        <ul className="mt-10 grid items-stretch gap-4 md:gap-5 lg:grid-cols-3">
          {TIER_IDS.map((id, ti) => {
            const tier = p.tiers[id];
            const price = PRICING.tiers[id];
            const hot = id === "professional";
            return (
              <li key={id} data-reveal style={rd(ti * 140)} className={`relative flex flex-col rounded-[36px] p-7 md:p-9 ${hot ? "on-dark bg-brand text-white shadow-pop lg:-my-3" : "card"}`}>
                {hot ? <span className="absolute -top-3.5 right-7 rounded-full bg-lime px-4 py-1.5 text-[12px] font-bold text-brand">{p.badge}</span> : null}
                <h3 className="text-[22px] font-semibold tracking-tight">{tier.name}</h3>
                <p className={`mt-1 text-[14.5px] ${hot ? "text-white/75" : "text-muted"}`}>{tier.tagline}</p>
                <p className={`mt-6 text-[56px] font-bold leading-none tracking-[-0.04em] ${hot ? "text-lime" : "text-brand"}`}>{money(price.setup, locale)}</p>
                <p className="mt-2 text-[15px] font-semibold">
                  {p.oneOffLabel} {p.hostingLabel} {money(price.monthly, locale)}
                  {p.perMonth}
                </p>
                <ul className="mt-6 flex-1 space-y-3 text-[14.5px]">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      {tick()} {f}
                    </li>
                  ))}
                </ul>
                <div className={`mt-6 flex items-center justify-between gap-3 rounded-[18px] px-4 py-3 text-[13px] ${hot ? "bg-white/10" : "bg-tint"}`}>
                  <span>
                    <strong className="block text-[14px]">{p.firstYear}</strong>
                    <span className={hot ? "text-white/65" : "text-muted"}>{p.firstYearNote}</span>
                  </span>
                  <span className="text-[20px] font-bold">{money(tierFirstYear(id), locale)}</span>
                </div>
                <CtaLink locale={locale} where={`pricing-${id}`} href={path(locale, "start")} className={`mt-5 w-full !justify-between ${hot ? "btn-lime" : "btn-primary"}`}>
                  {p.cta} <ArrowRight aria-hidden />
                </CtaLink>
              </li>
            );
          })}
        </ul>

        <div className="mt-8 grid gap-4 md:grid-cols-3 md:gap-5">
          <div data-reveal className="card p-6">
            <h3 className="text-[17px] font-semibold tracking-tight">{p.billingTitle}</h3>
            <ul className="mt-4 space-y-3 text-[14.5px]">
              {p.billing.map((x) => (
                <li key={x} className="flex items-start gap-3">
                  {tick()} {x}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal className="card p-6">
            <h3 className="text-[17px] font-semibold tracking-tight">{p.hostingTitle}</h3>
            <ul className="mt-4 space-y-3 text-[14.5px]">
              {p.hosting.map((x) => (
                <li key={x} className="flex items-start gap-3">
                  {tick()} {x}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal className="card p-6">
            <h3 className="text-[17px] font-semibold tracking-tight">{p.changesTitle}</h3>
            <dl className="mt-4 space-y-3 text-[14.5px]">
              {(
                [
                  ["domain", S.domainYear],
                  ["smallEdit", S.smallEdit],
                  ["hour", S.prepaidHour],
                  ["monthly", S.monthlyEdits],
                ] as const
              ).map(([k, v]) => (
                <div key={k} className="flex items-start justify-between gap-4 border-b border-line pb-3 last:border-0 last:pb-0">
                  <dt className="text-muted">{p.changes[k]}</dt>
                  <dd className="shrink-0 font-bold">{money(v, locale)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <p className="mt-6 max-w-3xl text-[14.5px] leading-relaxed text-muted">{p.cancel}</p>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-[13px] text-muted">
          {p.trust.map((x) => (
            <li key={x} className="flex items-center gap-1.5">
              <Check size={13} className="text-brand" aria-hidden /> {x}
            </li>
          ))}
          <li>{p.tax}</li>
        </ul>
      </div>
    </section>
  );
}

/* ───────── Add-ons ───────── */
const addonIcons = { extraPage: FileText, mailbox: Mail, scheduler: Calendar, secondLanguage: Globe, gallery: ImageIcon, extraWork: Wrench } as const;
export function Addons({ locale, t }: { locale: Locale; t: Dict }) {
  const a = t.addons;
  const A = PRICING.addons;
  const rows: Record<keyof typeof addonIcons, { setup: string; monthly: string }> = {
    extraPage: { setup: `${money(A.extraPage.setup, locale)} ${a.perPage}`, monthly: a.included },
    mailbox: { setup: `${money(A.mailbox.setup, locale)} ${a.perMailbox}`, monthly: `${money(A.mailbox.monthly, locale)} ${a.perMailbox}` },
    scheduler: { setup: money(A.scheduler.setup, locale), monthly: a.providerTbc },
    secondLanguage: { setup: money(A.secondLanguage.setup, locale), monthly: a.included },
    gallery: { setup: money(A.gallery.setup, locale), monthly: a.included },
    extraWork: { setup: `${money(A.extraWork.perBlock, locale)} ${a.per30}`, monthly: a.none },
  };
  return (
    <section id="addons" className={sectionPad}>
      <div className={wrap}>
        <p data-reveal className="eyebrow">{a.eyebrow}</p>
        <Heading text={a.heading} accent={t.accents.addons} className="h2 mt-3 max-w-3xl" />
        <ul className="mt-10 grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {(Object.keys(addonIcons) as (keyof typeof addonIcons)[]).map((id, ai) => {
            const I = addonIcons[id];
            const item = a.items[id];
            return (
              <li key={id} data-reveal style={rd((ai % 3) * 110)} className="card flex flex-col p-6">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-lime text-brand">
                  <I size={22} strokeWidth={1.7} aria-hidden />
                </span>
                <h3 className="mt-5 text-[19px] font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-muted">{item.text}</p>
                <dl className="mt-5 space-y-2 border-t border-line pt-4 text-[14px]">
                  <div className="flex justify-between gap-3">
                    <dt className="whitespace-nowrap text-muted">{a.setup}</dt>
                    <dd className="text-right font-bold">{rows[id].setup}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="whitespace-nowrap text-muted">{a.monthly}</dt>
                    <dd className="text-right font-semibold">{rows[id].monthly}</dd>
                  </div>
                </dl>
              </li>
            );
          })}
        </ul>
        <p className="mt-5 text-[13px] text-muted">{a.note}</p>
      </div>
    </section>
  );
}

/* ───────── About (design: heading + lime card + white cards) ───────── */
export function About({ t }: { t: Dict }) {
  const a = t.about;
  return (
    <section id="about" className={sectionPad}>
      <div className={wrap}>
        <p data-reveal className="eyebrow">{a.eyebrow}</p>
        <Heading text={a.heading} accent={t.accents.about} className="h2 mt-3 max-w-3xl" />
        <p data-reveal style={rd(160)} className="lead mt-5 max-w-3xl">{a.text}</p>
        <div data-reveal style={rd(240)} className="mt-6 flex flex-wrap gap-3">
          <a href={SITE.dmHubUrl} className="btn-ghost">
            {a.link} <ArrowUpRight size={17} aria-hidden />
          </a>
          <a href={SITE.dmConsultantUrl} className="btn-ghost">
            {a.link2} <ArrowUpRight size={17} aria-hidden />
          </a>
        </div>
        <ul className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
          {t.stats.map((s, i) => (
            <li key={s.value} data-reveal style={rd(i * 130)} className={`relative flex min-h-[240px] flex-col justify-end overflow-hidden rounded-[32px] p-7 ${i === 0 ? "bg-lime text-brand" : "card"}`}>
              {i === 0 ? <span aria-hidden className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-brand/10" /> : null}
              <p className={`text-[56px] font-bold leading-none tracking-[-0.04em] md:text-[64px] ${i === 0 ? "" : "text-brand"}`}>{s.value}</p>
              <p className={`mt-3 text-[16px] ${i === 0 ? "text-brand/85" : "text-muted"}`}>{s.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────── FAQ ───────── */
export function Faq({ t }: { t: Dict }) {
  const f = t.faq;
  return (
    <section id="faq" className={sectionPad}>
      <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.7fr]`}>
        <div>
          <p data-reveal className="eyebrow">{f.eyebrow}</p>
          <Heading text={f.heading} accent={t.accents.faq} className="h2 mt-3" />
        </div>
        <div className="space-y-3">
          {f.items.map((i, fi) => (
            <details key={i.q} data-reveal style={rd(fi * 70)} className="group card px-6 py-5 open:shadow-pop">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-semibold md:text-[17px] [&::-webkit-details-marker]:hidden">
                {i.q}
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-tint text-brand transition-colors group-open:bg-lime">
                  <ChevronDown size={18} className="transition-transform group-open:rotate-180" aria-hidden />
                </span>
              </summary>
              <p className="mt-4 max-w-[60ch] text-[15px] leading-relaxed text-muted">{i.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Final CTA (design: dark green band) ───────── */
export function FinalCta({ locale, t }: { locale: Locale; t: Dict }) {
  const c = t.finalCta;
  return (
    <section className="px-3 pb-6 pt-4 md:px-6 md:pb-10">
      <div data-reveal="zoom" className="on-dark relative mx-auto grid max-w-[1280px] items-center gap-10 overflow-hidden rounded-[32px] bg-brand p-7 text-white md:rounded-[40px] md:p-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative">
          <Heading text={c.heading} accent={t.accents.finalCta} className="text-[34px] font-semibold leading-[1.12] tracking-[-0.03em] md:text-[52px]" />
          <p className="mt-6 max-w-lg text-[16px] leading-relaxed text-white/80 md:text-[18px]">{c.text}</p>
          <CtaLink locale={locale} where="final" href={path(locale, "start")} className="btn-lime mt-8">
            {c.cta} <ArrowRight aria-hidden />
          </CtaLink>
        </div>
        <div className="relative -mb-7 md:-mb-14">
          <DeviceScene n={2} className="max-w-[520px]" laptopSizes="(min-width:1024px) 440px, 80vw" />
        </div>
      </div>
    </section>
  );
}
