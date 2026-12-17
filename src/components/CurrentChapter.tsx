"use client";

import { ArrowRightIcon, ExternalLinkIcon } from "./icons";
import { EchoTrigger } from "./ChatBot";
import { useReveal } from "@/lib/use-reveal";
import { trackEvent } from "@/lib/track";

export default function CurrentChapter() {
  const { ref, style } = useReveal({ threshold: 0.1 });

  return (
    <section data-context-section="today" id="dnes" className="section-apple border-t" style={{ borderColor: "var(--border)" }}>
      <div ref={ref} style={style} className="container-apple">
        <div className="grid items-start gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
          <div>
            <div className="flex items-center justify-between gap-3">
              <p className="eyebrow">Současná kapitola</p>
              <EchoTrigger sectionId="today" />
            </div>
            <h2 className="headline-lg mt-5">Dnes stavím vlastní AI velín.</h2>
            <p className="subhead mt-6">
              Agenti si předávají práci. Já přemýšlím, rozhoduju a určuju směr.
            </p>
          </div>

          <div className="longform text-[1.1rem]">
            <p>
              Dnes pro mě AI není jen chatbot. Stavím <strong>autonomní agenty</strong>, kteří přebírají rutinní práci a dokážou se pustit do úkolů, aniž bych jim diktoval každý krok.
            </p>
            <p>
              Mým hlavním agentem je <strong>Doofy</strong>. Zrcadlí mě, rozumí mi a mluví skoro jako já. Když neví, řekne to. A když mu něco nedává smysl, umí mě zarazit. Přesně takovýho parťáka jsem chtěl.
            </p>
            <p>
              Postavil jsem si vlastní AI velín. Z jednoho místa vidím, co běží, co se staví a co potřebuje mou pozornost. Už nejde o samostatný pokusy. Jde o celej způsob práce.
            </p>

            <div className="my-9 rounded-2xl border p-6" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
              <p className="section-label">Důkaz místo slibů</p>
              <p className="mt-3 text-base leading-relaxed" style={{ color: "var(--text)" }}>
                AI Worker už pomohl vyhledat a zpracovat <strong>70+ B2B leadů</strong>. Ne jako ukázka budoucnosti — jako konkrétní výsledek práce agentů.
              </p>
              <a
                href="https://petrpiskacek.cloud/ai-worker"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("click_project", { project: "ai-worker", location: "today" })}
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold"
                style={{ color: "var(--gold)" }}
              >
                Prohlédnout AI Workera <ExternalLinkIcon size={14} />
              </a>
            </div>

            <p>
              A to, co se na těchhle projektech naučím, předávám dál v <strong>AI Kurzech</strong>. Ne teorii z učebnice, ale postupy a zkušenosti z věcí, které sám používám.
            </p>
            <a
              href="https://ai-kurzy-platform.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("click_cta", { cta: "ai-kurzy", location: "today" })}
              className="btn-apple btn-apple-primary mt-3"
            >
              Naučit se to taky <ArrowRightIcon size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
