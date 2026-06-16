"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CategoryBadge } from "@/components/ui/CategoryBadge";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { Post } from "@/types";

interface PostCardProps {
  post: Post;
  variant?: "default" | "overlay" | "horizontal" | "compact";
  index?: number;
  className?: string;
}

export function PostCard({
  post,
  variant = "default",
  index = 0,
  className,
}: PostCardProps) {
  const imageHeight =
    variant === "compact" ? "aspect-[4/3]" : "aspect-[4/3] md:aspect-[16/11]";

  if (variant === "overlay") {
    return (
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, delay: index * 0.08 }}
        className={cn("group relative overflow-hidden", className)}
      >
        <Link href={`/blog/${post.slug}`} className="block">
          <div className="relative aspect-[4/5] overflow-hidden md:aspect-[3/4]">
            <Image
              src={post.image}
              alt={post.title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
              <CategoryBadge
                category={post.category}
                variant="overlay"
                className="mb-3"
              />
              <h3 className="font-serif text-lg font-bold leading-snug text-white md:text-xl">
                {post.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-sm text-white/80">
                {post.excerpt}
              </p>
            </div>
          </div>
        </Link>
      </motion.article>
    );
  }

  if (variant === "horizontal") {
    return (
      <motion.article
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: index * 0.1 }}
        className={cn("group flex gap-4", className)}
      >
        <Link
          href={`/blog/${post.slug}`}
          className="relative h-20 w-28 shrink-0 overflow-hidden md:h-24 md:w-32"
        >
          <Image
            src={post.image}
            alt={post.title}
            fill
            sizes="128px"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </Link>
        <div className="min-w-0 flex-1">
          <CategoryBadge category={post.category} className="mb-2" />
          <Link href={`/blog/${post.slug}`}>
            <h3 className="font-serif text-sm font-bold leading-snug text-neutral-900 transition-colors group-hover:text-accent md:text-base">
              {post.title}
            </h3>
          </Link>
          <p className="mt-1 text-xs text-neutral-500">
            {formatDate(post.date)}
          </p>
        </div>
      </motion.article>
    );
  }

  if (variant === "compact") {
    return (
      <motion.article
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: index * 0.06 }}
        className={cn("group", className)}
      >
        <Link href={`/blog/${post.slug}`} className="block">
          <div className={cn("relative overflow-hidden", imageHeight)}>
            <Image
              src={post.image}
              alt={post.title}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>
          <div className="mt-3">
            <CategoryBadge category={post.category} className="mb-2" />
            <h3 className="font-serif text-sm font-bold leading-snug text-neutral-900 transition-colors group-hover:text-accent md:text-base">
              {post.title}
            </h3>
          </div>
        </Link>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className={cn("group", className)}
    >
      <Link href={`/blog/${post.slug}`} className="block">
        <div className={cn("relative overflow-hidden", imageHeight)}>
          <Image
            src={post.image}
            alt={post.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
        </div>
        <div className="mt-4">
          <CategoryBadge category={post.category} className="mb-2" />
          <h3 className="font-serif text-lg font-bold leading-snug text-neutral-900 transition-colors group-hover:text-accent md:text-xl">
            {post.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-neutral-600">
            {post.excerpt}
          </p>
          <div className="mt-3 flex items-center gap-2 text-xs text-neutral-500">
            <span>{post.author}</span>
            <span className="text-neutral-300">•</span>
            <span>{formatDate(post.date)}</span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
