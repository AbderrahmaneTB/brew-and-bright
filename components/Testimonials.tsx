"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Lucas D",
    quote:
      "The waffles are out of this world. Crispy, buttery, and perfect with a cappuccino.",
    avatar: "/cofe-web/Ellipse%2011.png",
  },
  {
    name: "Keven W",
    quote:
      "Love the chill atmosphere. I bring my laptop here to work almost every day.",
    avatar: "/cofe-web/Ellipse%20111.png",
  },
  {
    name: "Ethan K",
    quote: "Best cold brew I have ever had. Smooth, rich, and not bitter at all.",
    avatar: "/cofe-web/Ellipse%20121.png",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
};

export default function Testimonials() {
  return (
    <section className="relative bg-cream py-20">
      <Image
        src="/cofe-web/coffee_blast.png"
        alt=""
        width={520}
        height={260}
        className="pointer-events-none absolute -bottom-10 right-0 w-52 opacity-100 md:w-120"
        quality={100}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 md:px-6">
        <motion.h2
          {...fadeUp}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center text-3xl font-semibold text-brown md:text-left md:text-4xl"
        >
          What Our Customers Say
        </motion.h2>

        <div className="relative mt-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-6 md:px-10">
            {testimonials.map((item, index) => (
              <motion.article
                key={item.name}
                {...fadeUp}
                transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.1 }}
                viewport={{ once: true, amount: 0.3 }}
                className="relative overflow-visible rounded-2xl bg-white shadow-lg"
              >
                <div className="relative bg-brown px-6 pb-12 pt-8 text-cream">
                  <span className="absolute right-4 top-2 text-6xl font-semibold text-cream">
                    "
                  </span>
                  <p className="text-sm leading-6">{item.quote}</p>
                </div>
                <div className="relative bg-accent pb-10 pt-10 text-center">
                  <Image
                    src={item.avatar}
                    alt={`${item.name} avatar`}
                    width={64}
                    height={64}
                    className="absolute bottom-0 left-1/2 h-12 w-12 -translate-x-1/2 translate-y-1/2 rounded-full border-4 border-cream object-cover"
                    quality={100}
                  />
                  <p className="text-sm font-semibold text-brown">
                    {item.name}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
