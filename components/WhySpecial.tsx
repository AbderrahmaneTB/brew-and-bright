"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
};

export default function WhySpecial() {
  return (
    <section id="delivery" className="relative overflow-hidden py-20 md:py-24">
      <Image
        src="/cofe-web/coffee-3550297_1280%201.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
        quality={100}
        priority={false}
        aria-hidden="true"
      />

      {/* Dark brown overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{ backgroundColor: "#3d1a00", opacity: 0.72 }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 md:grid-cols-2 md:gap-16 md:px-6">
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col gap-6 text-white"
        >
          <h2 className="text-3xl font-semibold md:text-4xl">
            Why We're Special
          </h2>
          <p className="max-w-md text-sm leading-6 text-white/85 md:text-base">
            Brew & Bright real coffee, thoughtfully roasted and made to lift
            your mood and sharpen your day.
          </p>

          {/* Beige pill button with dark brown text */}
          <button
            className="w-fit rounded-full px-8 py-3 text-sm font-semibold shadow-sm transition hover:brightness-110"
            style={{ backgroundColor: "#c8a96e", color: "#3d1a00" }}
          >
            Order Now
          </button>
        </motion.div>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          viewport={{ once: true, amount: 0.3 }}
          className="flex items-center justify-center md:justify-end"
        >
          <Image
            src="/cofe-web/pngwing%202.png"
            alt="Coffee cup with splash"
            width={560}
            height={560}
            className="h-72 w-72 object-contain drop-shadow-lg md:h-[420px] md:w-[420px]"
            quality={100}
          />
        </motion.div>
      </div>
    </section>
  );
}