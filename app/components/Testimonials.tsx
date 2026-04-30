"use client";

import { useCallback } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Lucas D",
    quote:
      "The waffles are out of this world! Crispy, buttery, and perfect with a cappuccino.",
    avatarSrc: "/cofe-web/Ellipse%2011.png",
  },
  {
    name: "Keven W",
    quote:
      "Love the chill atmosphere. I bring my laptop here to work almost every day.",
    avatarSrc: "/cofe-web/Ellipse%20111.png",
  },
  {
    name: "Ethan K",
    quote:
      "Best cold brew I have ever had. Smooth, rich, and not bitter at all.",
    avatarSrc: "/cofe-web/Ellipse%20121.png",
  },
];

export default function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "center", loop: true });

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  return (
    <section className="bg-[#F6EBDA]">
      <div className="mx-auto w-full max-w-6xl px-6 pb-28 md:px-12">
        <h2 className="mb-10 text-center text-2xl font-semibold text-[#795039] md:text-3xl">
          What Our Customers Say
        </h2>

        <div className="relative">
          <button
            type="button"
            onClick={scrollPrev}
            className="absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-[#FFBF6A] p-2 text-[#4A2C2A] shadow-sm"
            aria-label="Scroll testimonials left"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="overflow-hidden px-10" ref={emblaRef}>
            <div className="flex gap-6">
              {testimonials.map((item, index) => {
                const isCenter = index === 1;
                return (
                  <article
                    key={item.name}
                    className={`relative flex min-h-[240px] flex-[0_0_80%] flex-col items-center justify-between rounded-2xl px-5 pb-10 pt-8 text-center shadow-sm md:flex-[0_0_30%] ${
                      isCenter
                        ? "bg-[#4A2C2A] text-[#F6EBDA]"
                        : "bg-[#FFBF6A] text-[#4A2C2A]"
                    }`}
                  >
                    <span
                      className={`absolute right-4 top-3 text-3xl font-bold ${
                        isCenter ? "text-[#FFBF6A]" : "text-[#4A2C2A]/60"
                      }`}
                    >
                      "
                    </span>
                    <p className="text-sm leading-6">{item.quote}</p>
                    <div
                      className={`mt-6 w-full rounded-full px-4 py-2 text-sm font-semibold ${
                        isCenter
                          ? "bg-[#FFBF6A] text-[#4A2C2A]"
                          : "bg-[#F6EBDA] text-[#4A2C2A]"
                      }`}
                    >
                      {item.name}
                    </div>
                    <div className="absolute -bottom-6 left-1/2 h-12 w-12 -translate-x-1/2 overflow-hidden rounded-full border-4 border-white">
                      <Image
                        src={item.avatarSrc}
                        alt={`${item.name} avatar`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={scrollNext}
            className="absolute right-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-[#FFBF6A] p-2 text-[#4A2C2A] shadow-sm"
            aria-label="Scroll testimonials right"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
