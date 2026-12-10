import Image from "next/image";
import "@fontsource-variable/inter";
import { ArrowRight, ChevronRight, Hammer, Settings, Users, MessageSquare, ImageIcon, User, MessageSquareText, Tag, House, HandHeart } from "lucide-react";
import type { Locale } from "@/lib/config";
import { demoPath } from "@/lib/routes";
import { getDemo2 } from "@/lib/demos";
import { DemoBar } from "./DemoBar";
import { Demo2Faq } from "./Demo2Client";
import { Demo2Header } from "./Demo2Header";
import { Demo2HeroReview, Demo2Testimonials } from "./Demo2Reviews";

const BR = "#b9502a";
const OR = "#f97316";
const wrap = "mx-auto w-full max-w-[1085px] px-5 md:px-[48px]";

const Btn = ({ href, className = "", children }: { href: string; className?: string; children: React.ReactNode }) => (
  <a href={href} className={`transition-colors ${className}`}>{children}</a>
);

/** Circular-saw silhouette (decorative). */
function Saw({ className = "", color = "currentColor" }: { className?: string; color?: string }) {
  const n = 40, R = 100, r = 93;
  let d = "";
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2, a1 = ((i + 0.55) / n) * Math.PI * 2, a2 = ((i + 1) / n) * Math.PI * 2;
    const p = (a: number, rad: number) => `${(100 + rad * Math.cos(a)).toFixed(2)} ${(100 + rad * Math.sin(a)).toFixed(2)}`;
    d += `${i === 0 ? "M" : "L"}${p(a0, r)} L${p(a1, R)} L${p(a2, r)} `;
  }
  return <svg aria-hidden viewBox="0 0 200 200" className={className}><path d={d + "Z"} fill={color} /></svg>;
}

function Brand({ name, sub, className = "" }: { name: string; sub: string; className?: string }) {
  return (
    <span className={`inline-flex flex-col items-center ${className}`}>
      <span className="grid h-[44px] w-[44px] place-items-center rounded-full border-2 border-current"><Hammer size={20} aria-hidden /></span>
      <span className="-mt-1 border-2 border-current bg-inherit px-2.5 py-[1px] font-mono text-[11px] font-bold leading-[1.4] tracking-[0.1em]">{name}</span>
      <span className="sr-only">{sub}</span>
    </span>
  );
}

const Pill = ({ icon: I, children, dark }: { icon?: React.ComponentType<{ size?: number; className?: string }>; children: React.ReactNode; dark?: boolean }) => (
  <span className={`inline-flex items-center gap-2 rounded-full px-3 py-[5px] text-[11px] font-medium uppercase tracking-[0.04em] ${dark ? "bg-[#2c2a2b] text-[#d8d2c8]" : "bg-[#ece6d8] text-[#4a4541]"}`}>
    {I ? <I size={13} className="text-[#e0642b]" aria-hidden /> : null} {children}
  </span>
);

const H2 = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <h2 className={`text-[38px] font-extrabold uppercase leading-[1.02] tracking-[-0.035em] md:text-[48px] ${className}`}>{children}</h2>
);


const benefitIcons = [MessageSquareText, Tag, House, HandHeart];
const svc = ["framing", "siding", "decks", "remodel", "porches"] as const;
const gal = [
  { src: "g-deck", cls: "row-span-2 md:col-start-1", alt: 0 },
  { src: "g-frame", cls: "col-span-2 md:col-span-2", alt: 1 },
  { src: "g-worker", cls: "", alt: 2 },
  { src: "g-house", cls: "", alt: 3 },
  { src: "g-porch", cls: "", alt: 4 },
  { src: "g-hammer", cls: "", alt: 5 },
  { src: "g-sky", cls: "row-span-2", alt: 6 },
  { src: "g-siding", cls: "col-span-2", alt: 7 },
] as const;
const heroMask: React.CSSProperties = {
  WebkitMaskImage: "linear-gradient(to right, transparent 0, #000 16%), linear-gradient(to bottom, transparent 0, #000 9%)",
  maskImage: "linear-gradient(to right, transparent 0, #000 16%), linear-gradient(to bottom, transparent 0, #000 9%)",
  WebkitMaskComposite: "source-in",
  maskComposite: "intersect",
};

export function Demo2({ locale }: { locale: Locale }) {
  const t = getDemo2(locale);
  const other: Locale = locale === "nl" ? "en" : "nl";
  return (
    <div lang={locale} className="demo-font min-h-screen bg-[#f8f4eb] text-[#1e1c1d]" style={{ fontFamily: "'Inter Variable', system-ui, sans-serif" }}>
      <DemoBar locale={locale} demo="demo-2" />

      <Demo2Header brand={t.brand} nav={t.nav} call={t.call} callHref={t.callHref} otherHref={demoPath(other, "demo-2")} otherLang={other} order={["home", "diensten", "over", "galerij", "contact"]} />

      {/* hero */}
      <section id="home" className="relative overflow-hidden bg-[linear-gradient(180deg,#f3eee1,#ece5d4)]">
        <Saw color="#f8f4eb" className="pointer-events-none absolute -right-[160px] -top-[140px] hidden h-[520px] w-[520px] opacity-60 lg:block" />
        <div className={`${wrap} relative`}>
          <div className="relative pb-0 pt-4 lg:min-h-[500px]">
            <div className="relative z-10 max-w-[560px] pb-4 pt-6 lg:pt-[20px]">
              <p className="flex items-center gap-2 text-[11.5px] uppercase tracking-[0.03em] text-[#4a4541]"><User size={14} className="text-[#e0642b]" aria-hidden /> {t.tagline}</p>
              <h1 className="mt-[14px] text-[40px] font-extrabold uppercase leading-[0.98] tracking-[-0.04em] text-[#b9502a] sm:text-[52px] lg:text-[56px]">
                <span className="block">{t.hero.l1}</span><span className="block lg:whitespace-nowrap">{t.hero.l2}</span>
              </h1>
              <p className="mt-[22px] max-w-[430px] text-[14.5px] leading-[1.75] text-[#3c3733]">{t.hero.text}</p>
              <div className="mt-7 flex flex-wrap gap-2.5">
                <Btn href={t.callHref} className="rounded-full bg-[#1e1c1d] px-[23px] py-[14px] text-[13px] font-medium text-white hover:bg-black">{t.call}</Btn>
                <Btn href="#contact" className="rounded-full bg-[#b9502a] px-[23px] py-[14px] text-[13px] font-medium text-white hover:bg-[#9c4120]">{t.hero.contact}</Btn>
              </div>
            </div>
            <div className="relative mt-8 aspect-[645/190] w-full overflow-hidden lg:absolute lg:bottom-0 lg:right-[-48px] lg:mt-0 lg:aspect-[645/405] lg:w-[644px] lg:overflow-visible">
              <Image src="/demos/demo-2/hero.jpg" alt={t.alt.hero} fill priority sizes="(min-width:1024px) 645px, 100vw" className="object-cover object-top" style={heroMask} />
            </div>
            <Demo2HeroReview items={[{ t: t.hero.review, n: t.hero.reviewer }, ...t.hero.more]} prev={t.ui.prev} next={t.ui.next} />
          </div>
        </div>
      </section>

      {/* services */}
      <section id="diensten" className="relative overflow-hidden bg-[#1e1c1d] py-[70px] text-white md:py-[84px]">
        <Saw color="#262425" className="pointer-events-none absolute -left-[140px] top-[360px] h-[420px] w-[420px]" />
        <div className={`${wrap} relative`}>
          <Pill icon={Settings} dark>{t.services.pill}</Pill>
          <H2 className="mt-3 text-[#f97316]">{t.services.title}</H2>
          <p className="mt-8 max-w-[710px] text-[19px] font-medium leading-[1.4] md:ml-[277px] md:mt-[18px] md:text-[23px]">
            {t.services.a} <span className="text-[#f97316]">{t.services.b}</span> {t.services.c}
          </p>
          <ul className="mt-12 grid gap-[15px] md:mt-[58px] md:grid-cols-6">
            {t.services.items.map((s, i) => (
              <li key={s.t} className={`overflow-hidden rounded-[6px] bg-[#272525] ${i < 2 ? "md:col-span-3" : "md:col-span-2"}`}>
                <div className={`relative ${i < 2 ? "aspect-[485/241]" : "aspect-[317/219]"}`}>
                  <Image src={`/demos/demo-2/${svc[i]}.jpg`} alt="" fill sizes="(min-width:768px) 490px, 100vw" className="object-cover" />
                </div>
                <div className="p-[18px]">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-[23px] font-medium tracking-[-0.01em]">{s.t}</h3>
                    <a href="#contact" className="inline-flex shrink-0 items-center gap-1 text-[12px] text-[#f97316] hover:underline">{t.services.more} <ChevronRight size={12} aria-hidden /></a>
                  </div>
                  <p className="mt-3 text-[12.5px] leading-[1.75] text-[#a8a29b]">{s.d}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-12 text-center md:mt-[46px]"><Btn href="#galerij" className="inline-block rounded-full bg-[#f8f4eb] px-6 py-[13px] text-[13px] font-medium text-[#1e1c1d] hover:bg-white">{t.services.all}</Btn></div>
        </div>
      </section>

      {/* about */}
      <section id="over" className="relative overflow-hidden bg-[#f8f4eb] pb-[50px] pt-[70px] md:pt-[84px]">
        <div className={wrap}>
          <div className="grid gap-8 md:grid-cols-[232px_1fr] md:gap-[79px]">
            <div>
              <Pill>{t.about.pill}</Pill>
              <H2 className="mt-3 whitespace-nowrap">{t.about.title}</H2>
              <p className="mt-5 max-w-[240px] text-[12px] leading-[1.7] text-[#4a4541]">{t.about.side}</p>
              <Btn href="#contact" className="mt-9 inline-block rounded-full border border-[#b9502a] px-[23px] py-[11px] text-[12.5px] font-medium text-[#1e1c1d] hover:bg-[#b9502a] hover:text-white">{t.about.learn}</Btn>
            </div>
            <div className="md:pt-[2px]">
              <p className="text-[21px] font-medium leading-[1.3] tracking-[-0.01em] md:text-[24px]">{t.about.head}</p>
              <p className="mt-6 text-[13px] leading-[1.9] text-[#4a4541]">{t.about.text}</p>
              <dl className="mt-8 grid grid-cols-3 gap-0">
                {t.about.stats.map((s) => (
                  <div key={s.l} className="border-l border-[#d9cfbf] pl-4 md:pl-[17px]">
                    <dt className="text-[34px] font-extrabold leading-none tracking-[-0.03em] text-[#b9502a] md:text-[46px]">{s.n}</dt>
                    <dd className="mt-[10px] text-[11.5px] text-[#4a4541] md:text-[13px]">{s.l}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div className="relative mt-12 aspect-[986/554] overflow-hidden rounded-[6px] md:mt-[62px]">
            <Image src="/demos/demo-2/about.jpg" alt="" fill sizes="(min-width:1085px) 990px, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* benefits */}
      <section className="relative overflow-hidden bg-[#f8f4eb] pb-[84px] pt-[40px] md:pt-[88px]">
        <Saw color="#fbf8f0" className="pointer-events-none absolute -right-[120px] -top-[20px] hidden h-[640px] w-[640px] md:block" />
        <div className={`${wrap} relative`}>
          <Pill>{t.benefits.pill}</Pill>
          <H2 className="mt-3">{t.benefits.title}</H2>
          <p className="mt-6 max-w-[600px] text-[21px] font-medium leading-[1.4] md:mt-[28px] md:text-[24px]">{t.benefits.head}</p>
          <p className="mt-6 max-w-[600px] text-[12.5px] leading-[1.9] text-[#4a4541]">{t.benefits.text}</p>
          <ul className="mt-12 grid gap-y-8 sm:grid-cols-2 md:mt-[64px] md:grid-cols-4">
            {t.benefits.items.map((b, i) => {
              const I = benefitIcons[i];
              return (
                <li key={b.t} className="border-l border-[#d9cfbf] px-[23px] py-1 md:min-h-[158px]">
                  <I size={30} strokeWidth={1.3} className="text-[#b9502a]" aria-hidden />
                  <h3 className="mt-[18px] text-[19px] font-medium leading-[1.25] tracking-[-0.01em]">{b.t}</h3>
                  <p className="mt-3 text-[12.5px] leading-[1.75] text-[#5a544f]">{b.d}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* team */}
      <section className="bg-[#1e1c1d] pb-[90px] pt-[80px] text-white md:pt-[84px]">
        <div className={wrap}>
          <div className="text-center">
            <Pill icon={Users} dark>{t.team.pill}</Pill>
            <H2 className="mt-3 text-[#f97316]">{t.team.title}</H2>
            <p className="mt-6 text-[13px]">{t.team.text}</p>
          </div>
          <ul className="mt-12 grid grid-cols-2 gap-[15px] md:mt-[54px] md:grid-cols-4">
            {t.team.members.map((m, i) => (
              <li key={m.n} className="text-center">
                <div className="relative aspect-[228/222] overflow-hidden rounded-[6px]"><Image src={`/demos/demo-2/team${i + 1}.jpg`} alt={`${t.alt.team} — ${m.n}`} fill sizes="(min-width:768px) 230px, 50vw" className="object-cover" /></div>
                <p className="mt-[14px] text-[17px] font-medium">{m.n}</p>
                <p className="mt-[3px] text-[11.5px] text-[#a8a29b]">{m.r}</p>
              </li>
            ))}
          </ul>
          <div className="mx-auto mt-14 max-w-[612px] rounded-[4px] bg-[#2b2626] px-6 py-9 text-center shadow-inner [background-image:repeating-linear-gradient(8deg,rgba(255,255,255,.025)_0_2px,transparent_2px_9px)] md:mt-[64px] md:px-[26px] md:py-[38px]">
            <p className="text-[24px] font-medium">{t.team.hiringA} <span className="text-[#f97316]">{t.team.hiringB}</span></p>
            <p className="mx-auto mt-4 max-w-[540px] text-[13.5px] leading-[1.8] text-[#c9c3ba]">{t.team.hiringText}</p>
            <Btn href="#contact" className="mt-5 inline-block rounded-full bg-[#f97316] px-[23px] py-[12px] text-[12.5px] font-medium text-white hover:bg-[#ea6a0a]">{t.team.apply}</Btn>
          </div>
        </div>
      </section>

      {/* testimonials */}
      <section className="bg-[#f8f4eb] pb-[84px] pt-[80px] md:pt-[84px]">
        <div className={wrap}>
          <div className="text-center">
            <Pill icon={MessageSquare}>{t.testimonials.pill}</Pill>
            <H2 className="mt-3 text-[#b9502a]">{t.testimonials.title}</H2>
            <p className="mt-6 text-[13px]">{t.testimonials.text}</p>
          </div>
          <Demo2Testimonials items={t.testimonials.items} more={t.testimonials.more} less={t.testimonials.less} />
        </div>
      </section>

      {/* gallery */}
      <section id="galerij" className="bg-[#1e1c1d] pb-[84px] pt-[80px] text-white md:pb-[84px] md:pt-[84px]">
        <div className={wrap}>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <Pill icon={ImageIcon} dark>{t.gallery.pill}</Pill>
              <H2 className="mt-3 text-[#f97316]">{t.gallery.title}</H2>
            </div>
            <Btn href="#galerij" className="rounded-full bg-[#f8f4eb] px-6 py-[13px] text-[12.5px] font-medium text-[#1e1c1d] hover:bg-white">{t.gallery.full}</Btn>
          </div>
          <ul className="mt-10 grid grid-flow-dense auto-rows-[130px] grid-cols-2 gap-3 sm:auto-rows-[180px] md:mt-[68px] md:auto-rows-[203px] md:grid-cols-3 md:gap-[15px]">
            {gal.map((g, i) => (
              <li key={g.src} className={`relative overflow-hidden rounded-[6px] ${g.cls}`}>
                <Image src={`/demos/demo-2/${g.src}.jpg`} alt={t.gallery.alts[i]} fill sizes="(min-width:768px) 330px, 50vw" className="object-cover" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* faq */}
      <section id="contact" className="bg-[#efe9db] py-[70px] md:py-[82px]">
        <div className={`${wrap} grid gap-10 md:grid-cols-[1fr_552px] md:gap-[64px]`}>
          <div className="md:pt-[58px]">
            <H2>{t.faq.title}</H2>
            <p className="mt-5 max-w-[390px] text-[12.5px] leading-[1.75] text-[#4a4541]">{t.faq.text}</p>
            <Btn href="#cta" className="mt-9 inline-block rounded-full border border-[#b9502a] px-[23px] py-[12px] text-[12.5px] font-medium hover:bg-[#b9502a] hover:text-white">{t.faq.contact}</Btn>
          </div>
          <Demo2Faq items={t.faq.items} />
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="relative overflow-hidden bg-[#bb512a] py-[60px] text-center text-white [background-image:repeating-linear-gradient(172deg,rgba(255,255,255,.035)_0_2px,transparent_2px_11px)] md:py-[50px]">
        <Saw color="#efe9db" className="pointer-events-none absolute -left-[250px] -top-[150px] h-[420px] w-[420px] rotate-[18deg]" />
        <Saw color="#1e1c1d" className="pointer-events-none absolute -bottom-[220px] -right-[200px] h-[420px] w-[420px] rotate-[10deg]" />
        <div className="relative mx-auto max-w-[600px] px-5">
          <p className="text-[34px] font-extrabold uppercase leading-[1.08] tracking-[-0.03em] md:text-[40px]">{t.cta.l1}<br />{t.cta.l2}</p>
          <p className="mx-auto mt-5 max-w-[470px] text-[13.5px] leading-[1.75] text-white/90">{t.cta.text}</p>
          <Btn href={t.callHref} className="mt-7 inline-block rounded-full bg-[#f8f4eb] px-[24px] py-[13px] text-[12.5px] font-medium text-[#1e1c1d] hover:bg-white">{t.cta.btn}</Btn>
        </div>
      </section>

      {/* footer */}
      <footer className="relative overflow-hidden bg-[#1e1c1d] pb-8 pt-10 text-white">
        <Saw color="#242223" className="pointer-events-none absolute -left-[120px] top-[120px] h-[520px] w-[520px]" />
        <div className={`${wrap} relative`}>
          <div className="grid gap-6 md:grid-cols-[1fr_474px] md:items-center">
            <span className="text-[#e0642b]"><Brand name={t.brand} sub={t.brandSub} /></span>
            <div>
              <p className="border-t border-[#2e2a28] pt-3 text-[11px] text-[#e0642b]">{t.footer.about}</p>
              <p className="mt-3 text-[13px] leading-[1.75] text-[#b5aea5]">{t.footer.text}</p>
            </div>
          </div>
          <div className="mt-12 md:mt-[58px]">
            <p className="flex items-center gap-4 text-[11px] text-[#e0642b] before:h-px before:flex-1 before:bg-[#2e2a28] after:h-px after:flex-1 after:bg-[#2e2a28]">{t.footer.services}</p>
            <ul className="mt-6 flex flex-wrap justify-between gap-x-6 gap-y-3 text-[22px] font-medium md:text-[23px]">
              {t.services.items.map((s) => <li key={s.t}><a href="#diensten" className="hover:text-[#e0642b]">{s.t}</a></li>)}
            </ul>
            <div className="mt-6 h-px bg-[#2e2a28]" />
          </div>
          <div className="mt-16 grid gap-10 md:mt-[126px] md:grid-cols-[274px_1fr_1fr] md:gap-[22px]">
            <div>
              <p className="flex items-center gap-3 text-[11px] text-[#e0642b] after:h-px after:flex-1 after:bg-[#2e2a28]">{t.footer.nav}</p>
              <ul className="mt-5 space-y-[14px] text-[13px] font-medium">{t.footer.navItems.map((n, i) => <li key={n}><a href={["#home", "#over", "#galerij", "#contact"][i]} className="hover:text-[#e0642b]">{n}</a></li>)}</ul>
            </div>
            <div>
              <p className="flex items-center gap-3 text-[11px] text-[#e0642b] after:h-px after:flex-1 after:bg-[#2e2a28]">{t.footer.address}</p>
              <p className="mt-4 text-[13px] text-[#b5aea5]">{t.footer.addressText}</p>
              <a href="#contact" className="mt-3 inline-flex items-center gap-1 text-[13px] font-medium hover:text-[#e0642b]">{t.footer.map} <ArrowRight size={12} aria-hidden /></a>
              <p className="mt-9 flex items-center gap-3 text-[11px] text-[#e0642b] after:h-px after:flex-1 after:bg-[#2e2a28]">{t.footer.social}</p>
              <div className="mt-4 flex gap-4">
                <a href="#home" aria-label="Facebook" className="grid h-[34px] w-[34px] place-items-center rounded-full bg-white text-[#1e1c1d]"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.5V11H7v4h2.5v6H14v-6h2.8l.7-4H14V8.7c0-.4.3-.7 1-.7z" /></svg></a>
                <a href="#home" aria-label="Instagram" className="grid h-[34px] w-[34px] place-items-center rounded-full bg-white text-[#1e1c1d]"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="4" width="16" height="16" rx="5" /><circle cx="12" cy="12" r="3.6" /><circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" /></svg></a>
              </div>
            </div>
            <div>
              <p className="flex items-center gap-3 text-[11px] text-[#e0642b] after:h-px after:flex-1 after:bg-[#2e2a28]">{t.footer.phone}</p>
              <a href={t.callHref} className="mt-3 block text-[24px] font-medium hover:text-[#e0642b]">{t.footer.phoneText}</a>
              <p className="mt-7 flex items-center gap-3 text-[11px] text-[#e0642b] after:h-px after:flex-1 after:bg-[#2e2a28]">{t.footer.email}</p>
              <a href={`mailto:${t.footer.emailText}`} className="mt-3 block break-all text-[20px] font-medium hover:text-[#e0642b] md:text-[24px]">{t.footer.emailText}</a>
            </div>
          </div>
          <div className="mt-14 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-[#2e2a28] pt-6 text-[11px] text-[#9a938a] md:mt-[58px]">
            <p>{t.footer.copy}</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-1">{t.footer.legal.map((l) => <li key={l}><a href="#home" className="hover:text-white">{l}</a></li>)}</ul>
            <p>{t.footer.credit}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
