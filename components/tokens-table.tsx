"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Coins } from "lucide-react";
import { skills, type Skill } from "@/lib/data/skills";
import { SectionHeader } from "./section-header";
import { useI18n } from "@/lib/i18n";

const levelColors: Record<Skill["level"], string> = {
  Beginner: "text-chart-3", Intermediate: "text-chart-2", Advanced: "text-es-success", Expert: "text-primary",
};
const barColors: Record<Skill["level"], string> = {
  Beginner: "bg-chart-3", Intermediate: "bg-chart-2", Advanced: "bg-es-success", Expert: "bg-primary",
};

const categoryKeys = ["all", "chain", "language", "framework", "tool"] as const;

export function TokensTable() {
  const [filter, setFilter] = useState<(typeof categoryKeys)[number]>("all");
  const { t } = useI18n();

  const filtered = filter === "all" ? skills : skills.filter((s) => s.category === filter);

  return (
    <section className="es-section">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader icon={Coins} title={t.tokens.title} subtitle={t.tokens.subtitle} id="tokens" />

        <div className="mb-4 flex flex-wrap gap-2">
          {categoryKeys.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`es-badge transition-colors ${
                filter === cat
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {t.tokens.categories[cat]}
            </button>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-xl border border-border">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/30 text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <th className="whitespace-nowrap px-4 py-3 font-medium">#</th>
                  <th className="whitespace-nowrap px-4 py-3 font-medium">{t.tokens.token}</th>
                  <th className="whitespace-nowrap px-4 py-3 font-medium">{t.tokens.symbol}</th>
                  <th className="whitespace-nowrap px-4 py-3 font-medium">{t.tokens.level}</th>
                  <th className="whitespace-nowrap px-4 py-3 font-medium min-w-[200px]">{t.tokens.proficiency}</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((s, i) => (
                  <motion.tr key={s.token} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                    transition={{ delay: i * 0.03 }} className="es-table-row">
                    <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">{i + 1}</td>
                    <td className="whitespace-nowrap px-4 py-3 font-medium">{s.token}</td>
                    <td className="whitespace-nowrap px-4 py-3"><span className="es-hash">{s.symbol}</span></td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <span className={`text-xs font-medium ${levelColors[s.level]}`}>{s.level}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                          <motion.div className={`h-full rounded-full ${barColors[s.level]}`}
                            initial={{ width: 0 }} whileInView={{ width: `${s.percentage}%` }}
                            viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.05 }} />
                        </div>
                        <span className="w-8 text-right text-xs text-muted-foreground">{s.percentage}%</span>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-border bg-muted/20 px-4 py-2.5 text-xs text-muted-foreground">
            <span>{t.tokens.nTokens(filtered.length)}</span>
            <span>{t.tokens.totalSupply(skills.length)}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
