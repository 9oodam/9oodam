"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ArrowRight } from "lucide-react";
import { projects } from "@/lib/data/projects";
import { skills } from "@/lib/data/skills";
import { hackathons } from "@/lib/data/hackathons";
import { lifeBlocks } from "@/lib/data/life-blocks";
import { useI18n } from "@/lib/i18n";

const searchTags = ["project", "ethereum", "sui", "bridge", "hackathon", "nft"];

interface SearchResult {
  type: "project" | "skill" | "hackathon" | "event";
  title: string;
  subtitle: string;
  href: string;
}

export function HeroSearch() {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { t } = useI18n();

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setFocused(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const results = useMemo<SearchResult[]>(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    const matched: SearchResult[] = [];

    for (const p of projects) {
      if (
        p.project.toLowerCase().includes(q) ||
        p.chain.toLowerCase().includes(q) ||
        p.method.toLowerCase().includes(q) ||
        p.techStack.some((tech) => tech.toLowerCase().includes(q))
      ) {
        matched.push({
          type: "project",
          title: p.project,
          subtitle: `${p.method} · ${p.chain}`,
          href: "#transactions",
        });
      }
    }

    for (const s of skills) {
      if (s.token.toLowerCase().includes(q) || s.symbol.toLowerCase().includes(q)) {
        matched.push({
          type: "skill",
          title: s.token,
          subtitle: `${s.symbol} · ${s.level}`,
          href: "#tokens",
        });
      }
    }

    for (const h of hackathons) {
      if (
        h.event.toLowerCase().includes(q) ||
        h.project.toLowerCase().includes(q) ||
        h.chain.toLowerCase().includes(q)
      ) {
        matched.push({
          type: "hackathon",
          title: h.project,
          subtitle: `${h.event} · ${h.result}`,
          href: "#hackathons",
        });
      }
    }

    for (const b of Object.values(lifeBlocks)) {
      if (b.event.toLowerCase().includes(q) || b.description.toLowerCase().includes(q)) {
        matched.push({
          type: "event",
          title: b.event,
          subtitle: `Block ${b.height}`,
          href: "#life-chain",
        });
      }
    }

    return matched.slice(0, 8);
  }, [query]);

  const showResults = focused && query.trim().length > 0;

  return (
    <section className="relative z-10 border-b border-border bg-[#1a2e23] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--primary)_0%,transparent_60%)] opacity-20" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {t.hero.headline}{" "}
            <span className="bg-gradient-to-r from-primary via-chart-3 to-chart-5 bg-clip-text text-transparent">
              9oodam
            </span>
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm text-white/60 sm:text-base">
            {t.hero.subtitle}
          </p>
        </motion.div>

        <motion.div
          ref={containerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative mx-auto mt-8 max-w-2xl"
        >
          <div
            className={`flex items-center gap-3 rounded-xl border bg-card px-4 py-3 transition-all ${
              focused ? "border-primary shadow-lg shadow-primary/10" : "border-border"
            }`}
          >
            <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              placeholder={t.hero.placeholder}
              className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground/60"
            />
            {query && (
              <button
                onClick={() => { setQuery(""); inputRef.current?.focus(); }}
                className="shrink-0 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <AnimatePresence>
            {showResults && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15 }}
                className="absolute top-full right-0 left-0 z-100 mt-2 overflow-hidden rounded-xl border border-border bg-card shadow-xl"
              >
                {results.length > 0 ? (
                  <div className="max-h-80 overflow-y-auto py-2">
                    {results.map((r, i) => (
                      <a
                        key={`${r.type}-${i}`}
                        href={r.href}
                        onClick={() => { setFocused(false); setQuery(""); }}
                        className="flex items-center justify-between px-4 py-2.5 transition-colors hover:bg-accent"
                      >
                        <div className="flex items-center gap-3">
                          <span className="es-badge bg-primary/10 text-primary capitalize">
                            {r.type}
                          </span>
                          <div>
                            <div className="text-sm font-medium text-primary">{r.title}</div>
                            <div className="text-xs text-muted-foreground">{r.subtitle}</div>
                          </div>
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
                      </a>
                    ))}
                  </div>
                ) : (
                  <div className="px-4 py-6 text-center text-sm text-muted-foreground">
                    {t.hero.noResults(query)}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs text-white/40">{t.hero.try}</span>
            {searchTags.map((tag) => (
              <button
                key={tag}
                onClick={() => { setQuery(tag); setFocused(true); inputRef.current?.focus(); }}
                className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-white/60 transition-colors hover:border-white/30 hover:text-white"
              >
                {tag}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
