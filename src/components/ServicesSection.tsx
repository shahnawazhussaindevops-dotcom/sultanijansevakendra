"use client"

import { motion } from "motion/react"
import {
  CreditCard, Fingerprint, Vote, BookOpen, ScrollText, ShoppingBasket,
  Calendar, Shield, FileWarning, Building2, FileText, ArrowLeftRight,
  Landmark, Wallet, Smartphone, Tv, Zap, Droplets, Flame, Phone, Car,
  Heart, MapPin, UserCheck, FilePlus, RefreshCw, UserPlus, Settings,
  Percent, ClipboardCheck, Bus, Hotel, Plane, Train,
  type LucideIcon
} from "lucide-react"
import { cyberServices, type ServiceItem } from "@/lib/utils"
import Link from "next/link"

const iconMap: Record<string, LucideIcon> = {
  CreditCard, Fingerprint, Vote, BookOpen, ScrollText, ShoppingBasket,
  Calendar, Shield, FileWarning, Building2, FileText, ArrowLeftRight,
  Landmark, Wallet, Smartphone, Tv, Zap, Droplets, Flame, Phone, Car,
  Heart, MapPin, UserCheck, FilePlus, RefreshCw, UserPlus, Settings,
  Percent, ClipboardCheck, Bus, Hotel, Plane, Train,
}

export default function ServicesSection() {
  return (
    <section id="services" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="max-w-2xl mb-16">
          <p className="section-label">Services</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold tracking-tight text-foreground">
            Everything you need, under one roof
          </h2>
          <p className="mt-4 text-muted leading-relaxed max-w-[65ch]">
            Complete documentation solutions for government, financial, and career needs.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {cyberServices.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>

        <div className="mt-20 text-center">
          <div className="card p-10 sm:p-12 max-w-2xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-heading font-bold text-foreground mb-3">
              Support for cyber cafe owners
            </h3>
            <p className="text-muted leading-relaxed mb-6 max-w-lg mx-auto">
              We provide complete support for small cyber cafe owners including CSC VLE registration,
              document digitization training, and operational guidance.
            </p>
            <Link href="/#contact" className="btn-primary">
              Partner with us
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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
      className="card p-6 sm:p-7 group cursor-pointer"
    >
      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
        <Icon className="w-5 h-5 text-primary" />
      </div>

      <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
        {service.title}
      </h3>

      <p className="text-sm text-muted leading-relaxed mb-4 line-clamp-2">
        {service.description}
      </p>

      <div className="space-y-1.5 mb-4">
        {service.details.slice(0, 3).map((detail, i) => (
          <div key={i} className="flex items-start gap-2 text-xs text-muted">
            <span className="w-1 h-1 rounded-full bg-primary mt-1.5 shrink-0" />
            <span>{detail}</span>
          </div>
        ))}
        {service.details.length > 3 && (
          <p className="text-xs text-primary font-medium ml-3">
            +{service.details.length - 3} more
          </p>
        )}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-border">
        <span className="text-xs font-mono text-muted">{service.price}</span>
        <span className="text-xs font-mono text-accent">{service.timeline}</span>
      </div>
    </motion.div>
  )
}
