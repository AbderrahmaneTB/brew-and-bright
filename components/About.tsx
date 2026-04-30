"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
};

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-white py-20 md:overflow-visible">
      <Image
        src="/cofe-web/bg_img_hero.png"
        alt=""
        width={420}
        height={320}
        className="pointer-events-none absolute -left-10 -top-10 w-32 -scale-x-100 opacity-90 -z-10 md:-left-16 md:-top-14 md:w-104"
        quality={100}
        aria-hidden="true"
      />
      <Image
        src="/cofe-web/coffee_blast.png"
        alt=""
        width={520}
        height={260}
        className="pointer-events-none absolute -bottom-10 -left-10 w-56 opacity-85 md:-bottom-10 md:w-96 -scale-x-100"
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
          <h2 className="text-3xl font-semibold text-brown md:text-4xl">
            About US
          </h2>
          <p className="text-sm leading-6 text-brown/70 md:text-base">
            At Brew & Bright we brew more than coffee we brew moments that
            sharpen your focus and brighten your day. Our small-batch roasts and
            thoughtful pours turn an ordinary cup into something special, giving
            you a gentle lift and a warm, productive pause. Come in, unwind, and
            let a real cup of coffee change your mood for the better.
          </p>
        </motion.div>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          viewport={{ once: true, amount: 0.3 }}
          className="flex items-center justify-center"
        >
          <div className="relative h-64 w-64 md:h-80 md:w-80">
            <Image
              src="/cofe-web/stylized-cup-coffee-out-coffee-beans-flat-lay%201.png"
              alt="Coffee beans shaped like a cup"
              width={420}
              height={420}
              className="h-full w-full object-contain drop-shadow-md brightness-90 contrast-110"
              quality={100}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
