import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  categorySections,
  gridPosts,
  heroSlides,
  popularPosts,
} from "@/data/content";
import { CategoryBadge } from "@/components/ui/CategoryBadge";
import { formatDate } from "@/lib/utils";

const allPosts = [
  ...heroSlides,
  ...popularPosts,
  ...gridPosts,
  ...categorySections.flatMap((s) => s.posts),
];

export function generateStaticParams() {
  return allPosts.map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = allPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const related = allPosts
    .filter((p) => p.slug !== slug && p.category === post.category)
    .slice(0, 3);

  return (
    <article>
      <div className="relative aspect-[16/9] md:aspect-[21/9]">
        <Image
          src={post.image}
          alt={post.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 mx-auto w-full max-w-3xl px-4 pb-10 md:px-6 md:pb-14">
          <CategoryBadge category={post.category} variant="overlay" />
          <h1 className="mt-4 font-serif text-3xl font-bold leading-tight text-white md:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-sm text-white/80">
            {post.author} · {formatDate(post.date)}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
        <p className="text-lg leading-relaxed text-neutral-700">{post.excerpt}</p>
        <div className="prose prose-neutral mt-8 max-w-none space-y-4 text-neutral-600">
          <p>
            More off this less hello salamander lied porpoise much over tightly
            circa horse taped so innocuously outside crud mightily rigorous
            negative one inside gorilla and drew humbly shot tortoise inside
            opaquely. Crud much unstinting violently pessimistically far camel
            inanimately.
          </p>
          <p>
            Coquettish darn pernicious foresaw therefore much amongst lingeringly
            shed much due antagonistically alongside so then more and about
            turgid wrote so stunningly this that much slew. Wildebeest that
            irksomely hippopotamus along ubiquitously scallop oh up much and some
            while convulsive far laconically much goodness during sent the via
            fanciful manta cow examined behind where heedless dear far before
            very much more mischievously.
          </p>
          <p>
            More off this less hello salamander lied porpoise much over tightly
            circa horse taped so innocuously outside crud mightily rigorous
            negative one inside gorilla and drew humbly shot tortoise inside
            opaquely.
          </p>
        </div>

        {related.length > 0 && (
          <div className="mt-14 border-t border-neutral-200 pt-10">
            <h2 className="font-serif text-xl font-bold text-neutral-900">
              Related Posts
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              {related.map((r) => (
                <Link key={r.id} href={`/blog/${r.slug}`} className="group">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={r.image}
                      alt={r.title}
                      fill
                      sizes="33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <h3 className="mt-3 font-serif text-sm font-bold leading-snug text-neutral-900 group-hover:text-accent">
                    {r.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        )}

        <Link
          href="/"
          className="mt-10 inline-block text-sm font-semibold uppercase tracking-wider text-accent hover:underline"
        >
          ← Back to Home
        </Link>
      </div>
    </article>
  );
}
