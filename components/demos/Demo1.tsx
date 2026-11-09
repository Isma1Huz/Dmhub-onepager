import Image from "next/image";
import { ArrowRight, ArrowUpRight, Sprout, Hexagon, Plane, Leaf, Flower2, Layers } from "lucide-react";
import "@fontsource-variable/urbanist";
import type { Locale } from "@/lib/config";
import { demoPath } from "@/lib/routes";
import { getDemo1 } from "@/lib/demos";
import { DemoBar } from "./DemoBar";
import { Demo1Header } from "./Demo1Header";

const OR = "#ee7f4c";
const logoIcons = [Sprout, Hexagon, Layers, Plane, Leaf, Flower2];
const bars = ["#0b0b0b", "#1c1c1c", "#333", "#4d4d4d", "#666", "#808080", "#999", "#b3b3b3", "#c8c8c8", "#dcdcdc", "#eee"];

const Btn = ({ href, className = "", children }: { href: string; className?: string; children: React.ReactNode }) => (
  <a href={href} className={`transition-colors ${className}`}>{children}</a>
);
const pad980 = "px-5 md:px-[max(60px,calc((100%_-_980px)/2))]";
const pad1020 = "px-5 md:px-[max(40px,calc((100%_-_1020px)/2))]";

export function Demo1({ locale }: { locale: Locale }) {
  const t = getDemo1(locale);
  const other: Locale = locale === "nl" ? "en" : "nl";
  const otherName = other === "en" ? "English" : "Nederlands";
  return (
    <div lang={locale} className="demo-font min-h-screen bg-[#f2f2f2] text-[#222]" style={{ fontFamily: "'Urbanist Variable', system-ui, sans-serif" }}>
      <DemoBar locale={locale} demo="demo-1" />
      <div id="top" className="bg-white">
        <Demo1Header brand={t.brand} nav={t.nav} contact={t.contact} menu={t.menu} otherHref={demoPath(other, "demo-1")} otherLang={other} otherName={otherName} order={["home", "prijzen", "diensten", "blog", "contact"]} />

        {/* hero */}
        <section id="home" className={`${pad980} pb-10 pt-6 md:pb-[50px] md:pt-[22px]`}>
          <div className="relative">
            <h1 className="text-[42px] font-light uppercase leading-[1.08] tracking-[-0.01em] text-[#2b2b2b] sm:text-[58px] lg:text-[72px]">
              <span className="block">{t.hero.l1}</span>
              <span className="block lg:ml-[302px]"><span className="text-[#ee7f4c]">{t.hero.l2a}</span> <span className="text-[#9a9a9a]">{t.hero.l2b}</span></span>
              <span className="block lg:ml-[457px]">{t.hero.l3}</span>
            </h1>
            <div className="mt-5 lg:absolute lg:left-0 lg:top-[86px] lg:mt-0 lg:w-[262px]">
              <p className="max-w-[340px] text-[13px] font-medium leading-[1.55] text-[#222]">{t.hero.text}</p>
              <Btn href="#diensten" className="mt-6 flex items-center gap-1.5 lg:mt-[34px]">
                <span className="rounded-full bg-[#ee7f4c] px-[22px] py-[13px] text-[14px] font-medium text-white lg:w-[212px] lg:text-center">{t.hero.cta}</span>
                <span className="grid h-[43px] w-[43px] place-items-center rounded-full bg-[#ee7f4c] text-white"><ArrowUpRight size={18} aria-hidden /></span>
              </Btn>
            </div>
            <div aria-hidden className="absolute right-[-14px] top-[74px] hidden items-center gap-[3px] lg:flex">
              {bars.map((c, i) => <span key={i} className="block h-[62px] rounded-full" style={{ background: c, width: 18 - i * 0.8 }} />)}
            </div>
          </div>

          <div className="mt-9 grid gap-4 md:mt-[34px] md:grid-cols-[313fr_394fr_229fr] md:gap-[18px]">
            <figure className="relative h-[300px] overflow-hidden rounded-[18px] bg-[#e6edee] md:h-[314px]">
              <Image src="/demos/demo-1/p1.jpg" alt={t.alt.p1} fill priority sizes="(min-width:1024px) 320px, 100vw" className="object-cover" />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-center gap-3 px-[16px] pb-[14px] pt-10 text-[14px] text-[#333] [background:linear-gradient(to_top,rgba(230,237,238,.95),rgba(230,237,238,0))]">
                {t.hero.project} <span className="h-px w-[52px] bg-[#555]" /> {t.hero.year}
              </figcaption>
            </figure>
            <div className="relative h-[300px] overflow-hidden rounded-[18px] md:h-[314px]">
              <Image src="/demos/demo-1/p2.jpg" alt={t.alt.p2} fill priority sizes="(min-width:1024px) 400px, 100vw" className="object-cover object-center" />
            </div>
            <figure className="relative h-[300px] overflow-hidden rounded-[18px] bg-[#1f364a] md:h-[314px]">
              <Image src="/demos/demo-1/p3.jpg" alt={t.alt.p3} fill priority sizes="(min-width:1024px) 240px, 100vw" className="object-cover object-top" />
              <figcaption className="absolute inset-x-0 bottom-0 px-[16px] pb-[14px] pt-16 text-white [background:linear-gradient(to_top,rgba(31,43,56,.95)_30%,rgba(31,43,56,0))]">
                <span className="block text-[34px] font-light leading-none">{t.hero.clientsBig}</span>
                <span className="mt-1 block text-[13px]">{t.hero.clients}</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* trusted + capacity */}
        <section id="prijzen" className="bg-[#1a1a1a] px-5 pb-[70px] pt-[58px] text-white md:px-[10px]">
          <p className="text-center text-[18px] font-medium md:text-[22px]">{t.trusted}</p>
          <ul className="mx-auto mt-10 grid max-w-[1040px] grid-cols-2 items-center gap-x-4 gap-y-8 sm:grid-cols-3 md:flex md:justify-between md:gap-0">
            {t.logos.map((name, i) => {
              const I = logoIcons[i];
              return (
                <li key={name} className="flex items-center justify-center gap-2 text-[20px] font-semibold md:text-[22px]"><I size={22} aria-hidden /> {name}</li>
              );
            })}
          </ul>

          <h2 className="mt-[80px] text-center text-[28px] font-light uppercase leading-[1.35] md:mt-[110px] md:text-[38px]">
            {t.capacity.l1}
            <span className="block md:ml-[60px]">{t.capacity.pre} <span className="text-[#ee7f4c]">{t.capacity.acc}</span> {t.capacity.post}</span>
          </h2>

          <div className="mx-auto mt-14 grid max-w-[980px] gap-4 md:mt-[84px] md:grid-cols-[1fr_18px_1fr_18px_1fr] md:gap-0 md:px-[1px]">
            {t.machines.map((m, i) => (
              <div key={m.title} className="contents">
                {i > 0 ? <div aria-hidden className="hidden bg-[#ee7f4c] md:block" /> : null}
                <div className="bg-[#101010] p-[14px] md:px-[18px] md:pb-[18px] md:pt-[18px]">
                  <h3 className="bg-[#1b1b1b] px-5 py-[18px] text-[20px] font-normal">{m.title}</h3>
                  <ul className="mt-[18px] min-h-[126px] space-y-[17px] bg-[#161616] px-5 py-[18px] text-[15px] md:min-h-[126px]">
                    {m.rows.map(([a, b]) => (
                      <li key={a} className="flex items-center justify-between gap-3 text-[#e5e5e5]"><span>{a}</span><span>{b}</span></li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* services */}
        <section id="diensten" className={`relative overflow-hidden bg-white ${pad1020} py-12 md:py-[42px] [background-image:linear-gradient(to_right,#f0f0f0,#fff_40%)]`}>
          <ul>
            {t.services.map((s, i) => (
              <li key={s.t} className={`relative grid items-center gap-3 py-5 md:min-h-[92px] md:grid-cols-[1fr_290px] md:gap-6 md:py-0 ${i === 1 ? "before:absolute before:inset-y-0 before:left-1/2 before:-z-0 before:w-screen before:-translate-x-1/2 before:bg-[#ee7f4c]" : ""} ${i >= 2 ? "border-b border-[#d9d9d9]" : ""} ${i === 1 ? "md:my-2" : ""}`}>
                <h2 className="relative text-[24px] font-normal uppercase tracking-[-0.005em] text-[#222] md:text-[25px]">{s.t}</h2>
                <p className="relative text-[12.5px] leading-[1.55] text-[#222] md:text-[11.5px] md:leading-[1.6]">{s.d}</p>
                {i === 1 ? (
                  <div className="relative mt-2 h-[170px] w-full max-w-[260px] overflow-hidden md:absolute md:left-[44%] md:top-[-40px] md:mt-0 md:h-[171px] md:w-[134px] md:max-w-none">
                    <Image src="/demos/demo-1/casting.jpg" alt={t.alt.casting} fill sizes="140px" className="object-cover" />
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        </section>

        {/* decentralized */}
        <section className="bg-[#0d0d0d] text-white"><div className="mx-auto grid max-w-[1200px] md:min-h-[292px] md:grid-cols-[1.12fr_1fr]">
          <div className="relative h-[220px] md:h-auto">
            <Image src="/demos/demo-1/map.jpg" alt={t.alt.map} fill sizes="(min-width:768px) 560px, 100vw" className="object-cover object-left" />
          </div>
          <div className="flex flex-col justify-center px-5 py-10 md:px-[20px] md:py-0 md:pr-[50px]">
            <h2 className="max-w-[360px] text-[22px] font-normal uppercase leading-[1.3] md:text-[24px]">{t.decentral.title}</h2>
            <p className="mt-6 max-w-[320px] text-[12.5px] leading-[1.6] text-[#c9c9c9]">{t.decentral.text}</p>
            <Btn href="#diensten" className="mt-6 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#ee7f4c] px-5 py-[9px] text-[12px] font-medium text-white">{t.decentral.cta} <ArrowRight size={13} aria-hidden /></Btn>
          </div>
        </div></section>

        {/* industries */}
        <section id="blog" className="relative overflow-hidden bg-white [background-image:linear-gradient(to_right,#dcdcdc,#fff_38%)]">
          <div aria-hidden className="absolute right-[max(-70px,calc(50%_-_670px))] top-[-30px] hidden h-[400px] w-[400px] rounded-full border border-[#e2e2e2] md:block" />
          <div className={`relative mx-auto grid max-w-[1200px] items-center gap-10 py-14 md:grid-cols-2 md:py-[50px] ${pad1020}`}>
            <div>
              <p className="text-[12.5px] text-[#444]">{t.industries.label}</p>
              <h2 className="mt-2 max-w-[330px] text-[24px] font-normal uppercase leading-[1.2] md:text-[25px]">{t.industries.title}</h2>
              <Btn href="#diensten" className="mt-5 inline-flex min-w-[166px] justify-center rounded-full bg-[#ee7f4c] px-5 py-[7px] text-[11px] font-medium text-white">{t.industries.cta} <ArrowRight size={11} aria-hidden className="ml-1.5 mt-[1px]" /></Btn>
            </div>
            <div className="relative mx-auto aspect-[418/311] w-full max-w-[418px] md:ml-auto md:mr-0">
              <div className="absolute left-[49%] top-0 h-[67.5%] w-[51%] overflow-hidden rounded-[14px] shadow-lg">
                <Image src="/demos/demo-1/jet.jpg" alt={t.alt.jet} fill sizes="220px" className="object-cover" />
              </div>
              <div className="absolute left-0 top-[46.3%] h-[54%] w-[44%] overflow-hidden rounded-[10px] shadow-lg">
                <Image src="/demos/demo-1/train.jpg" alt={t.alt.train} fill sizes="200px" className="object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* final CTA */}
        <section id="contact" className="mx-auto grid max-w-[1200px] overflow-hidden md:grid-cols-2 md:rounded-[26px] md:my-10">
          <div className="bg-[#ee7f4c] px-5 py-14 md:px-[44px] md:py-0 md:pt-[84px]">
            <p className="text-[34px] font-light uppercase leading-[1.25] md:text-[34px]">
              <span className="block text-[#f9d6c4]">{t.final.l1}</span>
              <span className="block text-white md:ml-[68px]">{t.final.l2}</span>
              <span className="block text-[#2b2b2b]">{t.final.l3}</span>
            </p>
            <Btn href="mailto:info@x3d-print.example" className="mt-8 inline-block rounded-full bg-[#ececec] px-6 py-[9px] text-[11px] font-medium text-[#444] hover:bg-white">{t.final.cta}</Btn>
          </div>
          <div className="relative min-h-[280px] md:min-h-[312px]">
            <Image src="/demos/demo-1/man.jpg" alt={t.alt.man} fill sizes="(min-width:768px) 550px, 100vw" className="object-cover object-center" />
          </div>
        </section>
        <p className="bg-[#1a1a1a] px-5 py-6 text-center text-[12px] text-white/60">{t.footer}</p>
      </div>
    </div>
  );
}
