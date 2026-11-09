import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import "@fontsource-variable/inter-tight";
import type { Locale } from "@/lib/config";
import { demoPath } from "@/lib/routes";
import { getDemo3 } from "@/lib/demos";
import { DemoBar } from "./DemoBar";
import { Demo3Nav } from "./Demo3Nav";

const tag = { blue: "bg-[#1a73c8]", pink: "bg-[#d9689b]", green: "bg-[#169b5c]" } as const;
const navIds = { l: ["about", "impact", "communities", "years"], r: ["careers", "report", "news"] } as const;
const fourImg = ["c1", "c2", "c3", "c4"] as const;
const impactImg = ["i1", "i2", "i3", "i4"] as const;

const H = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <h2 className={`font-bold tracking-[-0.065em] text-black ${className}`}>{children}</h2>
);
const Outline = ({ children, href, className = "" }: { children: React.ReactNode; href: string; className?: string }) => (
  <a href={href} className={`inline-flex items-center gap-3 rounded-full border-2 border-black px-[22px] py-[10px] text-[13px] uppercase tracking-[-0.03em] text-black transition-colors hover:bg-black hover:text-white md:px-[30px] md:py-[16px] md:text-[clamp(13px,0.97vw,18px)] ${className}`}>
    {children} <ChevronRight size={15} strokeWidth={3} aria-hidden />
  </a>
);
const Glass = ({ children, href }: { children: React.ReactNode; href: string }) => (
  <a href={href} className="absolute left-1/2 top-[42%] inline-flex -translate-x-1/2 items-center gap-2.5 whitespace-nowrap rounded-full border border-white/50 bg-white/15 px-6 py-[13px] text-[14px] uppercase tracking-[-0.03em] text-white shadow-[inset_0_0_14px_rgba(255,255,255,.25)] backdrop-blur-md transition-colors hover:bg-white/30 md:px-[30px] md:text-[clamp(13px,0.98vw,18px)]">
    {children} <ChevronRight size={14} strokeWidth={3} aria-hidden />
  </a>
);
const title = "text-[clamp(38px,4.5vw,84px)] leading-[1.02]";
const sub = "text-[clamp(14px,1.34vw,25px)] uppercase leading-[1.25] tracking-[-0.05em] text-black";
const body = "text-[clamp(15.5px,1.13vw,21px)] leading-[1.5] tracking-[-0.045em] text-black";
const cardTitle = "text-[clamp(28px,2.7vw,50px)] leading-[1.06] text-black";

export function Demo3({ locale }: { locale: Locale }) {
  const t = getDemo3(locale);
  const other: Locale = locale === "nl" ? "en" : "nl";
  return (
    <div lang={locale} className="demo-font min-h-screen bg-white" style={{ fontFamily: "'Inter Tight Variable', 'Helvetica Neue', Helvetica, Arial, sans-serif" }}>
      <DemoBar locale={locale} demo="demo-3" />
      <div className="mx-auto max-w-[1860px] bg-white">
        <span id="top" />
        <Demo3Nav brand={t.brand} left={t.navL.map((label, i) => ({ label, id: navIds.l[i] }))} right={t.navR.map((label, i) => ({ label, id: navIds.r[i] }))} menu={t.menu} otherHref={demoPath(other, "demo-3")} otherLang={other} order={["top", "about", "careers", "years", "report", "impact", "communities", "news"]} />

        {/* hero */}
        <section className="relative isolate min-h-[560px] overflow-hidden bg-[#15171c] text-white md:aspect-[1933/1252] md:min-h-0">
          <Image src="/demos/demo-3/hero.jpg" alt={t.alt.hero} fill priority sizes="(min-width:1860px) 1860px, 100vw" className="-z-10 object-cover object-[60%_30%]" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-[62%] bg-[linear-gradient(to_top,rgba(8,9,12,.92),rgba(8,9,12,.55)_45%,transparent)]" />
          <div className="absolute inset-x-0 bottom-0 px-5 pb-8 md:px-[3.6%] md:pb-[4.2%]">
            <h1 className="text-[clamp(44px,8vw,152px)] font-bold leading-[0.93] tracking-[-0.07em]">{t.hero.l1}<br />{t.hero.l2}</h1>
            <div className="mt-5 flex flex-col gap-5 md:mt-[2.4%] md:flex-row md:items-center md:justify-between md:gap-10">
              <p className="max-w-[1000px] text-[13px] font-light uppercase leading-[1.3] tracking-[-0.04em] md:text-[clamp(14px,1.34vw,25px)]">{t.hero.text}</p>
              <a href="#about" className="inline-flex w-fit shrink-0 items-center gap-3 rounded-full border border-white/50 bg-white/10 px-6 py-[13px] text-[12px] font-light uppercase tracking-[-0.03em] backdrop-blur-md transition-colors hover:bg-white/25 md:mr-[16%] md:px-[32px] md:py-[16px] md:text-[clamp(12px,0.96vw,18px)]">
                {t.hero.cta} <ChevronRight size={14} strokeWidth={2.5} aria-hidden />
              </a>
            </div>
          </div>
        </section>

        {/* is ... */}
        <section id="about" className="px-4 pt-[70px] md:px-[1%] md:pt-[clamp(90px,13.4vw,250px)]">
          <H className="text-center text-[clamp(40px,4.5vw,84px)] leading-[1.02]">{t.is}</H>
          <div className="mt-8 grid gap-10 md:mt-[2.8%] md:grid-cols-2 md:gap-[1.3%]">
            {t.two.map((c, i) => (
              <article key={c.t} id={i === 1 ? "careers" : undefined}>
                <div className="relative aspect-[930/629] overflow-hidden rounded-[14px] bg-[#e8e8e8]">
                  <Image src={`/demos/demo-3/${i === 0 ? "purpose" : "talent"}.jpg`} alt={i === 0 ? t.alt.purpose : t.alt.talent} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
                </div>
                <h3 className={`mt-6 font-bold tracking-[-0.065em] md:mt-[3.4%] ${cardTitle}`}>{c.t}</h3>
                <p className={`mt-4 max-w-[760px] ${body}`}>{c.d}</p>
                <Outline href={i === 0 ? "#years" : "#impact"} className="mt-6 md:mt-[2.2%]">{c.cta}</Outline>
              </article>
            ))}
          </div>
        </section>

        {/* 225 years */}
        <section id="years" className="px-4 pt-[80px] md:px-[1%] md:pt-[clamp(100px,10.4vw,196px)]">
          <div className="mx-auto max-w-[1200px] text-center">
            <H className={title}>{t.years.t}</H>
            <p className={`mt-3 ${sub}`}>{t.years.s}</p>
          </div>
          <div className="mt-10 grid gap-x-[1.3%] gap-y-10 sm:grid-cols-2 md:mt-[4.2%] lg:grid-cols-4">
            {t.four.map((c, i) => (
              <article key={c.t}>
                <div className="relative aspect-square overflow-hidden rounded-[14px]"><Image src={`/demos/demo-3/${fourImg[i]}.jpg`} alt={t.alt.c[i]} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover" /></div>
                <h3 className={`mt-6 font-bold tracking-[-0.065em] md:mt-[6.5%] lg:min-h-[2.12em] ${cardTitle}`}>{c.t}</h3>
                <p className={`mt-4 ${body}`}>{c.d}</p>
                <Outline href={["#report", "#years", "#communities", "#news"][i]} className="mt-6">{c.cta}</Outline>
              </article>
            ))}
          </div>
        </section>

        {/* annual report */}
        <section id="report" className="pt-[80px] md:pt-[clamp(100px,10.2vw,190px)]">
          <div className="px-4 text-center">
            <H className={title}>{t.report.t}</H>
            <p className={`mt-3 ${sub}`}>{t.report.s}</p>
            <Outline href="#impact" className="mt-6 md:mt-[2.2%]">{t.report.cta}</Outline>
          </div>
          <div className="relative mt-10 aspect-[1931/773] min-h-[220px] w-full md:mt-[3.2%]"><Image src="/demos/demo-3/report.jpg" alt={t.alt.report} fill sizes="(min-width:1860px) 1860px, 100vw" className="object-cover" /></div>
        </section>

        {/* impact */}
        <section id="impact" className="px-4 pt-[80px] md:px-[1%] md:pt-[clamp(100px,12.9vw,240px)]">
          <div className="mx-auto max-w-[1500px] text-center">
            <H className={title}>{t.impact.t}</H>
            <p className={`mt-3 ${sub}`}>{t.impact.s}</p>
          </div>
          <div id="communities" className="mt-10 grid gap-x-[1.6%] gap-y-12 md:mt-[4%] lg:grid-cols-2">
            {t.impact.items.map((it, i) => (
              <article key={it.t} className="grid items-start gap-5 sm:grid-cols-[minmax(0,43%)_1fr] sm:gap-[3%]">
                <div className="relative aspect-[401/403] overflow-hidden rounded-[12px]">
                  <Image src={`/demos/demo-3/${impactImg[i]}.jpg`} alt={t.alt.i[i]} fill sizes="(min-width:1024px) 22vw, (min-width:640px) 40vw, 100vw" className="object-cover" />
                  <Glass href="#news">{t.impact.read}</Glass>
                </div>
                <div>
                  <span className={`inline-block rounded-full px-[14px] py-[5px] text-[13px] uppercase tracking-[-0.03em] text-white md:text-[clamp(12px,0.9vw,17px)] ${tag[it.kind as keyof typeof tag]}`}>{it.tag}</span>
                  <h3 className={`mt-4 font-bold tracking-[-0.065em] ${cardTitle}`}>{it.t}</h3>
                  <p className={`mt-4 max-w-[560px] ${body}`}>{it.d}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* news */}
        <section id="news" className="px-4 pb-[40px] pt-[80px] md:px-[1%] md:pt-[clamp(100px,10.4vw,196px)]">
          <div className="mx-auto max-w-[1300px] text-center">
            <H className={title}>{t.news.t}</H>
            <p className={`mt-3 ${sub}`}>{t.news.s}</p>
          </div>
          <div className="mt-10 grid gap-y-10 md:mt-[4.4%] lg:grid-cols-3">
            {t.news.items.map((n) => (
              <article key={n.t} className="flex flex-col border-l border-black px-[22px] pb-1 md:px-[clamp(16px,1.4vw,26px)]">
                <span className="inline-block w-fit rounded-full bg-black px-[14px] py-[6px] text-[13px] uppercase tracking-[-0.04em] text-white md:text-[clamp(12px,0.9vw,17px)]">{n.date}</span>
                <h3 className={`mt-6 font-bold tracking-[-0.065em] md:mt-[6%] ${cardTitle}`}>{n.t}</h3>
                <div className="mt-5 space-y-3">{n.d.map((p) => <p key={p} className={body}>{p}</p>)}</div>
                <div className="mt-auto pt-7"><Outline href="#about">{t.news.cta}</Outline></div>
              </article>
            ))}
          </div>
        </section>

        <footer className="px-3 pb-6 pt-8 md:px-[1.2%]">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-[34px] bg-black px-6 py-4 text-[12px] uppercase tracking-[-0.04em] text-white md:rounded-full md:px-[2%] md:py-[1.1%] md:text-[clamp(12px,0.97vw,18px)]">
            <ul className="flex gap-5">
              {(["nl", "en"] as const).map((l) => (
                <li key={l}>{l === locale ? <span aria-current="true" className="underline underline-offset-4">{l.toUpperCase()}</span> : <Link href={demoPath(l, "demo-3")} hrefLang={l} lang={l} className="text-white/80 hover:text-white">{l.toUpperCase()}</Link>}</li>
              ))}
            </ul>
            <ul className="flex flex-wrap gap-x-5 gap-y-1">{t.footer.links.map((l) => <li key={l}><a href="#top" className="hover:text-white/70">{l}</a></li>)}</ul>
            <ul className="flex gap-5">{t.footer.social.map((l) => <li key={l}><a href="#top" className="hover:text-white/70">{l}</a></li>)}</ul>
          </div>
        </footer>
      </div>
    </div>
  );
}
