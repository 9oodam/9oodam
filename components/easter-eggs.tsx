"use client";

import { motion } from "framer-motion";
import { Coffee, Brain, Moon, Flame, Wifi } from "lucide-react";
import { gasPrice, networkStatus } from "@/lib/data/analytics";
import { useI18n } from "@/lib/i18n";

export function EasterEggs() {
  const coffeeEmoji = "☕".repeat(gasPrice.coffee);
  const { t } = useI18n();

  return (
    <section className="es-section">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="es-card">
            <div className="mb-3 flex items-center gap-2">
              <Coffee className="h-4 w-4 text-chart-3" />
              <h3 className="text-sm font-semibold">{t.easter.gasPrice}</h3>
              <span className="es-badge bg-chart-3/15 text-chart-3">{gasPrice.level}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">{coffeeEmoji}</span>
              <div className="text-xs text-muted-foreground">{t.easter.coffeeLevel}</div>
            </div>
            <div className="mt-3 flex gap-4">
              {(["Low", "Medium", "High"] as const).map((level) => (
                <div key={level} className={`flex items-center gap-1 text-xs ${gasPrice.level === level ? "font-medium text-chart-3" : "text-muted-foreground/60"}`}>
                  <span className={`h-1.5 w-1.5 rounded-full ${gasPrice.level === level ? "bg-chart-3" : "bg-muted-foreground/30"}`} />
                  {"☕".repeat(level === "Low" ? 1 : level === "Medium" ? 2 : 3)} {level}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }} className="es-card">
            <div className="mb-3 flex items-center gap-2">
              <Wifi className="h-4 w-4 text-es-success" />
              <h3 className="text-sm font-semibold">{t.easter.networkStatus}</h3>
              <span className="es-badge-success es-badge">{t.easter.online}</span>
            </div>
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs">
                  <Brain className="h-3.5 w-3.5 text-chart-1" />
                  <span className="text-muted-foreground">{t.easter.brain}</span>
                </div>
                <span className="es-badge bg-chart-1/15 text-chart-1">{networkStatus.brain}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs">
                  <Moon className="h-3.5 w-3.5 text-chart-2" />
                  <span className="text-muted-foreground">{t.easter.sleep}</span>
                </div>
                <span className="es-badge bg-es-error/15 text-es-error">{networkStatus.sleep}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs">
                  <Flame className="h-3.5 w-3.5 text-chart-3" />
                  <span className="text-muted-foreground">{t.easter.motivation}</span>
                </div>
                <span className="es-badge-success es-badge">{networkStatus.motivation}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
