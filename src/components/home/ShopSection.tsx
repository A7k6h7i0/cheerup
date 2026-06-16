"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { shopProducts } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ShopSection() {
  return (
    <section className="bg-neutral-50 py-12 md:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading title="From The Shop" align="center" />

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {shopProducts.map((product, i) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group text-center"
            >
              <Link href="/shop" className="block">
                <div className="relative aspect-[3/4] overflow-hidden bg-white">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/20 group-hover:opacity-100">
                    <span className="translate-y-4 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-neutral-900 transition-transform duration-300 group-hover:translate-y-0">
                      View Product
                    </span>
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-[10px] font-medium uppercase tracking-widest text-neutral-500">
                    {product.category}
                  </p>
                  <h3 className="mt-1 font-serif text-sm font-bold uppercase text-neutral-900 md:text-base">
                    {product.name}
                  </h3>
                  {product.rating && (
                    <div className="mt-1 flex items-center justify-center gap-0.5">
                      {Array.from({ length: product.rating }).map((_, j) => (
                        <Star
                          key={j}
                          size={12}
                          className="fill-amber-400 text-amber-400"
                        />
                      ))}
                      <span className="ml-1 text-xs text-neutral-500">
                        Rated {product.rating.toFixed(2)} out of 5
                      </span>
                    </div>
                  )}
                  <p className="mt-2 text-sm font-semibold text-accent">
                    ${product.price}
                  </p>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
