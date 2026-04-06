"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Sparkles,
  Code,
  Briefcase,
  BookOpen,
  Trophy,
  Rocket,
  GraduationCap,
  X,
  Link as LinkIcon,
  GitFork,
  GitMerge,
} from "lucide-react"
import {
  lifeBlocks,
  timelineLayout,
  type LifeBlock,
  type TimelineRow,
} from "@/lib/data/life-blocks"
import { SectionHeader } from "./section-header"
import { useI18n } from "@/lib/i18n"

type BlockTranslation = {
  event: string
  subtitle?: string
  description: string
}

const iconMap: Record<
  LifeBlock["icon"],
  React.ComponentType<{ className?: string }>
> = {
  sparkles: Sparkles,
  code: Code,
  briefcase: Briefcase,
  book: BookOpen,
  trophy: Trophy,
  rocket: Rocket,
  graduation: GraduationCap,
}

const LANE_0 = 16
const LANE_1 = 48
const RAIL_W = 64

function fmtDate(iso: string) {
  return iso.replace(/-/g, ".")
}

function useBlockT(blockId: string) {
  const { t } = useI18n()
  return (t.lifeChain.blocks as Record<string, BlockTranslation>)[blockId]
}

/* ── Event Card ─────────────────────────────── */

function EventCard({
  block,
  isBranch = false,
  delay = 0,
  onSelect,
}: {
  block: LifeBlock
  isBranch?: boolean
  delay?: number
  onSelect: (b: LifeBlock) => void
}) {
  const Icon = iconMap[block.icon]
  const bt = useBlockT(block.height.replace("#", ""))
  const event = bt?.event ?? block.event
  const subtitle = bt?.subtitle ?? block.subtitle

  return (
    <motion.button
      onClick={() => onSelect(block)}
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, delay }}
      whileHover={{ x: 4 }}
      className="w-full text-left"
    >
      <div
        className={`rounded-xl border p-4 transition-all hover:shadow-md ${
          isBranch
            ? "border-chart-3/30 bg-chart-3/5 hover:border-chart-3/60"
            : "border-border bg-card hover:border-primary/50 hover:shadow-primary/5"
        }`}
      >
        <div className="mb-2 flex items-center gap-2.5">
          <div
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
              isBranch ? "bg-chart-3/15" : "bg-primary/10"
            }`}
          >
            <Icon
              className={`h-4 w-4 ${isBranch ? "text-chart-3" : "text-primary"}`}
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-semibold">{event}</div>
            {subtitle && (
              <div className="truncate text-[11px] text-muted-foreground">
                {subtitle}
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px] text-muted-foreground">
          <span className="es-hash">{block.height}</span>
          <span>·</span>
          <span>
            {fmtDate(block.startDate)}
            {block.endDate && ` — ${fmtDate(block.endDate)}`}
          </span>
        </div>
      </div>
    </motion.button>
  )
}

/* ── Detail Modal ───────────────────────────── */

function BlockDetail({
  block,
  onClose,
}: {
  block: LifeBlock
  onClose: () => void
}) {
  const Icon = iconMap[block.icon]
  const { t } = useI18n()
  const bt = useBlockT(block.height.replace("#", ""))

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-xl border border-border bg-card shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Icon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold">{bt?.event ?? block.event}</h3>
              <span className="font-mono text-xs text-muted-foreground">
                Block {block.height}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 p-5">
          {(bt?.subtitle ?? block.subtitle) && (
            <div>
              <div className="mb-1 text-xs font-medium tracking-wider text-muted-foreground uppercase">
                Details
              </div>
              <div className="text-sm">{bt?.subtitle ?? block.subtitle}</div>
            </div>
          )}
          <div>
            <div className="mb-1 text-xs font-medium tracking-wider text-muted-foreground uppercase">
              {t.lifeChain.timestamp}
            </div>
            <div className="text-sm">
              {fmtDate(block.startDate)}
              {block.endDate && ` — ${fmtDate(block.endDate)}`}
            </div>
          </div>
          <div>
            <div className="mb-1 text-xs font-medium tracking-wider text-muted-foreground uppercase">
              {t.lifeChain.description}
            </div>
            <p className="text-sm leading-relaxed text-foreground/80">
              {bt?.description ?? block.description}
            </p>
          </div>
          <div className="flex items-center gap-4 border-t border-border pt-4 text-xs text-muted-foreground">
            <span>
              {t.lifeChain.confirmations}:{" "}
              <span className="text-es-success">∞</span>
            </span>
            <span>
              {t.lifeChain.status}:{" "}
              <span className="text-es-success">{t.lifeChain.finalized}</span>
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ── Rail Primitives ────────────────────────── */

function Rail({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative shrink-0" style={{ width: RAIL_W }}>
      {children}
    </div>
  )
}

function VLine({
  lane,
  trimTop,
  trimBottom,
}: {
  lane: 0 | 1
  trimTop?: boolean
  trimBottom?: boolean
}) {
  const x = lane === 0 ? LANE_0 : LANE_1
  return (
    <div
      className={`absolute w-0.5 ${lane === 0 ? "bg-primary/30" : "bg-chart-3/40"}`}
      style={{
        left: x - 1,
        top: trimTop ? "50%" : 0,
        bottom: trimBottom ? "50%" : 0,
      }}
    />
  )
}

function Dot({
  lane,
  variant = "primary",
}: {
  lane: 0 | 1
  variant?: "primary" | "branch"
}) {
  const x = lane === 0 ? LANE_0 : LANE_1
  return (
    <div
      className={`absolute top-1/2 z-10 h-4 w-4 -translate-y-1/2 rounded-full border-2 bg-background ${
        variant === "primary" ? "border-primary" : "border-chart-3"
      }`}
      style={{ left: x - 8 }}
    />
  )
}

/* ── Row Renderers ──────────────────────────── */

function SingleRow({
  blockId,
  delay,
  onSelect,
  isFirst,
  isLast,
}: {
  blockId: string
  delay: number
  onSelect: (b: LifeBlock) => void
  isFirst?: boolean
  isLast?: boolean
}) {
  const block = lifeBlocks[blockId]
  return (
    <div className="flex min-h-[72px] items-stretch">
      <Rail>
        <VLine lane={0} trimTop={isFirst} trimBottom={isLast} />
        <Dot lane={0} />
      </Rail>
      <div className="flex flex-1 items-center py-2 pl-3">
        <EventCard block={block} delay={delay} onSelect={onSelect} />
      </div>
    </div>
  )
}

function ForkRow() {
  const { t } = useI18n()
  return (
    <div className="flex items-stretch" style={{ height: 48 }}>
      <Rail>
        <VLine lane={0} />
        <svg
          className="absolute inset-0"
          width={RAIL_W}
          height={48}
          viewBox={`0 0 ${RAIL_W} 48`}
          fill="none"
        >
          <path
            d={`M ${LANE_0} 4 C ${LANE_0} 28, ${LANE_1} 28, ${LANE_1} 48`}
            stroke="var(--chart-3)"
            strokeOpacity={0.5}
            strokeWidth={2}
          />
        </svg>
      </Rail>
      <div className="flex flex-1 items-center pl-3">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex items-center gap-1.5 rounded-full border border-chart-3/30 bg-chart-3/10 px-3 py-1"
        >
          <GitFork className="h-3 w-3 text-chart-3" />
          <span className="text-[10px] font-semibold tracking-wide text-chart-3">
            {t.lifeChain.fork}
          </span>
        </motion.div>
      </div>
    </div>
  )
}

function BranchEventRow({
  blockId,
  delay,
  onSelect,
}: {
  blockId: string
  delay: number
  onSelect: (b: LifeBlock) => void
}) {
  const block = lifeBlocks[blockId]
  return (
    <div className="flex min-h-[72px] items-stretch">
      <Rail>
        <VLine lane={0} />
        <VLine lane={1} />
        <Dot lane={1} variant="branch" />
      </Rail>
      <div className="flex flex-1 items-center py-2 pl-3">
        <EventCard block={block} isBranch delay={delay} onSelect={onSelect} />
      </div>
    </div>
  )
}

function MainEventRow({
  blockId,
  delay,
  onSelect,
}: {
  blockId: string
  delay: number
  onSelect: (b: LifeBlock) => void
}) {
  const block = lifeBlocks[blockId]
  return (
    <div className="flex min-h-[72px] items-stretch">
      <Rail>
        <VLine lane={0} />
        <VLine lane={1} />
        <Dot lane={0} />
      </Rail>
      <div className="flex flex-1 items-center py-2 pl-3">
        <EventCard block={block} delay={delay} onSelect={onSelect} />
      </div>
    </div>
  )
}

function MergeRow({ label }: { label: string }) {
  return (
    <div className="flex items-stretch" style={{ height: 48 }}>
      <Rail>
        <VLine lane={0} />
        <svg
          className="absolute inset-0"
          width={RAIL_W}
          height={48}
          viewBox={`0 0 ${RAIL_W} 48`}
          fill="none"
        >
          <path
            d={`M ${LANE_1} 0 C ${LANE_1} 20, ${LANE_0} 28, ${LANE_0} 44`}
            stroke="var(--chart-3)"
            strokeOpacity={0.5}
            strokeWidth={2}
          />
        </svg>
      </Rail>
      <div className="flex flex-1 items-center pl-3">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex items-center gap-1.5 rounded-full border border-es-success/30 bg-es-success/10 px-3 py-1"
        >
          <GitMerge className="h-3 w-3 text-es-success" />
          <span className="text-[10px] font-semibold tracking-wide text-es-success">
            {label}
          </span>
        </motion.div>
      </div>
    </div>
  )
}

/* ── Main Component ─────────────────────────── */

export function LifeBlockchain() {
  const [selectedBlock, setSelectedBlock] = useState<LifeBlock | null>(null)
  const { t } = useI18n()

  const renderRow = (row: TimelineRow, i: number) => {
    switch (row.type) {
      case "single":
        return (
          <SingleRow
            key={i}
            blockId={row.blockId}
            delay={i * 0.04}
            onSelect={setSelectedBlock}
            isFirst={i === 0}
            isLast={i === timelineLayout.length - 1}
          />
        )
      case "fork":
        return <ForkRow key={i} />
      case "branch-event":
        return (
          <BranchEventRow
            key={i}
            blockId={row.blockId}
            delay={i * 0.04}
            onSelect={setSelectedBlock}
          />
        )
      case "main-event":
        return (
          <MainEventRow
            key={i}
            blockId={row.blockId}
            delay={i * 0.04}
            onSelect={setSelectedBlock}
          />
        )
      case "merge":
        return <MergeRow key={i} label={row.label} />
    }
  }

  return (
    <section className="es-section border-b">
      <div className="mx-auto max-w-7xl px-4">
        {/* <SectionHeader
          icon={LinkIcon}
          title={t.lifeChain.title}
          subtitle={t.lifeChain.subtitle}
          id="life-chain"
        /> */}
        <div className="mx-auto max-w-2xl">{timelineLayout.map(renderRow)}</div>
        <AnimatePresence>
          {selectedBlock && (
            <BlockDetail
              block={selectedBlock}
              onClose={() => setSelectedBlock(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
