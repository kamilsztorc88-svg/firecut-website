"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icons";
import { primaryCtas, heroTaglines } from "@/data/cta";
import { trustIndicators } from "@/data/trust-indicators";

export function Hero() {
  const [videoFailed, setVideoFailed] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);
  const reduceMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section id="start" className="relative flex min-h-screen items-center overflow-hidden bg-ink">
      <div className="absolute inset-0">
        {!videoFailed ? (
          <video
            className="h-full w-full object-cover"
            autoPlay
            muted
            playsInline
            poster="/brand/product-nameplate.png"
            onError={() => setVideoFailed(true)}
            onEnded={() => setVideoEnded(true)}
          >
            <source src="/videos/hero-pwp.mp4" type="video/mp4" />
            <source src="/videos/hero-pwp.webm" type="video/webm" />
          </video>
        ) : (
          <Image
            src="/brand/product-nameplate.png"
            alt="FIRE CUT — układ przeciwpożarowego wyłącznika prądu"
            fill
            priority
            className="object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-ink/40" />

        <AnimatePresence>
          {videoEnded && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.16 }}
              transition={{ duration: 1.8, delay: 0.4, ease: "easeOut" }}
              className="pointer-events-none absolute inset-y-0 right-0 hidden w-[38vw] max-w-md items-center justify-center md:flex"
            >
              <div className="relative h-[60%] w-[60%]">
                <Image src="/brand/mark-icon.png" alt="" aria-hidden fill className="object-contain" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-24 pb-16 md:px-10">
        <div className="max-w-2xl">
          <motion.p
            {...fadeUp(0)}
            className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-alarm"
          >
            <span className="h-px w-6 bg-alarm" aria-hidden />
            Projekt · Produkcja · Uruchomienie
          </motion.p>

          <motion.h1
            {...fadeUp(0.1)}
            className="text-balance font-display text-4xl font-bold uppercase leading-[1.05] text-paper md:text-6xl"
          >
            {heroTaglines.headline}
          </motion.h1>

          <motion.p {...fadeUp(0.2)} className="mt-6 max-w-xl text-balance text-base leading-relaxed text-mist md:text-lg">
            {heroTaglines.subheadline}
          </motion.p>

          <motion.div {...fadeUp(0.3)} className="mt-9 flex flex-wrap gap-4">
            <Button href="#konfigurator" variant="primary">
              {primaryCtas.wycenPwp}
            </Button>
            <Button href="#kontakt" variant="outline">
              {primaryCtas.rozmowaZInzynierem}
            </Button>
          </motion.div>

          <motion.p {...fadeUp(0.4)} className="mt-6 text-sm text-mist-dim">
            {heroTaglines.supportLine}
          </motion.p>

          <motion.ul {...fadeUp(0.5)} className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
            {trustIndicators.map((item) => (
              <li key={item} className="flex items-center gap-2 text-xs text-mist">
                <Icon name="check" className="h-4 w-4 text-alarm" />
                {item}
              </li>
            ))}
          </motion.ul>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 md:block">
        <motion.div
          animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="h-9 w-5 rounded-full border border-steel-light"
        >
          <div className="mx-auto mt-1.5 h-1.5 w-1 rounded-full bg-alarm" />
        </motion.div>
      </div>
    </section>
  );
}
