"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.308.975.975 1.246 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.334 2.633-1.308 3.608-.975.975-2.242 1.246-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.334-3.608-1.308-.975-.975-1.246-2.242-1.308-3.608C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.07-4.85c.062-1.366.334-2.633 1.308-3.608C4.516 2.497 5.783 2.226 7.15 2.163 8.416 2.105 8.796 2.163 12 2.163zm0-2.163c-3.259 0-3.667.014-4.947.072-1.613.074-3.067.372-4.204 1.508C1.712 2.716 1.414 4.17 1.34 5.783.014 8.416 0 8.741 0 12c0 3.259.014 3.667.072 4.947.074 1.613.372 3.067 1.508 4.204 1.137 1.137 2.591 1.434 4.204 1.508C8.333 23.986 8.741 24 12 24s3.667-.014 4.947-.072c1.613-.074 3.067-.372 4.204-1.508 1.137-1.137 1.434-2.591 1.508-4.204.058-1.28.072-1.688.072-4.947s-.014-3.667-.072-4.947c-.074-1.613-.372-3.067-1.508-4.204C19.014.386 17.56.088 15.947.014 14.667-.014 14.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
    <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.025 1.791-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.874v2.25h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
  </svg>
);

const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.3 }}
      className="bg-white py-16"
    >
      <div
        className="relative mx-auto w-full max-w-6xl overflow-hidden rounded-[32px] px-4 py-10 sm:px-6 sm:py-14 md:px-16"
        style={{ backgroundColor: "#e8c99a" }}
      >
        {/* Coffee grinder — bottom left */}
        <Image
          src="/cofe-web/Footer%20Img.png"
          alt=""
          width={240}
          height={240}
          className="pointer-events-none absolute bottom-0 left-0 hidden w-36 opacity-90 sm:block md:w-52"
          quality={100}
          aria-hidden="true"
        />

        {/* Man with coffee — bottom right */}
        <Image
          src="/cofe-web/Popularmenu%20Img.png"
          alt=""
          width={200}
          height={350}
          className="pointer-events-none absolute bottom-0 right-7 hidden w-32 opacity-90 md:block md:right-6 md:w-40"
          quality={100}
          aria-hidden="true"
        />

        <div className="relative z-10 grid grid-cols-1 gap-8 sm:gap-12 md:grid-cols-2">

          {/* Left column — centered */}
          <div className="flex flex-col items-center gap-4 text-center md:items-start md:pl-40 md:text-left">
            <p className="text-xl font-bold" style={{ color: "#3d1a00" }}>
              Made BY Bytorax
            </p>
            <Image
              src="/cofe-web/Vector.png"
              alt="Bytorax logo"
              width={120}
              height={120}
              className="h-16 w-16 opacity-90 md:h-20 md:w-20"
              quality={100}
            />
            <p className="text-sm" style={{ color: "#3d1a00" }}>
              Passion meets precision in every pixel.
            </p>
          </div>

          {/* Right column — contact */}
          <div className="flex flex-col items-center gap-4 text-center md:items-start md:text-left">
            <h3 className="text-xl font-bold" style={{ color: "#3d1a00" }}>
              Contact Us
            </h3>
            <div className="space-y-1 text-sm" style={{ color: "#3d1a00" }}>
              <p>Brew&Brightmail.com</p>
              <p>WWW.BrewBright.com</p>
              <p>+1 255-818-0032</p>
            </div>
            <div className="flex flex-col items-center gap-2 text-sm font-medium md:items-start" style={{ color: "#3d1a00" }}>
              <div className="flex items-center gap-2">
                <InstagramIcon />
                <span>@BrewBright</span>
              </div>
              <div className="flex items-center gap-2">
                <FacebookIcon />
                <span>@BrewBright</span>
              </div>
              <div className="flex items-center gap-2">
                <TwitterIcon />
                <span>@BrewBright</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}