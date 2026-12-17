"use client";

import { MailIcon } from "./icons";
import { useReveal } from "@/lib/use-reveal";
import { trackEvent } from "@/lib/track";

export default function Contact() {
  const { ref, style } = useReveal({ threshold: 0.2 });

  return (
    <section id="kontakt" className="section-apple">
      <div ref={ref} style={style} className="container-read text-center">
        <p className="eyebrow mb-3">Kontakt</p>
        <h2 className="headline-lg mb-4">Napiš mi, co tě zaujalo.</h2>
        <p className="subhead mb-8 mx-auto max-w-md">
          Klidně jen myšlenku, otázku nebo vlastní zkušenost s AI. Když řešíš konkrétní spolupráci, najdeš mě na petrpiskacek.cz.
        </p>
        <a
          href="mailto:info@petrpiskacek.cz"
          onClick={() => trackEvent("click_contact")}
          className="btn-apple btn-apple-primary inline-flex items-center gap-2"
        >
          <MailIcon size={18} />
          Napiš mi
        </a>
      </div>
    </section>
  );
}
