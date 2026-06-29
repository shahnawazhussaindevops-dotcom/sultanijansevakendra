"use client"

import { motion } from "motion/react"
import { useInView } from "motion/react"
import { useRef } from "react"
import { Shield, Award, Users, Building2, Globe, HandshakeIcon, Sparkles } from "lucide-react"

const stats = [
  { icon: Users, value: "5000+", label: "Happy Clients" },
  { icon: Building2, value: "12+", label: "Years Experience" },
  { icon: Shield, value: "50+", label: "Services Offered" },
  { icon: Globe, value: "100+", label: "Partner Villages" },
]

const roles = [
  { icon: Award, title: "CSC VLE ID Holder", description: "Authorized Common Service Centre Village Level Entrepreneur providing digital services to rural citizens." },
  { icon: Building2, title: "E-District Kendra Prabhari", description: "Designated in-charge for e-District services including certificate issuance and government document processing." },
  { icon: HandshakeIcon, title: "Bank BC Partner", description: "Banking Correspondent partner facilitating banking services in underserved and rural areas." },
  { icon: Sparkles, title: "Form Filler & Sarkari Expert", description: "Expert assistance in government form filling, Sarkari result tracking, and documentation." },
]

export default function AboutSection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-primary-light/10 text-primary-light border border-primary-light/20 mb-4 font-mono uppercase tracking-wider">
            About Us
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold">
            Who We <span className="text-gradient">Are</span>
          </h2>
          <p className="mt-4 text-muted font-body max-w-2xl mx-auto">
            Sultani Jan Seva Kendra is your trusted partner for all government documentation and cyber cafe services.
            We bridge the digital divide by bringing essential services to your doorstep.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className="glass rounded-2xl p-6 text-center hover:neon-border transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-light/20 to-accent/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <stat.icon className="w-6 h-6 text-primary-light" />
              </div>
              <div className="text-2xl sm:text-3xl font-heading font-bold text-gradient">{stat.value}</div>
              <div className="text-sm text-muted mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {roles.map((role, i) => (
            <motion.div
              key={role.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
              className="glass rounded-2xl p-6 sm:p-8 hover:neon-border transition-all duration-300 group cursor-pointer"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-light/20 to-accent/20 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <role.icon className="w-7 h-7 text-primary-light" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-heading font-semibold text-foreground group-hover:text-primary-light transition-colors">
                    {role.title}
                  </h3>
                  <p className="mt-2 text-muted font-body leading-relaxed">
                    {role.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 glass rounded-2xl p-8 sm:p-10 text-center"
        >
          <p className="text-lg sm:text-xl font-heading font-semibold text-foreground max-w-3xl mx-auto">
            &ldquo;We provide services to all small cyber cafe owners who work on documentation projects.
            <span className="text-gradient"> Empowering local entrepreneurs with digital solutions.</span>&rdquo;
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm text-muted font-body">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-light" />
              CSC VLE ID Holder
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              E-District Kendra Prabhari
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
              Bank BC Partner
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
