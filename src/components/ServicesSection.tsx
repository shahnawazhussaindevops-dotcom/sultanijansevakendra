"use client"

import Link from "next/link"
import { motion } from "motion/react"
import {
  CreditCard, Fingerprint, Vote, BookOpen, ScrollText, ShoppingBasket,
  Calendar, Shield, FileWarning, Building2, FileText, ArrowLeftRight,
  type LucideIcon
} from "lucide-react"
import { cyberServices, type ServiceItem } from "@/lib/utils"

const iconMap: Record<string, LucideIcon> = {
  CreditCard, Fingerprint, Vote, BookOpen, ScrollText, ShoppingBasket,
  Calendar, Shield, FileWarning, Building2, FileText, ArrowLeftRight,
}

export default function ServicesSection() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-secondary/10 text-secondary border border-secondary/20 mb-4 font-mono uppercase tracking-wider">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold">
            Everything You <span className="text-gradient">Need</span>
          </h2>
          <p className="mt-4 text-muted font-body max-w-2xl mx-auto">
            Complete documentation solutions for all your government, financial, and career needs under one roof.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {cyberServices.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="glass rounded-2xl p-8 sm:p-10 inline-block max-w-2xl mx-auto">
            <h3 className="text-xl sm:text-2xl font-heading font-bold mb-4">
              Support for <span className="text-gradient">Cyber Cafe Owners</span>
            </h3>
            <p className="text-muted font-body mb-6">
              We provide complete support for small cyber cafe owners including CSC VLE registration, 
              document digitization training, software setup, and operational guidance.
            </p>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary-light to-accent text-white font-medium hover:shadow-lg hover:shadow-primary/30 transition-all"
            >
              Partner With Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

function ServiceCard({ service, index }: { service: ServiceItem; index: number }) {
  const Icon = iconMap[service.icon] || FileText

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group glass rounded-2xl p-6 sm:p-8 hover:neon-border transition-all duration-500 cursor-pointer relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary-light/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative z-10">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-light/20 to-accent/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
          <Icon className="w-6 h-6 text-primary-light" />
        </div>

        <span className="inline-block px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider rounded-full bg-surface-light text-muted mb-3">
          {service.category}
        </span>

        <h3 className="text-lg sm:text-xl font-heading font-semibold text-foreground mb-2">
          {service.title}
        </h3>

        <p className="text-sm text-muted font-body leading-relaxed mb-4 line-clamp-2">
          {service.description}
        </p>

        <div className="space-y-1.5 mb-4">
          {service.details.slice(0, 4).map((detail, i) => (
            <div key={i} className="flex items-start gap-2 text-xs text-muted">
              <span className="w-1 h-1 rounded-full bg-primary-light mt-1.5 shrink-0" />
              <span>{detail}</span>
            </div>
          ))}
          {service.details.length > 4 && (
            <p className="text-xs text-primary-light font-medium ml-3">
              +{service.details.length - 4} more
            </p>
          )}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-border">
          <span className="text-xs font-mono text-muted">
            {service.price}
          </span>
          <span className="text-xs font-mono text-accent">
            {service.timeline}
          </span>
        </div>
      </div>
    </motion.div>
  )
}
