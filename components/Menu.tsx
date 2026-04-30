"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const menuItems = [
  {
    name: "Cappuccino",
    description: "Coffee 50% | Milk 50%",
    price: "$5.50",
    image: "/cofe-web/Rectangle%2017.png",
  },
  {
    name: "Flat White",
    description: "Silky milk and rich espresso",
    price: "$4.75",
    image: "/cofe-web/Rectangle%207.png",
  },
  {
    name: "Espresso",
    description: "Intense, pure, and aromatic",
    price: "$4.50",
    image: "/cofe-web/Rectangle%20.png",
  },
  {
    name: "Macchiato",
    description: "Espresso topped with foam",
    price: "$6.10",
    image: "/cofe-web/Rectangle%2027.png",
  },
  {
    name: "Mocha",
    description: "Espresso with chocolate drizzle",
    price: "$8.25",
    image: "/cofe-web/Rectangle%208.png",
  },
  {
    name: "Waffle",
    description: "Crispy outside, fluffy inside",
    price: "$5.50",
    image: "/cofe-web/Rectangle7%207.png",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
};

export default function Menu() {
  return (
    <section id="menu" className="relative bg-cream py-20">
      <Image
        src="/cofe-web/Union.png"
        alt=""
        width={80}
        height={80}
        className="pointer-events-none absolute right-6 top-20 hidden h-12 w-12 opacity-20 md:block"
        aria-hidden="true"
      />
      <div className="mx-auto w-full max-w-7xl px-4 md:px-6">
        <motion.h2
          {...fadeUp}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center text-3xl font-semibold text-brown md:text-4xl"
        >
          Special menu for you
        </motion.h2>

        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {menuItems.map((item, index) => (
            <motion.article
              key={item.name}
              {...fadeUp}
              transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.1 }}
              viewport={{ once: true, amount: 0.2 }}
              className="group relative flex flex-col rounded-2xl bg-white p-4 pb-10 shadow-[0_10px_24px_rgba(0,0,0,0.08)] transition hover:-translate-y-2"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-white">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(min-width: 1024px) 280px, (min-width: 640px) 40vw, 100vw"
                  quality={100}
                  className="object-cover object-center"
                />
              </div>
              <div className="relative mt-4 flex flex-1 flex-col items-center rounded-xl bg-[#FFBF6A] px-4 pb-6 pt-4 text-center text-[#4A2C2A]">
                <h3 className="text-sm font-semibold">{item.name}</h3>
                <p className="mt-1 text-xs text-[#4A2C2A]/70">{item.description}</p>
                <span className="mt-2 text-sm font-semibold">{item.price}</span>
                <Image
                  src="/cofe-web/Union.png"
                  alt=""
                  width={20}
                  height={20}
                  className="absolute bottom-3 left-3 h-4 w-4 opacity-80"
                  aria-hidden="true"
                />
              </div>
              <button className="absolute -bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-[#4A2C2A] px-5 py-2 text-xs font-semibold text-white shadow-md transition hover:brightness-110">
                Order Now
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
