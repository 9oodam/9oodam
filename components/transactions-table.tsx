"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRightLeft, ExternalLink, X, Github } from "lucide-react";
import { projects, type Project } from "@/lib/data/projects";
import { SectionHeader } from "./section-header";
import { useI18n } from "@/lib/i18n";

function StatusBadge({ status }: { status: Project["status"] }) {
  const cls = status === "Success" ? "es-badge-success" : status === "Pending" ? "es-badge-warning" : "es-badge-error";
  return <span className={`es-badge ${cls}`}>{status}</span>;
}

function MethodBadge({ method }: { method: string }) {
  const colors: Record<string, string> = {
    Deploy: "bg-primary/15 text-primary",
    Build: "bg-chart-3/20 text-chart-3",
    Hackathon: "bg-chart-2/20 text-chart-2",
    Research: "bg-chart-5/20 text-chart-5",
  };
  return <span className={`es-badge ${colors[method] ?? "bg-muted text-muted-foreground"}`}>{method}</span>;
}

function ProjectDetail({ project, onClose }: { project: Project; onClose: () => void }) {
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
          <div>
            <h3 className="font-semibold">{project.project}</h3>
            <span className="font-mono text-xs text-muted-foreground">{project.txHash}</span>
          </div>
          <button onClick={onClose} className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="space-y-4 p-5">
          <div className="flex items-center gap-2">
            <MethodBadge method={project.method} />
            <StatusBadge status={project.status} />
            <span className="es-badge border border-border">{project.chain}</span>
          </div>
          <div>
            <div className="mb-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">{t.transactions.descriptionLabel}</div>
            <p className="text-sm leading-relaxed text-foreground/80">{project.description}</p>
          </div>
          <div>
            <div className="mb-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">{t.transactions.role}</div>
            <div className="text-sm">{project.role}</div>
          </div>
          <div>
            <div className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">{t.transactions.techStack}</div>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span key={tech} className="es-badge border border-border bg-accent/50">{tech}</span>
              ))}
            </div>
          </div>
          <div className="flex gap-3 border-t border-border pt-4">
            {project.links.github && (
              <a href={project.links.github} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs transition-colors hover:bg-accent">
                <Github className="h-3.5 w-3.5" />GitHub
              </a>
            )}
            {project.links.demo && (
              <a href={project.links.demo} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs transition-colors hover:bg-accent">
                <ExternalLink className="h-3.5 w-3.5" />Demo
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function TransactionsTable() {
  const [selected, setSelected] = useState<Project | null>(null);
  const { t } = useI18n();

  return (
    <section className="es-section">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader icon={ArrowRightLeft} title={t.transactions.title} subtitle={t.transactions.subtitle} id="transactions" />

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-xl border border-border">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/30 text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <th className="whitespace-nowrap px-4 py-3 font-medium">{t.transactions.txnHash}</th>
                  <th className="whitespace-nowrap px-4 py-3 font-medium">{t.transactions.method}</th>
                  <th className="whitespace-nowrap px-4 py-3 font-medium">{t.transactions.project}</th>
                  <th className="whitespace-nowrap px-4 py-3 font-medium">{t.transactions.chain}</th>
                  <th className="whitespace-nowrap px-4 py-3 font-medium">{t.transactions.date}</th>
                  <th className="whitespace-nowrap px-4 py-3 font-medium">{t.transactions.statusLabel}</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((p, i) => (
                  <motion.tr key={p.txHash} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                    transition={{ delay: i * 0.03 }} onClick={() => setSelected(p)} className="es-table-row">
                    <td className="whitespace-nowrap px-4 py-3"><span className="es-hash">{p.txHash}</span></td>
                    <td className="whitespace-nowrap px-4 py-3"><MethodBadge method={p.method} /></td>
                    <td className="whitespace-nowrap px-4 py-3 font-medium es-link">{p.project}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">{p.chain}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">{p.timestamp}</td>
                    <td className="whitespace-nowrap px-4 py-3"><StatusBadge status={p.status} /></td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-border bg-muted/20 px-4 py-2.5 text-xs text-muted-foreground">
            <span>{t.transactions.showing(projects.length)}</span>
            <span>{t.transactions.latestTxn}: {projects[0].timestamp}</span>
          </div>
        </motion.div>

        <AnimatePresence>
          {selected && <ProjectDetail project={selected} onClose={() => setSelected(null)} />}
        </AnimatePresence>
      </div>
    </section>
  );
}
