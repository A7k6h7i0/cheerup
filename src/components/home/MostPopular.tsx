"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { popularPosts } from "@/data/content";
import { PostCard } from "@/components/ui/PostCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CategoryBadge } from "@/components/ui/CategoryBadge";
import { formatDate } from "@/lib/utils";

export function MostPopular() {
  const [featured, ...rest] = popularPosts;

  return (
    <section className="py-12 md:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading title="Most Popular" />

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group lg:col-span-7"
          >
            <Link href={`/blog/${featured.slug}`} className="block">
              <div className="relative aspect-[16/11] overflow-hidden md:aspect-[16/10]">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="mt-5">
                <CategoryBadge category={featured.category} className="mb-3" />
                <h3 className="font-serif text-2xl font-bold leading-snug text-neutral-900 transition-colors group-hover:text-accent md:text-3xl">
                  {featured.title}
                </h3>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-neutral-600 md:text-base">
                  {featured.excerpt}
                </p>
                <div className="mt-4 flex items-center gap-2 text-xs text-neutral-500">
                  <span>{featured.author}</span>
                  <span className="text-neutral-300">•</span>
                  <span>{formatDate(featured.date)}</span>
                  {featured.readTime && (
                    <>
                      <span className="text-neutral-300">•</span>
                      <span>{featured.readTime}</span>
                    </>
                  )}
                </div>
              </div>
            </Link>
          </motion.article>

          <div className="flex flex-col gap-6 lg:col-span-5 lg:gap-8">
            {rest.map((post, i) => (
              <PostCard
                key={post.id}
                post={post}
                variant="horizontal"
                index={i}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
