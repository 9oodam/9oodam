"use client";

import { motion } from "framer-motion";
import { BarChart3, FolderGit2, Globe, Trophy, FileCode } from "lucide-react";
import { analyticsStats, projectsPerChain, techStackUsage } from "@/lib/data/analytics";
import { SectionHeader } from "./section-header";
import { useI18n } from "@/lib/i18n";

function AnimatedNumber({ value }: { value: number }) {
  return (
    <motion.span initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-2xl font-bold">
      {value}
    </motion.span>
  );
}

export function AnalyticsSection() {
  const maxChainCount = Math.max(...projectsPerChain.map((c) => c.count));
  const maxTechUsage = Math.max(...techStackUsage.map((tech) => tech.usage));
  const { t } = useI18n();

  const statCards = [
    { label: t.analytics.totalProjects, value: analyticsStats.totalProjects, icon: FolderGit2 },
    { label: t.analytics.chainsExplored, value: analyticsStats.chainsExplored, icon: Globe },
    { label: t.analytics.hackathonsJoined, value: analyticsStats.hackathonsJoined, icon: Trophy },
    { label: t.analytics.contractsWritten, value: analyticsStats.contractsWritten, icon: FileCode },
  ];

  return (
    <section className="es-section">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader icon={BarChart3} title={t.analytics.title} subtitle={t.analytics.subtitle} id="analytics" />

        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {statCards.map((card, i) => (
            <motion.div key={card.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }} className="es-card group">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{card.label}</span>
                <card.icon className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
              </div>
              <AnimatedNumber value={card.value} />
            </motion.div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="es-card">
            <h3 className="mb-4 text-sm font-semibold">{t.analytics.projectsPerChain}</h3>
            <div className="space-y-3">
              {projectsPerChain.map((chain, i) => (
                <div key={chain.chain} className="flex items-center gap-3">
                  <span className="w-20 text-xs text-muted-foreground">{chain.chain}</span>
                  <div className="flex-1">
                    <div className="h-6 overflow-hidden rounded-md bg-muted">
                      <motion.div className="flex h-full items-center rounded-md px-2" style={{ backgroundColor: chain.color + "30" }}
                        initial={{ width: 0 }} whileInView={{ width: `${(chain.count / maxChainCount) * 100}%` }}
                        viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.1 }}>
                        <span className="text-xs font-medium" style={{ color: chain.color }}>{chain.count}</span>
                      </motion.div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }} className="es-card">
            <h3 className="mb-4 text-sm font-semibold">{t.analytics.techStackUsage}</h3>
            <div className="space-y-3">
              {techStackUsage.map((tech, i) => (
                <div key={tech.tech} className="flex items-center gap-3">
                  <span className="w-20 text-xs text-muted-foreground">{tech.tech}</span>
                  <div className="flex-1">
                    <div className="h-6 overflow-hidden rounded-md bg-muted">
                      <motion.div className="flex h-full items-center rounded-md bg-primary/20 px-2"
                        initial={{ width: 0 }} whileInView={{ width: `${(tech.usage / maxTechUsage) * 100}%` }}
                        viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.1 }}>
                        <span className="text-xs font-medium text-primary">{tech.usage}%</span>
                      </motion.div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
