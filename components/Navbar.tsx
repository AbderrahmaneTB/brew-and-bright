"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Search, ShoppingCart } from "lucide-react";

const links = [
  { label: "About Us", href: "#about" },
  { label: "Our Menu", href: "#menu" },
  { label: "Delivery", href: "#delivery" },
];

export default function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-0 z-50 border-b border-brown/10 bg-cream/90 backdrop-blur"
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 md:px-6">
        <div className="flex items-center gap-3">
          <Image
            src="/cofe-web/Espresso.png"
            alt="Bright & Brew logo"
            width={36}
            height={36}
            className="h-9 w-9"
            priority
          />
          <span className="text-base font-semibold text-brown">
            Bright & Brew
          </span>
        </div>

        <nav className="hidden items-center gap-8 text-sm font-medium text-brown md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="transition hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 rounded-full border border-brown/20 bg-white/70 px-3 py-2 text-xs text-brown/70 sm:px-4">
            <Search className="h-4 w-4" />
            <input
              type="text"
              placeholder="Search"
              className="w-20 bg-transparent text-xs text-brown placeholder:text-brown/60 focus:outline-none sm:w-28 sm:text-sm"
              aria-label="Search menu"
            />
          </label>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brown text-cream shadow-sm transition hover:brightness-110"
            aria-label="View cart"
          >
            <ShoppingCart className="h-5 w-5" />
          </button>
        </div>
      </div>
    </motion.header>
  );
}
