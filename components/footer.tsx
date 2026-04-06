"use client";

import { Github, Twitter, Globe } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded bg-primary text-primary-foreground text-xs font-bold">
            D
          </div>
          <span className="text-sm font-medium">
            9oodam<span className="text-primary">scan</span>
          </span>
          <span className="text-xs text-muted-foreground">© 2026</span>
        </div>

        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-es-success animate-pulse" />
            {t.footer.allSystems}
          </span>
          <span>|</span>
          <span>{t.footer.blockHeight}</span>
        </div>

        <div className="flex items-center gap-3">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer"
            className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
            <Github className="h-4 w-4" />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
            className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
            <Twitter className="h-4 w-4" />
          </a>
          <a href="#" className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
            <Globe className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
