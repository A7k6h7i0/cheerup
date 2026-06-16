"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { navItems, siteConfig } from "@/data/content";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { cn } from "@/lib/utils";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 border-b border-neutral-200 bg-white transition-shadow duration-300",
          scrolled && "shadow-sm",
        )}
      >
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="flex h-16 items-center justify-between md:h-20">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-md p-2 text-neutral-700 transition-colors hover:bg-neutral-100 lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>

            <Link
              href="/"
              className="font-serif text-2xl font-bold tracking-tight text-neutral-900 md:text-3xl"
            >
              {siteConfig.name}
              <span className="text-accent">.</span>
            </Link>

            <nav className="hidden items-center gap-8 lg:flex">
              {navItems.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() =>
                    item.children && setActiveDropdown(item.label)
                  }
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className="flex items-center gap-1 text-sm font-medium uppercase tracking-wider text-neutral-700 transition-colors hover:text-accent"
                  >
                    {item.label}
                    {item.children && (
                      <ChevronDown size={14} className="opacity-60" />
                    )}
                  </Link>
                  <AnimatePresence>
                    {item.children && activeDropdown === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-0 top-full z-50 min-w-[180px] pt-3"
                      >
                        <div className="rounded-md border border-neutral-200 bg-white py-2 shadow-lg">
                          {item.children.map((child) => (
                            <Link
                              key={child.label}
                              href={child.href}
                              className="block px-4 py-2 text-sm text-neutral-600 transition-colors hover:bg-neutral-50 hover:text-accent"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen(!searchOpen)}
                className="rounded-md p-2 text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-accent"
                aria-label="Search"
              >
                <Search size={20} />
              </button>
              <div className="hidden md:block">
                <SocialIcons size="sm" />
              </div>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-neutral-200 bg-neutral-50"
            >
              <div className="mx-auto max-w-7xl px-4 py-4 md:px-6">
                <input
                  type="search"
                  placeholder="Search articles..."
                  className="w-full border border-neutral-300 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-accent"
                  autoFocus
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-black/50 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              className="fixed inset-y-0 left-0 z-[70] w-[min(320px,85vw)] overflow-y-auto bg-white shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-neutral-200 p-4">
                <span className="font-serif text-xl font-bold">
                  {siteConfig.name}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md p-2 hover:bg-neutral-100"
                  aria-label="Close menu"
                >
                  <X size={22} />
                </button>
              </div>
              <nav className="p-4">
                {navItems.map((item) => (
                  <div key={item.label} className="border-b border-neutral-100">
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-3 text-sm font-medium uppercase tracking-wider text-neutral-800"
                    >
                      {item.label}
                    </Link>
                    {item.children && (
                      <div className="pb-3 pl-4">
                        {item.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className="block py-2 text-sm text-neutral-500"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </nav>
              <div className="border-t border-neutral-200 p-4">
                <SocialIcons />
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
