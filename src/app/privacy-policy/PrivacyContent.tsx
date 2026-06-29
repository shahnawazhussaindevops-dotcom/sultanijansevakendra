"use client"

import { motion } from "motion/react"
import { Shield, Lock, Eye, Database, Mail, Phone, MapPin } from "lucide-react"

export default function PrivacyContent() {
  const sections = [
    { icon: Eye, title: "Information We Collect", content: "We collect personal information that you voluntarily provide to us when you use our services, including your name, phone number, email address, postal address, Aadhaar number, PAN number, and other government-issued identification details necessary for processing your documentation requests." },
    { icon: Database, title: "How We Use Your Information", content: "Your information is used solely for the purpose of processing government documentation, applications, and services you request. This includes form filling, document verification, application tracking, and communication regarding your service requests." },
    { icon: Lock, title: "Data Security", content: "We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. All data is stored on secure systems with restricted access." },
    { icon: Shield, title: "Information Sharing", content: "We do not sell, trade, or rent your personal information to third parties. Information may be shared with government agencies and authorized bodies as required for processing your applications and as mandated by law." },
    { icon: Mail, title: "Communication", content: "We may use your contact information to communicate with you about your service requests, appointments, and updates. You may opt out of promotional communications at any time by contacting us." },
    { icon: Database, title: "Data Retention", content: "We retain your personal information only for as long as necessary to fulfill the purposes for which it was collected, or as required by applicable laws and regulations. You may request deletion of your data by contacting us." },
  ]

  return (
    <div className="pt-24 pb-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-primary-light/10 text-primary-light border border-primary-light/20 mb-4 font-mono uppercase tracking-wider">
            Legal
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold">
            Privacy <span className="text-gradient">Policy</span>
          </h1>
          <p className="mt-4 text-muted font-body">
            Last updated: January 2025
          </p>
        </div>

        <div className="glass rounded-2xl p-8 sm:p-10 mb-8">
          <p className="text-muted font-body leading-relaxed mb-4">
            At Sultani Jan Seva Kendra, we take your privacy seriously. This Privacy Policy explains how we collect, 
            use, disclose, and safeguard your information when you visit our center or use our services.
          </p>
          <p className="text-muted font-body leading-relaxed">
            By using our services, you agree to the collection and use of information in accordance with this policy.
          </p>
        </div>

        <div className="space-y-6">
          {sections.map((section, i) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-xl p-6 sm:p-8 hover:neon-border transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-light/20 to-accent/20 flex items-center justify-center shrink-0">
                  <section.icon className="w-6 h-6 text-primary-light" />
                </div>
                <div>
                  <h3 className="text-lg font-heading font-semibold text-foreground mb-2">{section.title}</h3>
                  <p className="text-sm text-muted font-body leading-relaxed">{section.content}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 glass rounded-2xl p-8 sm:p-10">
          <h2 className="text-xl font-heading font-semibold mb-4">Contact Us</h2>
          <p className="text-sm text-muted font-body mb-4">
            If you have any questions about this Privacy Policy, please contact us:
          </p>
          <div className="space-y-2 text-sm text-muted font-body">
            <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-primary-light" /> +91 9927473745</p>
            <p className="flex items-center gap-2"><Mail className="w-4 h-4 text-primary-light" /> salamcsultani@gmail.com</p>
            <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-primary-light" /> Sultani Jan Seva Kendra, Your Local Area</p>
          </div>
        </div>
      </div>
    </div>
  )
}
