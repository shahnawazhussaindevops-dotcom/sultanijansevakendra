"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import Link from "next/link"
import { ChevronDown, Search } from "lucide-react"

const extendedFaqs = [
  {
    q: "What documents do I need to bring for Aadhaar enrollment?",
    a: "For Aadhaar enrollment, you need Proof of Identity (Passport, Voter ID, Driving License, or PAN Card), Proof of Address (Bank Passbook, Ration Card, Voter ID, or Passport), and Proof of Date of Birth (Birth Certificate, 10th Marksheet, or Passport). Original documents are required for biometric verification."
  },
  {
    q: "How long does it take to get a PAN Card?",
    a: "e-PAN is generated instantly and sent to your registered email within 24 hours. Physical PAN Card is delivered within 7-10 working days via speed post. Tatkaal option available for urgent delivery within 2-3 days."
  },
  {
    q: "Do you provide services for cyber cafe owners?",
    a: "Yes! We provide complete support for small cyber cafe owners including CSC VLE registration assistance, software setup, document digitization training, operational guidance, and ongoing technical support. We help you start and grow your cyber cafe business."
  },
  {
    q: "What is the process for caste certificate application?",
    a: "We fill the application online on the e-District portal, upload required documents (proof of identity, address proof, and caste proof), and track the application. The certificate is issued by the Tehsildar office and typically takes 7-15 working days."
  },
  {
    q: "Can I change my date of birth in Aadhaar?",
    a: "Yes, DOB correction in Aadhaar is possible with valid supporting documents (Birth Certificate, 10th Marksheet, or Passport). The process requires submitting the correction form at our center with original documents for verification and biometric authentication."
  },
  {
    q: "How do I transfer my PF from one company to another?",
    a: "PF transfer requires Form 13 submission on EPFO member portal. We help you activate your UAN, link previous and current employer accounts, and submit the transfer claim. Processing takes 10-15 working days after claim submission."
  },
  {
    q: "What are the charges for money transfer services?",
    a: "Money transfer charges start from just ₹10 per transaction for IMPS/NEFT transfers. AEPS cash withdrawals and Aadhaar Pay have competitive charges. We provide printed receipts for all transactions."
  },
  {
    q: "Do you help with passport applications for first-time applicants?",
    a: "Yes, we provide end-to-end passport assistance including form filling, document checklist, online appointment booking at PSK/POPSK, document verification, and guidance for police verification process."
  },
  {
    q: "Can I get a duplicate voter ID card?",
    a: "Yes, duplicate EPIC card can be applied through Form 8 at our center. We handle the entire online process. The new card is delivered to your registered address within 15-20 working days."
  },
  {
    q: "What is ATS resume and why is it important?",
    a: "ATS (Applicant Tracking System) resume is optimized for software that companies use to screen applications. We create keyword-optimized, ATS-friendly resumes using modern templates that pass the automated screening and catch recruiters' attention."
  },
  {
    q: "Do you provide ration card services?",
    a: "Yes, we handle new ration card applications, member addition/deletion, card renewal, Aadhaar seeding, and e-KYC for NFSA beneficiaries. We guide you through the entire process at the food and civil supplies department."
  },
  {
    q: "How do I open a FINO or Airtel Payments Bank account?",
    a: "Account opening is free at our center. You need your Aadhaar card and PAN card. The account is activated immediately, and you get access to banking services including deposits, withdrawals, money transfers, and balance inquiries."
  },
  {
    q: "What should I do if I lose my identity documents?",
    a: "We assist with the entire recovery process including FIR filing assistance, affidavit preparation for lost documents, and application for duplicate issuance across Aadhaar, PAN, Voter ID, Passport, and Driving License."
  },
  {
    q: "Are you open on Sundays?",
    a: "We are open Monday through Saturday, 9:00 AM to 7:00 PM. On Sundays, we remain closed. For urgent inquiries, you can contact us via WhatsApp at +91 9927473745."
  },
]

export default function FAQContent() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const [search, setSearch] = useState("")

  const filtered = extendedFaqs.filter(
    (f) => f.q.toLowerCase().includes(search.toLowerCase()) || f.a.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="pt-24 pb-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-primary-light/10 text-primary-light border border-primary-light/20 mb-4 font-mono uppercase tracking-wider">
            FAQ
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h1>
          <p className="mt-4 text-muted font-body">
            Find answers to common questions about our services
          </p>
        </div>

        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
          <input
            type="text"
            placeholder="Search questions..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setOpenIndex(null) }}
            className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-surface border border-border text-foreground placeholder-muted focus:outline-none focus:border-primary-light focus:ring-1 focus:ring-primary-light/50 transition-all font-body"
          />
        </div>

        <div className="space-y-3">
          <AnimatePresence mode="wait">
            {filtered.length === 0 ? (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
                <p className="text-muted font-body">No questions found.</p>
              </motion.div>
            ) : (
              filtered.map((faq, i) => (
                <motion.div
                  key={faq.q}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, delay: i * 0.02 }}
                  className="glass rounded-xl overflow-hidden hover:neon-border transition-all"
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-heading font-medium text-foreground pr-4">
                      {faq.q}
                    </span>
                    <motion.div
                      animate={{ rotate: openIndex === i ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="w-6 h-6 rounded-full bg-surface-light flex items-center justify-center shrink-0"
                    >
                      <ChevronDown className="w-4 h-4 text-muted" />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {openIndex === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-sm text-muted font-body leading-relaxed">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>

        <div className="mt-12 text-center">
          <div className="glass rounded-2xl p-8">
            <p className="text-muted font-body mb-4">Still have questions? We&apos;re here to help.</p>
            <Link href="/#contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary-light to-accent text-white font-medium hover:shadow-lg hover:shadow-primary/30 transition-all">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
