"use client"

import Link from "next/link"
import { motion } from "motion/react"
import { Award, Building2, HandshakeIcon, Sparkles, Shield, Users, Target, Heart } from "lucide-react"

const milestones = [
  { year: "2012", title: "Founded", description: "Started as a small cyber cafe serving the local community with basic documentation services." },
  { year: "2015", title: "CSC VLE Registration", description: "Became an authorized Common Service Centre Village Level Entrepreneur, expanding digital service reach." },
  { year: "2018", title: "E-District Kendra", description: "Designated as E-District Kendra Prabhari, enabling certificate issuance and government document processing." },
  { year: "2020", title: "Bank BC Partnership", description: "Partnered as Banking Correspondent to provide banking services in underserved areas." },
  { year: "2024", title: "5000+ Clients Served", description: "Reached milestone of serving over 5000 satisfied clients with various documentation services." },
]

const values = [
  { icon: Shield, title: "Trust & Reliability", description: "We handle sensitive documents with utmost confidentiality and care." },
  { icon: Target, title: "Accuracy First", description: "Every form, every application is double-checked for zero errors." },
  { icon: Heart, title: "Community Service", description: "Our mission is to bridge the digital divide in rural areas." },
  { icon: Users, title: "Empowering Local Entrepreneurs", description: "We support small cyber cafe owners with training and resources." },
]

export default function AboutContent() {
  return (
    <div className="pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-primary-light/10 text-primary-light border border-primary-light/20 mb-4 font-mono uppercase tracking-wider">
            About Us
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold">
            Our <span className="text-gradient">Story</span>
          </h1>
          <p className="mt-4 text-muted font-body max-w-2xl mx-auto text-lg">
            From a small cyber cafe to a trusted documentation center - serving the community for over a decade.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass rounded-2xl p-8 sm:p-10">
              <h2 className="text-2xl sm:text-3xl font-heading font-bold mb-6">
                Who We <span className="text-gradient">Are</span>
              </h2>
              <div className="space-y-4 text-muted font-body leading-relaxed">
                <p>
                  Sultani Jan Seva Kendra is a premier cyber cafe and documentation center dedicated to providing 
                  comprehensive government and digital services to the community. As a CSC VLE (Common Service Centre 
                  Village Level Entrepreneur) ID holder, we are authorized to deliver a wide range of digital services 
                  to citizens, especially in rural and semi-urban areas.
                </p>
                <p>
                  As the designated <strong className="text-foreground">E-District Kendra Prabhari</strong>, we handle 
                  certificate issuance, document verification, and various government application processing. Our role 
                  as a <strong className="text-foreground">Bank BC (Banking Correspondent)</strong> partner allows us 
                  to bring essential banking services to those who need them most.
                </p>
                <p>
                  We are also expert form fillers and Sarkari result experts, helping thousands of citizens navigate 
                  government procedures, apply for schemes, and track their application status. Our ATS resume making 
                  service has helped many professionals land their dream jobs.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            <div className="glass rounded-2xl p-6">
              <h3 className="text-lg font-heading font-semibold mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-primary-light" />
                Our Credentials
              </h3>
              <div className="space-y-3">
                {[
                  { icon: Award, title: "CSC VLE ID Holder", desc: "Authorized Common Service Centre Village Level Entrepreneur" },
                  { icon: Building2, title: "E-District Kendra Prabhari", desc: "Designated in-charge for e-District services" },
                  { icon: HandshakeIcon, title: "Bank BC Partner", desc: "Banking Correspondent for rural banking services" },
                  { icon: Sparkles, title: "Sarkari Expert & Form Filler", desc: "Expert in government forms and documentation" },
                ].map((cred, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-surface-light/50">
                    <cred.icon className="w-5 h-5 text-primary-light mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-heading font-semibold text-foreground">{cred.title}</p>
                      <p className="text-xs text-muted">{cred.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold">
              Our <span className="text-gradient">Journey</span>
            </h2>
            <p className="mt-2 text-muted font-body">Key milestones in our growth</p>
          </div>
          <div className="relative">
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-light via-accent to-secondary -translate-x-1/2" />
            <div className="space-y-12">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`relative flex items-start gap-8 md:gap-0 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  <div className="hidden md:block md:w-1/2" />
                  <div className="absolute left-6 md:left-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-primary-light to-accent -translate-x-1/2 mt-1.5 shadow-lg shadow-primary/30" />
                  <div className="ml-12 md:ml-0 md:w-1/2 md:px-8">
                    <div className="glass rounded-xl p-5 hover:neon-border transition-all">
                      <span className="text-xs font-mono text-primary-light font-semibold">{m.year}</span>
                      <h3 className="text-lg font-heading font-semibold text-foreground mt-1">{m.title}</h3>
                      <p className="text-sm text-muted font-body mt-1">{m.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold">
              Our <span className="text-gradient">Values</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-xl p-6 text-center hover:neon-border transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-light/20 to-accent/20 flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-6 h-6 text-primary-light" />
                </div>
                <h3 className="text-lg font-heading font-semibold text-foreground mb-2">{v.title}</h3>
                <p className="text-sm text-muted font-body">{v.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <div className="glass rounded-2xl p-10 sm:p-14 max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-muted font-body mb-8 max-w-xl mx-auto">
              Visit our center or contact us for all your documentation needs. We&apos;re here to help.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/#contact"
                className="px-6 py-3 rounded-full bg-gradient-to-r from-primary-light to-accent text-white font-medium hover:shadow-lg hover:shadow-primary/30 transition-all"
              >
                Contact Us
              </Link>
              <Link
                href="/#services"
                className="px-6 py-3 rounded-full border border-border text-foreground font-medium hover:neon-border transition-all"
              >
                View Services
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
