"use client";

import { motion, useReducedMotion } from "framer-motion";
import Button from "@/components/ui/Button";
import CoverImage from "@/components/ui/CoverImage";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-[calc(100dvh-68px)] items-start overflow-hidden border-b border-border">
      <div className="absolute inset-0">
        <CoverImage
          src="/images/cr001891on-vw-grand-california-gallery-05-2x1.webp"
          alt="Volkswagen Grand California v přírodě s roztaženou markýzou"
          className="h-full"
          sizes="100vw"
          priority
          imageClassName="object-[65%_center] sm:object-center"
        />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,20,22,0.82)_0%,rgba(20,20,22,0.66)_58%,rgba(20,20,22,0.38)_100%)] sm:bg-[linear-gradient(90deg,rgba(20,20,22,0.95)_0%,rgba(20,20,22,0.72)_48%,rgba(20,20,22,0.3)_100%)]" />
      <div className="relative mx-auto w-full max-w-[1440px] px-5 pt-12 pb-10 min-[375px]:pt-16 sm:px-8 sm:pt-20 sm:pb-12 lg:px-12">
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase"
        >
          VW Grand California 680 / 4MOTION
        </motion.p>

        <motion.h1
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="display-heading mt-5 max-w-4xl text-4xl font-black leading-[1.02] tracking-[-0.045em] uppercase min-[375px]:text-5xl sm:text-7xl lg:text-[clamp(5.5rem,8vw,8rem)]"
        >
          Dál než končí asfalt.
        </motion.h1>

        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-xl text-base leading-7 text-foreground/80 sm:text-lg"
        >
          Prémiový obytný vůz 4×4. Bez limitu kilometrů, s plným pojištěním a asistencí.
        </motion.p>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <Button href="/rezervace">Vybrat termín</Button>
          <Button href="/vozovy-park" variant="ghost">
            Poznat vůz
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
