"use client"

import { motion, AnimatePresence } from "framer-motion"
import {
  Copy,
  Check,
  ExternalLink,
  User,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { useState, useCallback } from "react"
import { profile } from "@/lib/data/profile"
import { SectionHeader } from "./section-header"
import { useI18n } from "@/lib/i18n"

type Companion = (typeof profile.companions)[number]

function CompanionModal({
  companion,
  onClose,
}: {
  companion: Companion
  onClose: () => void
}) {
  const [current, setCurrent] = useState(0)
  const images = companion.images

  const prev = useCallback(
    () => setCurrent((i) => (i === 0 ? images.length - 1 : i - 1)),
    [images.length]
  )
  const next = useCallback(
    () => setCurrent((i) => (i === images.length - 1 ? 0 : i + 1)),
    [images.length]
  )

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
        className="w-full max-w-md overflow-hidden rounded-xl border border-border bg-card shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">{companion.emoji}</span>
            <h3 className="font-semibold">{companion.name}</h3>
          </div>
          <button
            onClick={onClose}
            className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative aspect-square bg-muted">
          <AnimatePresence mode="wait">
            <motion.img
              key={current}
              src={images[current]}
              alt={`${companion.name} - ${current + 1}`}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.25 }}
              className="h-full w-full object-cover"
            />
          </AnimatePresence>

          {images.length > 1 && (
            <>
              <button
                onClick={prev}
                className="absolute top-1/2 left-2 -translate-y-1/2 rounded-full bg-background/70 p-2 text-foreground backdrop-blur-sm transition-colors hover:bg-background/90"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={next}
                className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full bg-background/70 p-2 text-foreground backdrop-blur-sm transition-colors hover:bg-background/90"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* <div className="flex items-center justify-center gap-2 border-b border-border px-5 py-3">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all ${
                i === current
                  ? "w-4 bg-primary"
                  : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
              }`}
            />
          ))}
        </div> */}

        <div className="space-y-3 overflow-y-auto px-5 py-4">
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
            <div>
              <span className="text-muted-foreground">Token ID</span>
              <div className="es-hash font-semibold">{companion.tokenId}</div>
            </div>
            <div>
              <span className="text-muted-foreground">Collection</span>
              <div className="font-medium">{companion.collection}</div>
            </div>
            <div>
              <span className="text-muted-foreground">Owner</span>
              <div className="es-hash">{companion.owner}</div>
            </div>
          </div>

          <div>
            <div className="mb-2 text-xs font-medium tracking-wider text-muted-foreground uppercase">
              Traits
            </div>
            <div className="grid grid-cols-2 gap-2">
              {companion.traits.map((attr) => (
                <div
                  key={attr.trait}
                  className="rounded-lg border border-border bg-primary/5 px-3 py-2 text-center"
                >
                  <div className="text-[10px] tracking-wider text-primary uppercase">
                    {attr.trait}
                  </div>
                  <div className="text-xs font-semibold">{attr.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function DeveloperOverview() {
  const [copied, setCopied] = useState(false)
  const [selectedCompanion, setSelectedCompanion] = useState<Companion | null>(
    null
  )
  const { t } = useI18n()

  const handleCopy = () => {
    navigator.clipboard.writeText(profile.address)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="es-section">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader
          icon={User}
          title={t.address.title}
          subtitle={t.address.subtitle}
          id="address"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="es-card"
        >
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <img
              src="/assets/1.jpeg"
              alt="Logo"
              className="h-12 w-12 rounded-full border-2 border-primary object-cover"
            />
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="es-hash text-base font-semibold">
                  {profile.address}
                </span>
                <button
                  onClick={handleCopy}
                  className="rounded p-1 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-es-success" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="es-badge bg-primary/10 text-primary">
                  {profile.type}
                </span>
                <span className="es-badge bg-es-success/10 text-es-success">
                  {profile.role}
                </span>
                <span>
                  {profile.experience} {t.address.exp}
                </span>
              </div>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <h4 className="mb-2 text-xs font-medium tracking-wider text-muted-foreground uppercase">
                {t.address.overview}
              </h4>
              <p className="text-sm leading-relaxed text-foreground/80">
                {t.profile.description}
              </p>
            </div>

            <div>
              <h4 className="mb-2 text-xs font-medium tracking-wider text-muted-foreground uppercase">
                {t.address.specialties}
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {t.profile.specialties.map((s) => (
                  <span
                    key={s}
                    className="es-badge border border-border bg-accent/50"
                  >
                    {s}
                  </span>
                ))}
              </div>
              <h4 className="mt-4 mb-2 text-xs font-medium tracking-wider text-muted-foreground uppercase">
                {t.address.chains}
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {profile.chains.map((c) => (
                  <span key={c} className="es-badge bg-primary/10 text-primary">
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-2 text-xs font-medium tracking-wider text-muted-foreground uppercase">
                {t.address.companions}
              </h4>
              <div className="flex gap-3">
                {profile.companions.map((c, i) => (
                  <motion.button
                    key={i}
                    onClick={() => setSelectedCompanion(c)}
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-2 rounded-lg border-2 border-primary bg-primary/20 px-3 py-2 text-left transition-colors hover:border-primary/50"
                  >
                    <span className="text-2xl">{c.emoji}</span>
                    <div>
                      <div className="font-medium">{c.name}</div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <ExternalLink className="h-2.5 w-2.5" />
                        {t.address.view}
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedCompanion && (
          <CompanionModal
            companion={selectedCompanion}
            onClose={() => setSelectedCompanion(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
