"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  ArrowRightLeft,
  FileCode,
  Coins,
  Blocks,
  BarChart3,
  Trophy,
  Menu,
  X,
  Languages,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";

const navKeys = [
  { key: "address" as const, icon: User, href: "#address" },
  { key: "transactions" as const, icon: ArrowRightLeft, href: "#transactions" },
  { key: "contracts" as const, icon: FileCode, href: "#contracts" },
  { key: "tokens" as const, icon: Coins, href: "#tokens" },
  { key: "blocks" as const, icon: Blocks, href: "#blocks" },
  { key: "analytics" as const, icon: BarChart3, href: "#analytics" },
  { key: "hackathons" as const, icon: Trophy, href: "#hackathons" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { locale, toggleLocale, t } = useI18n();

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <a href="#" className="flex items-center gap-2">
          <img
            src="/assets/1.jpeg"
            alt="Logo"
            className="h-8 w-8 rounded-full border-2 border-primary object-cover"
          />
          <span className="text-lg font-bold tracking-tight">
            9oodam<span className="text-primary">scan</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navKeys.map((item) => (
            <a
              key={item.key}
              href={item.href}
              className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              <item.icon className="h-3.5 w-3.5" />
              {t.nav[item.key]}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleLocale}
            className="flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <Languages className="h-3.5 w-3.5" />
            {locale === "en" ? "KO" : "EN"}
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-md p-2 text-muted-foreground hover:bg-accent md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-border md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {navKeys.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                >
                  <item.icon className="h-4 w-4" />
                  {t.nav[item.key]}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
