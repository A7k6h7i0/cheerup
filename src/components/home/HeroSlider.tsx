"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { heroSlides } from "@/data/content";
import { CategoryBadge } from "@/components/ui/CategoryBadge";
import { formatDate } from "@/lib/utils";

export function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideCount = heroSlides.length;

  const goTo = useCallback(
    (index: number) => {
      setDirection(index > current ? 1 : -1);
      setCurrent(index);
    },
    [current],
  );

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % slideCount);
  }, [slideCount]);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + slideCount) % slideCount);
  }, [slideCount]);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const slide = heroSlides[current];

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? "100%" : "-100%",
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? "-100%" : "100%",
      opacity: 0,
    }),
  };

  return (
    <section className="relative overflow-hidden bg-neutral-900">
      <div className="relative aspect-[4/3] md:aspect-[21/9] lg:aspect-[21/8]">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={current}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={current === 0}
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto w-full max-w-7xl px-4 pb-10 md:px-6 md:pb-14 lg:pb-16">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="max-w-2xl"
              >
                <CategoryBadge
                  category={slide.category}
                  variant="overlay"
                  className="mb-4"
                />
                <Link href={`/blog/${slide.slug}`}>
                  <h1 className="font-serif text-3xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
                    {slide.title}
                  </h1>
                </Link>
                <p className="mt-3 line-clamp-2 text-sm text-white/80 md:mt-4 md:text-base">
                  {slide.excerpt}
                </p>
                <p className="mt-4 text-xs text-white/60 md:text-sm">
                  {slide.author} · {formatDate(slide.date)}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <button
          type="button"
          onClick={prev}
          className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white backdrop-blur-sm transition-colors hover:bg-white/25 md:left-6 md:p-3"
          aria-label="Previous slide"
        >
          <ChevronLeft size={22} />
        </button>
        <button
          type="button"
          onClick={next}
          className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white backdrop-blur-sm transition-colors hover:bg-white/25 md:right-6 md:p-3"
          aria-label="Next slide"
        >
          <ChevronRight size={22} />
        </button>
      </div>

      <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2 md:bottom-6">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === current
                ? "w-8 bg-accent"
                : "w-4 bg-white/40 hover:bg-white/60"
            }`}
          />
        ))}
      </div>

      <div className="hidden border-t border-white/10 bg-neutral-900/95 lg:block">
        <div className="mx-auto grid max-w-7xl grid-cols-5 divide-x divide-white/10">
          {heroSlides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => goTo(i)}
              className={`px-4 py-4 text-left transition-colors hover:bg-white/5 md:px-6 ${
                i === current ? "bg-white/5" : ""
              }`}
            >
              <span
                className={`text-[10px] font-semibold uppercase tracking-widest ${
                  i === current ? "text-accent" : "text-white/40"
                }`}
              >
                0{i + 1}
              </span>
              <p
                className={`mt-1 line-clamp-1 font-serif text-sm ${
                  i === current ? "text-white" : "text-white/60"
                }`}
              >
                {s.title}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
