"use client";

import { ArrowRightIcon } from "./icons";
import { EchoTrigger } from "./ChatBot";
import { trackEvent } from "@/lib/track";

export default function Hero() {
  return (
    <section
      id="top"
      data-context-section="hero"
      className="hero-bg relative overflow-hidden px-5 pb-20 pt-32 sm:pb-28 sm:pt-40"
    >
      <div className="hero-grid" aria-hidden="true" />
      <div className="container-apple relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-[1.12fr_.88fr]">
          <div className="animate-fade-in-up">
            <div className="flex items-center justify-between gap-4">
              <p className="eyebrow" style={{ color: "var(--gold)" }}>
                AI &amp; technologie · experimenty · myšlení
              </p>
              <EchoTrigger sectionId="hero" />
            </div>
            <h1 className="headline-xl mt-6 max-w-3xl !text-[clamp(2.65rem,6.2vw,5.4rem)]">
              Na počítače jsem čekal celý život.
            </h1>
            <p className="subhead mt-7 max-w-2xl">
              Programovat jsem začal jako dítě. Už tehdy jsem snil o tom, že jednou budu moci
              s počítačem nejen pracovat, ale také si s ním povídat, přemýšlet a tvořit.
              Dnes je to realita. A já zjišťuju, kam až se s ní dá dojít.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#pribeh"
                onClick={() => trackEvent("click_cta", { cta: "story", location: "hero" })}
                className="btn-apple btn-apple-primary w-full sm:w-auto"
              >
                Přečíst můj příběh <ArrowRightIcon size={17} />
              </a>
              <a
                href="#dnes"
                onClick={() => trackEvent("click_cta", { cta: "today", location: "hero" })}
                className="btn-apple btn-apple-secondary w-full sm:w-auto"
              >
                Co právě stavím
              </a>
            </div>
            <p className="mt-6 text-sm" style={{ color: "var(--text-muted)" }}>
              Petr Piskáček · AI, psychologie a kód.
            </p>
          </div>

          <div className="glass relative rounded-[1.75rem] p-7 shadow-[var(--card-shadow)] sm:p-9">
            <p className="section-label">Dětský sen → dnešní práce</p>
            <p className="mt-8 text-xl leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              Nejen s počítačem pracovat.
            </p>
            <div className="mt-5 space-y-5 border-l pl-6" style={{ borderColor: "var(--gold)" }}>
              {[
                ["Povídat si.", "Ptát se a dostávat odpovědi."],
                ["Přemýšlet.", "Propojovat nápady a hledat souvislosti."],
                ["Tvořit.", "Měnit myšlenky ve věci, které fungují."],
              ].map(([title, description]) => (
                <div key={title}>
                  <p className="text-2xl font-semibold tracking-tight" style={{ color: "var(--gold)" }}>
                    {title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {description}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-8 border-t pt-6 text-sm leading-relaxed" style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}>
              Ten sen je dnes realita. Teď chci vědět, kam až nás může dovést.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
