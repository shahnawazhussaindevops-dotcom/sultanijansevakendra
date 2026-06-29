"use client"

import { motion } from "motion/react"
import { Star } from "lucide-react"
import { testimonials } from "@/lib/utils"

export default function TestimonialMarquee() {
  const doubled = [...testimonials, ...testimonials]

  return (
    <section className="relative py-28 sm:py-36 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 mb-12">
        <div className="max-w-2xl">
          <p className="section-label">Testimonials</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold tracking-tight text-foreground">
            Trusted by the community
          </h2>
        </div>
      </div>

      <div className="relative">
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
          className="flex gap-6"
        >
          {doubled.map((t, i) => (
            <div
              key={`${t.name}-${i}`}
              className="card p-6 sm:p-7 min-w-[340px] sm:min-w-[380px] shrink-0"
            >
              <div className="flex items-center gap-0.5 mb-3">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} size={13} className="fill-primary text-primary" />
                ))}
              </div>
              <p className="text-sm text-muted leading-relaxed mb-5 line-clamp-3">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-xs font-semibold text-primary font-heading">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{t.name}</p>
                  <p className="text-xs text-muted">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
