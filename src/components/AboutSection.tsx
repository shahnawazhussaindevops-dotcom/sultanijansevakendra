"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"
import { Shield, Award, Users, Building2, HandshakeIcon, Sparkles } from "lucide-react"

const stats = [
  { icon: Users, value: "5000+", label: "Happy clients" },
  { icon: Building2, value: "12+", label: "Years experience" },
  { icon: Shield, value: "50+", label: "Services offered" },
  { icon: Award, value: "100+", label: "Partner villages" },
]

const roles = [
  { icon: Award, title: "CSC VLE ID Holder", description: "Authorized Common Service Centre Village Level Entrepreneur." },
  { icon: Building2, title: "E-District Kendra Prabhari", description: "Designated in-charge for e-District certificate services." },
  { icon: HandshakeIcon, title: "Bank BC Partner", description: "Banking Correspondent for rural banking access." },
  { icon: Sparkles, title: "Sarkari Expert", description: "Expert assistance in government forms and documentation." },
]

export default function AboutSection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" ref={ref} className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="max-w-2xl mb-16">
          <p className="section-label">About</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold tracking-tight text-foreground">
            Who we are
          </h2>
          <p className="mt-4 text-muted leading-relaxed max-w-[65ch]">
            Sultani Jan Seva Kendra bridges the digital divide by bringing essential documentation
            services to your doorstep.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="card p-6 sm:p-7 text-center group"
            >
              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/20 transition-colors">
                <stat.icon className="w-5 h-5 text-primary" />
              </div>
              <div className="text-2xl sm:text-3xl font-heading font-bold text-foreground">{stat.value}</div>
              <div className="text-sm text-muted mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {roles.map((role, i) => (
            <motion.div
              key={role.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="card p-6 sm:p-8 group"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <role.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-heading font-semibold text-foreground">{role.title}</h3>
                  <p className="mt-1.5 text-sm text-muted leading-relaxed">{role.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 card p-8 sm:p-10 text-center"
        >
          <p className="text-lg sm:text-xl font-heading font-semibold text-foreground leading-relaxed max-w-3xl mx-auto">
            &ldquo;We provide services to all small cyber cafe owners who work on documentation projects.
            <span className="text-primary"> Empowering local entrepreneurs with digital solutions.</span>&rdquo;
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm text-muted">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              CSC VLE ID Holder
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              E-District Kendra Prabhari
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Bank BC Partner
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
