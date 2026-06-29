"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { faqItems } from "@/lib/utils"
import Link from "next/link"
import { ChevronDown, Search } from "lucide-react"

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  const filtered = faqItems.filter(
    (item) =>
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-primary-light/10 text-primary-light border border-primary-light/20 mb-4 font-mono uppercase tracking-wider">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="mt-4 text-muted font-body">
            Everything you need to know about our services
          </p>
        </div>

        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
          <input
            type="text"
            placeholder="Search questions..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value)
              setOpenIndex(null)
            }}
            className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-surface border border-border text-foreground placeholder-muted focus:outline-none focus:border-primary-light focus:ring-1 focus:ring-primary-light/50 transition-all font-body"
          />
        </div>

        <div className="space-y-3">
          <AnimatePresence mode="wait">
            {filtered.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-12"
              >
                <p className="text-muted font-body">No questions found matching your search.</p>
              </motion.div>
            ) : (
              filtered.map((item, i) => (
                <motion.div
                  key={item.question}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, delay: i * 0.03 }}
                  className="glass rounded-xl overflow-hidden hover:neon-border transition-all duration-300"
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-heading font-medium text-foreground pr-4">
                      {item.question}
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
                          {item.answer}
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
            <p className="text-muted font-body mb-4">
              Still have questions? We&apos;re here to help.
            </p>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary-light to-accent text-white font-medium hover:shadow-lg hover:shadow-primary/30 transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
