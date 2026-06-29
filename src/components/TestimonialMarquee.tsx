"use client"

import { testimonials } from "@/lib/utils"
import { Star } from "lucide-react"

export default function TestimonialMarquee() {
  const doubled = [...testimonials, ...testimonials]

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 mb-12 text-center">
        <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-accent/10 text-accent border border-accent/20 mb-4 font-mono uppercase tracking-wider">
          Testimonials
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold">
          What Our <span className="text-gradient">Clients Say</span>
        </h2>
      </div>

      <div className="relative">
        <div className="flex gap-6 animate-marquee w-max">
          {doubled.map((t, i) => (
            <div
              key={i}
              className="glass rounded-2xl p-6 w-[320px] sm:w-[380px] shrink-0 hover:neon-border transition-all duration-300"
            >
              <div className="flex gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-secondary text-secondary" />
                ))}
              </div>
              <p className="text-sm text-muted font-body leading-relaxed mb-4 line-clamp-3">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-light to-accent flex items-center justify-center text-white text-sm font-semibold">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-heading font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
