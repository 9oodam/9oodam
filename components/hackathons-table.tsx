"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, X } from "lucide-react";
import { hackathons, type Hackathon } from "@/lib/data/hackathons";
import { SectionHeader } from "./section-header";
import { useI18n } from "@/lib/i18n";

const resultColors: Record<string, string> = {
  Winner: "bg-es-warning/15 text-es-warning",
  Finalist: "bg-es-success/15 text-es-success",
  Demo: "bg-primary/15 text-primary",
  Building: "bg-chart-3/20 text-chart-3",
  Submitted: "bg-chart-2/20 text-chart-2",
};

function HackathonDetail({ hackathon, onClose }: { hackathon: Hackathon; onClose: () => void }) {
  const { t } = useI18n();
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm" onClick={onClose}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }} transition={{ type: "spring", damping: 25, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-xl border border-border bg-card shadow-2xl">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-es-warning/10">
              <Trophy className="h-5 w-5 text-es-warning" />
            </div>
            <div>
              <h3 className="font-semibold">{hackathon.event}</h3>
              <span className="text-xs text-muted-foreground">{hackathon.date}</span>
            </div>
          </div>
          <button onClick={onClose} className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="space-y-4 p-5">
          <div className="flex items-center gap-2">
            <span className={`es-badge ${resultColors[hackathon.result] ?? "bg-muted text-muted-foreground"}`}>{hackathon.result}</span>
            <span className="es-badge border border-border">{hackathon.chain}</span>
          </div>
          <div>
            <div className="mb-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">{t.hackathonsSection.project}</div>
            <div className="text-sm font-medium">{hackathon.project}</div>
          </div>
          <div>
            <div className="mb-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">{t.hackathonsSection.descriptionLabel}</div>
            <p className="text-sm leading-relaxed text-foreground/80">{hackathon.description}</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function HackathonsTable() {
  const [selected, setSelected] = useState<Hackathon | null>(null);
  const { t } = useI18n();

  return (
    <section className="es-section">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader icon={Trophy} title={t.hackathonsSection.title} subtitle={t.hackathonsSection.subtitle} id="hackathons" />

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-xl border border-border">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/30 text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <th className="whitespace-nowrap px-4 py-3 font-medium">{t.hackathonsSection.eventCol}</th>
                  <th className="whitespace-nowrap px-4 py-3 font-medium">{t.hackathonsSection.project}</th>
                  <th className="whitespace-nowrap px-4 py-3 font-medium">{t.hackathonsSection.chain}</th>
                  <th className="whitespace-nowrap px-4 py-3 font-medium">{t.hackathonsSection.dateCol}</th>
                  <th className="whitespace-nowrap px-4 py-3 font-medium">{t.hackathonsSection.result}</th>
                </tr>
              </thead>
              <tbody>
                {hackathons.map((h, i) => (
                  <motion.tr key={h.event + h.project} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                    transition={{ delay: i * 0.03 }} onClick={() => setSelected(h)} className="es-table-row">
                    <td className="whitespace-nowrap px-4 py-3 font-medium">{h.event}</td>
                    <td className="whitespace-nowrap px-4 py-3 es-link">{h.project}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">{h.chain}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">{h.date}</td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <span className={`es-badge ${resultColors[h.result] ?? "bg-muted text-muted-foreground"}`}>{h.result}</span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-border bg-muted/20 px-4 py-2.5 text-xs text-muted-foreground">
            <span>{t.hackathonsSection.nHackathons(hackathons.length)}</span>
            <span>{t.hackathonsSection.alwaysBuilding}</span>
          </div>
        </motion.div>

        <AnimatePresence>
          {selected && <HackathonDetail hackathon={selected} onClose={() => setSelected(null)} />}
        </AnimatePresence>
      </div>
    </section>
  );
}
