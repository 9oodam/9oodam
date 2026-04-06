"use client";

import { motion } from "framer-motion";
import { Blocks } from "lucide-react";
import { timeline } from "@/lib/data/timeline";
import { SectionHeader } from "./section-header";
import { useI18n } from "@/lib/i18n";

const categoryColors: Record<string, string> = {
  development: "bg-primary/15 text-primary",
  hackathon: "bg-chart-3/20 text-chart-3",
  research: "bg-chart-5/20 text-chart-5",
  career: "bg-chart-2/20 text-chart-2",
};

export function BlocksTable() {
  const { t } = useI18n();

  return (
    <section className="es-section">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader icon={Blocks} title={t.blocksSection.title} subtitle={t.blocksSection.subtitle} id="blocks" />

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-xl border border-border">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/30 text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <th className="whitespace-nowrap px-4 py-3 font-medium">{t.blocksSection.blockHeight}</th>
                  <th className="whitespace-nowrap px-4 py-3 font-medium">{t.blocksSection.event}</th>
                  <th className="whitespace-nowrap px-4 py-3 font-medium">{t.blocksSection.category}</th>
                </tr>
              </thead>
              <tbody>
                {timeline.map((item, i) => (
                  <motion.tr key={item.blockHeight + item.event} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                    transition={{ delay: i * 0.03 }} className="border-b border-es-border transition-colors hover:bg-es-surface/50">
                    <td className="whitespace-nowrap px-4 py-3"><span className="es-hash">{item.blockHeight}</span></td>
                    <td className="px-4 py-3 font-medium">{item.event}</td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <span className={`es-badge capitalize ${categoryColors[item.category] ?? "bg-muted text-muted-foreground"}`}>{item.category}</span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-border bg-muted/20 px-4 py-2.5 text-xs text-muted-foreground">
            <span>{t.blocksSection.produced(timeline.length)}</span>
            <span>{t.blocksSection.chainActive}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
