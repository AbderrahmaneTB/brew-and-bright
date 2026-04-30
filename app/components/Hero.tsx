"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const stats = [
  { value: "1K", label: "Reviews" },
  { value: "150K", label: "Cups Served" },
  { value: "50", label: "Branches" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#F6EBDA]">
      <Image
        src="/cofe-web/bg_img_hero.png"
        alt=""
        width={220}
        height={220}
        className="pointer-events-none absolute left-4 top-24 w-28 opacity-80 md:w-36"
        aria-hidden="true"
      />
      <Image
        src="/cofe-web/bg_img_hero.png"
        alt=""
        width={240}
        height={240}
        className="pointer-events-none absolute left-24 bottom-6 w-28 rotate-12 opacity-70 md:w-40"
        aria-hidden="true"
      />
      <Image
        src="/cofe-web/coffee_blast.png"
        alt=""
        width={520}
        height={200}
        className="pointer-events-none absolute -bottom-8 right-0 w-60 md:w-96"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center gap-12 px-6 py-16 md:flex-row md:gap-16 md:px-12 md:py-24">
        <div className="flex w-full flex-col items-start gap-6 md:w-[55%]">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-balance font-caveat text-4xl font-semibold leading-tight text-[#4A2C2A] md:text-6xl"
          >
            Start your day strong with the perfect coffee.
          </motion.h1>

          <p className="max-w-md text-sm leading-6 text-[#795039] md:text-base">
            Fuel your focus and elevate your morning mood with our freshly brewed
            blends.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button className="flex items-center gap-2 rounded-full bg-[#4A2C2A] px-6 py-3 text-sm font-semibold text-[#F6EBDA] shadow-sm transition hover:brightness-110">
              Get your cup
              <span className="inline-flex h-2 w-2 rounded-full bg-[#FFBF6A]" />
            </button>
            <button className="text-sm font-semibold text-[#FFBF6A] transition hover:opacity-80">
              See our menu
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl bg-white px-4 py-3 text-center shadow-sm"
              >
                <div className="text-lg font-semibold text-[#4A2C2A]">
                  {stat.value}
                  <span className="text-[#FFBF6A]">+</span>
                </div>
                <div className="text-xs text-[#795039]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex w-full items-center justify-center md:w-[45%]">
          <div className="relative h-[260px] w-[260px] md:h-[390px] md:w-[390px]">
            <Image
              src="/cofe-web/Mask%20group.png"
              alt="Top-down coffee cup"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute right-2 top-8 flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#4A2C2A] shadow">
              4.8
              <Star className="h-3 w-3 text-[#FFBF6A]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
