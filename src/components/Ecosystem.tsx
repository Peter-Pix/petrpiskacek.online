"use client";

import { ExternalLinkIcon } from "./icons";
import { EchoTrigger } from "./ChatBot";
import { useReveal } from "@/lib/use-reveal";
import { trackEvent } from "@/lib/track";

const destinations = [
  {
    id: "cz",
    name: "petrpiskacek.cz",
    title: "Spolupráce a služby",
    description: "Když potřebuješ AI agenty, automatizaci nebo web, který řeší konkrétní problém.",
    href: "https://petrpiskacek.cz",
    cta: "Probrat spolupráci",
  },
  {
    id: "cloud",
    name: "petrpiskacek.cloud",
    title: "Skutečné projekty a důkazy",
    description: "Funkční ukázky, aplikace a výsledky. Ne sliby o tom, co AI jednou možná bude umět.",
    href: "https://petrpiskacek.cloud",
    cta: "Prohlédnout projekty",
  },
  {
    id: "ai-kurzy",
    name: "AI Kurzy",
    title: "Naučit se to taky",
    description: "Praktické kurzy z mých zkušeností. Postupy, které sám používám, ne teorie z učebnice.",
    href: "https://ai-kurzy-platform.vercel.app",
    cta: "Objevit AI Kurzy",
  },
];

export default function Ecosystem() {
  const { ref, style } = useReveal({ threshold: 0.1 });

  return (
    <section data-context-section="ecosystem" id="ekosystem" className="section-apple border-t" style={{ borderColor: "var(--border)" }}>
      <div ref={ref} style={style} className="container-apple">
        <div className="flex items-center justify-between gap-3">
          <p className="eyebrow">Ekosystém</p>
          <EchoTrigger sectionId="ecosystem" />
        </div>
        <h2 className="headline-lg mt-5 max-w-3xl">Příběh pokračuje i jinde.</h2>
        <p className="subhead mt-6 max-w-2xl">
          Každý web má svoji roli. Tady je, proč věci dělám. Jinde je můžeš používat, prohlížet nebo se je naučit.
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {destinations.map((destination) => (
            <a
              key={destination.id}
              href={destination.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("click_cta", { cta: destination.id, location: "ecosystem" })}
              className="glass card-hover group flex h-full flex-col rounded-2xl p-7"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.16em]" style={{ color: "var(--gold)" }}>
                {destination.name}
              </p>
              <h3 className="mt-5 text-xl font-semibold leading-snug">{destination.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                {destination.description}
              </p>
              <span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--gold)" }}>
                {destination.cta}
                <ExternalLinkIcon size={14} className="transition-transform group-hover:translate-x-0.5" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
