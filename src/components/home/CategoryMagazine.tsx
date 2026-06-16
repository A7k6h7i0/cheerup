"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { categorySections } from "@/data/content";
import { PostCard } from "@/components/ui/PostCard";
import { CategoryBadge } from "@/components/ui/CategoryBadge";
import { formatDate } from "@/lib/utils";

export function CategoryMagazine() {
  return (
    <section className="py-12 md:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {categorySections.map((section, sectionIndex) => {
          const [featured, ...sidePosts] = section.posts;

          return (
            <motion.div
              key={section.slug}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className={sectionIndex > 0 ? "mt-16 md:mt-20" : ""}
            >
              <div className="mb-8 flex items-center justify-between border-b border-neutral-200 pb-4">
                <Link href={`/category/${section.slug}`}>
                  <h2 className="font-serif text-2xl font-bold text-neutral-900 transition-colors hover:text-accent md:text-3xl">
                    {section.name}
                  </h2>
                </Link>
                <Link
                  href={`/category/${section.slug}`}
                  className="text-xs font-semibold uppercase tracking-widest text-neutral-500 transition-colors hover:text-accent"
                >
                  View All →
                </Link>
              </div>

              <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
                <article className="group lg:col-span-7">
                  <Link href={`/blog/${featured.slug}`} className="block">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={featured.image}
                        alt={featured.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="mt-4">
                      <CategoryBadge
                        category={featured.category}
                        className="mb-2"
                      />
                      <h3 className="font-serif text-xl font-bold leading-snug text-neutral-900 transition-colors group-hover:text-accent md:text-2xl">
                        {featured.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm text-neutral-600">
                        {featured.excerpt}
                      </p>
                      <p className="mt-2 text-xs text-neutral-500">
                        {formatDate(featured.date)}
                      </p>
                    </div>
                  </Link>
                </article>

                <div className="grid gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
                  {sidePosts.map((post, i) => (
                    <PostCard
                      key={post.id}
                      post={post}
                      variant="horizontal"
                      index={i}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
