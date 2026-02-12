"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/";
    return pathname.startsWith(path);
  };

  return (
    <nav className="border-b border-border bg-paper/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="group flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-warmth/20 border border-warmth/40 flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-warmth" />
          </div>
          <span className="text-lg font-serif tracking-tight text-ink">
            Source Market
          </span>
        </Link>

        <div className="flex items-center gap-1">
          {[
            { href: "/browse", label: "Browse" },
            { href: "/upload", label: "Upload" },
            { href: "/api-docs", label: "API" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-3.5 py-1.5 rounded-full text-sm transition-all ${
                isActive(link.href)
                  ? "bg-ink text-cream font-medium"
                  : "text-ink-light hover:bg-cream-dark hover:text-ink"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
