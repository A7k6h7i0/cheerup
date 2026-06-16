"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SocialIcons } from "@/components/ui/SocialIcons";

export function TopBar() {
  const [date, setDate] = useState("");

  useEffect(() => {
    setDate(
      new Date().toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      }),
    );
  }, []);

  return (
    <div className="hidden border-b border-neutral-200 bg-neutral-50 lg:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 md:px-6">
        <p className="text-xs text-neutral-500">{date}</p>
        <div className="flex items-center gap-6">
          <Link
            href="/subscribe"
            className="text-xs font-medium uppercase tracking-wider text-neutral-600 transition-colors hover:text-accent"
          >
            Subscribe
          </Link>
          <SocialIcons size="sm" />
        </div>
      </div>
    </div>
  );
}
