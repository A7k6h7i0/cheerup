"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import { instagramImages } from "@/data/content";

export function InstagramFeed() {
  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-8 flex items-center justify-center gap-2 text-accent">
          <InstagramIcon size={20} />
          <h2 className="font-serif text-xl font-bold text-neutral-900 md:text-2xl">
            @cheerupblog
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-1 md:grid-cols-6 md:gap-2">
          {instagramImages.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="group relative aspect-square overflow-hidden"
            >
              <Link href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <Image
                  src={src}
                  alt={`Instagram post ${i + 1}`}
                  fill
                  sizes="(max-width: 768px) 33vw, 16vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/40 group-hover:opacity-100">
                  <span className="text-white">
                    <InstagramIcon size={24} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
