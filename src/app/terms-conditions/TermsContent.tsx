"use client"

import { motion } from "motion/react"
import Link from "next/link"
import { FileText, Scale, AlertTriangle, CheckCircle, Ban, HelpCircle } from "lucide-react"

export default function TermsContent() {
  const sections = [
    { icon: FileText, title: "Services Overview", content: "Sultani Jan Seva Kendra provides documentation assistance, government form filling, digital services, money transfer, and related cyber cafe services. We act as an intermediary to help you process applications and documents with relevant government and private agencies." },
    { icon: CheckCircle, title: "User Responsibilities", content: "You agree to provide accurate, complete, and current information for all services requested. You are responsible for the authenticity of documents provided. Any false or misleading information may result in rejection of applications and legal consequences." },
    { icon: AlertTriangle, title: "Service Limitations", content: "While we strive to process all applications efficiently, processing times depend on government agencies and third-party systems. We are not liable for delays caused by government portals, technical issues, or force majeure events." },
    { icon: Scale, title: "Fees & Payments", content: "Service fees are clearly communicated before processing begins. Fees cover our service charges and do not include government fees unless specified. All payments are non-refundable once the application has been submitted to the respective authority." },
    { icon: Ban, title: "Prohibited Uses", content: "You may not use our services for any illegal purpose, to submit fraudulent documents, or to harass any staff member. We reserve the right to refuse service to anyone violating these terms." },
    { icon: HelpCircle, title: "Dispute Resolution", content: "Any disputes arising from our services shall first be resolved through amicable discussion. If unresolved, disputes will be subject to the jurisdiction of local courts in the area of our business operation." },
  ]

  return (
    <div className="pt-24 pb-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-secondary/10 text-secondary border border-secondary/20 mb-4 font-mono uppercase tracking-wider">
            Legal
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold">
            Terms & <span className="text-gradient">Conditions</span>
          </h1>
          <p className="mt-4 text-muted font-body">
            Last updated: January 2025
          </p>
        </div>

        <div className="glass rounded-2xl p-8 sm:p-10 mb-8">
          <p className="text-muted font-body leading-relaxed">
            Please read these Terms and Conditions carefully before using the services of Sultani Jan Seva Kendra. 
            By accessing or using our services, you agree to be bound by these terms. If you do not agree with any 
            part of these terms, you may not use our services.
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
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary/20 to-accent/20 flex items-center justify-center shrink-0">
                  <section.icon className="w-6 h-6 text-secondary" />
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
          <h2 className="text-xl font-heading font-semibold mb-4">Acceptance of Terms</h2>
          <p className="text-sm text-muted font-body leading-relaxed mb-4">
            By using our services, you acknowledge that you have read, understood, and agree to be bound by these 
            Terms and Conditions. We reserve the right to update or modify these terms at any time without prior 
            notice. Continued use of our services after any changes constitutes acceptance of the new terms.
          </p>
          <div className="flex justify-center mt-6">
            <Link href="/#contact" className="px-6 py-3 rounded-full bg-gradient-to-r from-primary-light to-accent text-white font-medium hover:shadow-lg hover:shadow-primary/30 transition-all">
              Contact Us for Questions
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
