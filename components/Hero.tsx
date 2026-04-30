"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Coffee, Star } from "lucide-react";

const stats = [
  { value: "1K+", label: "Reviews" },
  { value: "150K+", label: "Cups Served" },
  { value: "50+", label: "Branches" },
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream pb-24 pt-10 md:pt-14">
      <Image
        src="/cofe-web/bg_img_hero.png"
        alt=""
        width={520}
        height={420}
        className="pointer-events-none absolute right-0 top-0 w-52 opacity-100 md:w-80"
        quality={100}
        aria-hidden="true"
      />
      <Image
        src="/cofe-web/bg_img_hero.png"
        alt=""
        width={520}
        height={420}
        className="pointer-events-none absolute -left-10 bottom-0 w-56 -scale-x-100 opacity-100 -z-10 md:-left-16 md:w-96"
        quality={100}
        aria-hidden="true"
      />
      <Image
        src="/cofe-web/coffee_blast.png"
        alt=""
        width={520}
        height={260}
        className="pointer-events-none absolute -bottom-10 right-0 w-60 opacity-90 -z-10 md:w-96"
        quality={100}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 md:grid-cols-2 md:gap-16 md:px-6">
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col gap-6"
        >
          <h1 className="text-balance text-4xl font-semibold uppercase leading-tight text-brown md:text-6xl">
            START YOUR DAY{" "}
            <span className="font-caveat text-accent">STRONG</span> WITH THE{" "}
            <span className="font-caveat text-accent">PERFECT</span> COFFEE.
          </h1>
          <p className="max-w-md text-sm leading-6 text-brown/70 md:text-base">
            Fuel your focus and elevate your morning mood with freshly brewed
            blends and thoughtfully roasted beans.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button className="flex items-center gap-2 rounded-full bg-brown px-6 py-3 text-sm font-semibold text-cream shadow-sm transition hover:brightness-110">
              Get your cup
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-accent text-brown">
                <Coffee className="h-3.5 w-3.5" />
              </span>
            </button>
            <a
              href="#menu"
              className="text-sm font-semibold text-accent transition hover:opacity-80"
            >
              See our menu
            </a>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-white px-4 py-3 text-center shadow-sm"
              >
                <div className="font-caveat text-2xl font-semibold text-brown">
                  {stat.value}
                </div>
                <div className="text-xs text-brown/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
          className="relative flex items-center justify-center"
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            <Image
              src="/cofe-web/Mask%20group.png"
              alt="Latte cup"
              width={520}
              height={520}
              className="h-72 w-72 object-contain drop-shadow-lg md:h-[420px] md:w-[420px]"
              quality={100}
              priority
            />
            <div className="absolute right-2 top-6 flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-semibold text-brown shadow">
              4.8
              <Star className="h-3 w-3 text-accent" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
