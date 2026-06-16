import Link from "next/link";
import { footerCategories, siteConfig } from "@/data/content";
import { SocialIcons } from "@/components/ui/SocialIcons";

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-900 text-neutral-300">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              href="/"
              className="font-serif text-2xl font-bold text-white"
            >
              {siteConfig.name}
              <span className="text-accent">.</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-neutral-400">
              {siteConfig.description}
            </p>
            <SocialIcons className="mt-6 [&_a]:text-neutral-400 [&_a:hover]:text-accent" />
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-white">
              Categories
            </h4>
            <ul className="space-y-2">
              {footerCategories.map((cat) => (
                <li key={cat}>
                  <Link
                    href={`/category/${cat.toLowerCase()}`}
                    className="text-sm transition-colors hover:text-accent"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-white">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="transition-colors hover:text-accent">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-accent">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/shop" className="transition-colors hover:text-accent">
                  Shop
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="transition-colors hover:text-accent">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-white">
              Newsletter
            </h4>
            <p className="mb-4 text-sm text-neutral-400">
              Get the latest stories delivered to your inbox.
            </p>
            <form className="flex flex-col gap-2 sm:flex-row">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 border border-neutral-700 bg-neutral-800 px-3 py-2.5 text-sm text-white outline-none focus:border-accent"
              />
              <button
                type="submit"
                className="bg-accent px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-accent-dark"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-neutral-800 pt-8 text-xs text-neutral-500 md:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p>Designed with React, Next.js & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
