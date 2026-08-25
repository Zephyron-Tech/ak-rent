"use client";

import { motion, useReducedMotion } from "framer-motion";

const benefits = [
  {
    index: "01",
    title: "Neomezené kilometry",
    body: "Plán neurčuje počítadlo kilometrů. Jeďte tam, kde cesta dává smysl.",
  },
  {
    index: "02",
    title: "Plné pojištění",
    body: "Krytí je součástí pronájmu, ne příplatek ukrytý na konci rezervace.",
  },
  {
    index: "03",
    title: "Asistence na cestě",
    body: "Když plán naruší technika, nejste na řešení sami.",
  },
  {
    index: "04",
    title: "Pohon 4MOTION",
    body: "Jistota pohonu všech kol pro šotolinu, mokrou louku i zimní cestu.",
  },
];

export default function Benefits() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-[1440px] border-x border-border px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28">
        <div className="max-w-5xl">
          <p className="font-mono text-[11px] tracking-[0.16em] text-accent uppercase">
            Standard každého pronájmu
          </p>
          <h2 className="mt-5 text-4xl font-bold leading-[1.02] tracking-[-0.045em] sm:text-5xl lg:whitespace-nowrap lg:text-6xl">
            Co dostanete s každou cestou.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg">
            Kilometry, pojištění ani asistence nejsou volitelné balíčky. Patří k vozu od začátku.
          </p>
        </div>

        <div className="mt-14 border-b border-border lg:mt-20">
          {benefits.map((benefit, index) => (
            <motion.article
              key={benefit.index}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{ duration: 0.55, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group relative grid grid-cols-[48px_1fr] gap-x-4 gap-y-3 border-t border-border py-7 sm:grid-cols-[72px_0.85fr_1.15fr] sm:items-center sm:gap-8 sm:py-9"
            >
              <motion.span
                initial={reduceMotion ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{ duration: 0.7, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="absolute top-[-1px] right-0 left-0 h-px origin-left bg-foreground/45"
              />
              <span className="inline-flex h-9 w-9 items-center justify-center border border-accent/55 bg-accent/8 font-mono text-[11px] tracking-[0.08em] text-accent">
                {benefit.index}
              </span>
              <h3 className="text-xl font-semibold tracking-[-0.025em] sm:text-2xl">{benefit.title}</h3>
              <p className="col-start-2 max-w-xl text-sm leading-6 text-muted sm:col-start-3 sm:text-base sm:leading-7">{benefit.body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
