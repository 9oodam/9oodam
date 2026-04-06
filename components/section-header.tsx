"use client";

import { type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface SectionHeaderProps {
  icon: LucideIcon;
  title: string;
  subtitle?: string;
  id?: string;
}

export function SectionHeader({ icon: Icon, title, subtitle, id }: SectionHeaderProps) {
  return (
    <motion.div
      id={id}
      className="mb-6 flex items-center gap-3 scroll-mt-20"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <div>
        <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
        {subtitle && (
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        )}
      </div>
    </motion.div>
  );
}
