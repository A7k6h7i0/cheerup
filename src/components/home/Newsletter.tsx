"use client";

import { motion } from "framer-motion";

export function Newsletter() {
  return (
    <section className="relative overflow-hidden bg-neutral-900 py-16 md:py-20">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-accent blur-3xl" />
        <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-accent blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-2xl px-4 text-center md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-serif text-3xl font-bold text-white md:text-4xl">
            Stay in the Loop
          </h2>
          <p className="mt-3 text-sm text-neutral-400 md:text-base">
            Subscribe to our newsletter and get the best stories delivered
            straight to your inbox every week.
          </p>

          <form
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 border border-neutral-700 bg-neutral-800 px-4 py-3.5 text-sm text-white outline-none transition-colors focus:border-accent sm:max-w-sm"
            />
            <button
              type="submit"
              className="bg-accent px-8 py-3.5 text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-accent-dark"
            >
              Subscribe
            </button>
          </form>
          <p className="mt-4 text-xs text-neutral-500">
            No spam. Unsubscribe anytime.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
