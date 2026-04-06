"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileCode, X, Github } from "lucide-react";
import { contracts, type Contract } from "@/lib/data/contracts";
import { SectionHeader } from "./section-header";
import { useI18n } from "@/lib/i18n";

const langColors: Record<string, string> = {
  Solidity: "bg-primary/15 text-primary",
  Move: "bg-chart-2/20 text-chart-2",
  Rust: "bg-chart-3/20 text-chart-3",
};

function ContractDetail({ contract, onClose }: { contract: Contract; onClose: () => void }) {
  const { t } = useI18n();
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm" onClick={onClose}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }} transition={{ type: "spring", damping: 25, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl overflow-hidden rounded-xl border border-border bg-card shadow-2xl">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <h3 className="font-semibold">{contract.name}</h3>
            <div className="mt-1 flex items-center gap-2">
              <span className={`es-badge ${langColors[contract.language] ?? "bg-muted text-muted-foreground"}`}>{contract.language}</span>
              <span className="text-xs text-muted-foreground">{contract.chain}</span>
            </div>
          </div>
          <button onClick={onClose} className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="space-y-4 p-5">
          <p className="text-sm leading-relaxed text-foreground/80">{contract.description}</p>
          <div>
            <div className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">{t.contracts.codePreview}</div>
            <div className="overflow-x-auto rounded-lg border border-border bg-background p-4">
              <pre className="text-xs leading-relaxed text-foreground/80"><code>{contract.codePreview}</code></pre>
            </div>
          </div>
          {contract.github && (
            <a href={contract.github} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs transition-colors hover:bg-accent">
              <Github className="h-3.5 w-3.5" />{t.contracts.viewOnGithub}
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function ContractsTable() {
  const [selected, setSelected] = useState<Contract | null>(null);
  const { t } = useI18n();

  return (
    <section className="es-section">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader icon={FileCode} title={t.contracts.title} subtitle={t.contracts.subtitle} id="contracts" />

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-xl border border-border">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/30 text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <th className="whitespace-nowrap px-4 py-3 font-medium">{t.contracts.contractName}</th>
                  <th className="whitespace-nowrap px-4 py-3 font-medium">{t.contracts.language}</th>
                  <th className="whitespace-nowrap px-4 py-3 font-medium">{t.contracts.chain}</th>
                  <th className="whitespace-nowrap px-4 py-3 font-medium">{t.contracts.descriptionCol}</th>
                </tr>
              </thead>
              <tbody>
                {contracts.map((c, i) => (
                  <motion.tr key={c.name} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                    transition={{ delay: i * 0.03 }} onClick={() => setSelected(c)} className="es-table-row">
                    <td className="whitespace-nowrap px-4 py-3 font-medium es-link">{c.name}</td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <span className={`es-badge ${langColors[c.language] ?? "bg-muted text-muted-foreground"}`}>{c.language}</span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">{c.chain}</td>
                    <td className="max-w-xs truncate px-4 py-3 text-muted-foreground">{c.description}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-border bg-muted/20 px-4 py-2.5 text-xs text-muted-foreground">
            <span>{t.contracts.verified(contracts.length)}</span>
            <span className="es-badge-success es-badge">{t.contracts.allVerified}</span>
          </div>
        </motion.div>

        <AnimatePresence>
          {selected && <ContractDetail contract={selected} onClose={() => setSelected(null)} />}
        </AnimatePresence>
      </div>
    </section>
  );
}
