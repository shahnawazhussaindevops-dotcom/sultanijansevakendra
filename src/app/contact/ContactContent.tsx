"use client"

import { useState } from "react"
import { motion } from "motion/react"
import { Send, MapPin, Phone, Mail, Clock, CheckCircle } from "lucide-react"

export default function ContactContent() {
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", service: "", message: "" })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    await new Promise((r) => setTimeout(r, 1500))
    setSending(false)
    setSubmitted(true)
  }

  return (
    <div className="pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-secondary/10 text-secondary border border-secondary/20 mb-4 font-mono uppercase tracking-wider">
            Contact
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold">
            Get In <span className="text-gradient">Touch</span>
          </h1>
          <p className="mt-4 text-muted font-body max-w-2xl mx-auto text-lg">
            We&apos;d love to hear from you. Reach out for any inquiries or assistance.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {[
              { icon: MapPin, label: "Visit Us", value: "Sultani Jan Seva Kendra, Near You" },
              { icon: Phone, label: "Call Us", value: "+91 9927473745" },
              { icon: Mail, label: "Email Us", value: "salamcsultani@gmail.com", href: "mailto:salamcsultani@gmail.com" },
              { icon: Mail, label: "Alt Email", value: "loveguru1998786@gmail.com", href: "mailto:loveguru1998786@gmail.com" },
              { icon: Clock, label: "Working Hours", value: "Mon - Sat: 9:00 AM - 7:00 PM" },
            ].map((info, i) => (
              <motion.div
                key={info.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass rounded-xl p-5 flex items-start gap-4 hover:neon-border transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-light/20 to-accent/20 flex items-center justify-center shrink-0">
                  <info.icon className="w-5 h-5 text-primary-light" />
                </div>
                <div>
                  <p className="text-xs text-muted font-mono uppercase tracking-wider">{info.label}</p>
                  {info.href ? (
                    <a href={info.href} className="text-sm font-heading font-medium text-foreground mt-0.5 hover:text-primary-light transition-colors">{info.value}</a>
                  ) : (
                    <p className="text-sm font-heading font-medium text-foreground mt-0.5">{info.value}</p>
                  )}
                </div>
              </motion.div>
            ))}

            <div className="glass rounded-xl p-5">
              <p className="text-xs text-muted font-mono uppercase tracking-wider mb-3">Connect With Us</p>
              <div className="flex gap-3">
                <a href="https://instagram.com/Sultani_2.0" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-surface-light flex items-center justify-center text-muted hover:text-primary-light hover:neon-border transition-all">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z"/></svg>
                </a>
                <a href="https://wa.me/919927473745" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-surface-light flex items-center justify-center text-muted hover:text-primary-light hover:neon-border transition-all">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/></svg>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass rounded-2xl p-6 sm:p-8"
            >
              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-green-500" />
                  </div>
                  <h3 className="text-xl font-heading font-semibold mb-2">Message Sent!</h3>
                  <p className="text-muted font-body mb-6">We&apos;ll respond within 24 hours.</p>
                  <button onClick={() => { setSubmitted(false); setFormData({ name: "", email: "", phone: "", service: "", message: "" }) }} className="px-6 py-2 rounded-full bg-surface-light text-foreground hover:neon-border transition-all cursor-pointer">
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-muted font-mono uppercase tracking-wider mb-1.5">Name *</label>
                      <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-surface border border-border text-foreground placeholder-muted focus:outline-none focus:border-primary-light focus:ring-1 focus:ring-primary-light/50 transition-all font-body" placeholder="Your name" />
                    </div>
                    <div>
                      <label className="block text-xs text-muted font-mono uppercase tracking-wider mb-1.5">Email *</label>
                      <input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-surface border border-border text-foreground placeholder-muted focus:outline-none focus:border-primary-light focus:ring-1 focus:ring-primary-light/50 transition-all font-body" placeholder="email@example.com" />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-muted font-mono uppercase tracking-wider mb-1.5">Phone *</label>
                      <input type="tel" required value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-surface border border-border text-foreground placeholder-muted focus:outline-none focus:border-primary-light focus:ring-1 focus:ring-primary-light/50 transition-all font-body" placeholder="+91 9927473745" />
                    </div>
                    <div>
                      <label className="block text-xs text-muted font-mono uppercase tracking-wider mb-1.5">Service</label>
                      <select value={formData.service} onChange={(e) => setFormData({ ...formData, service: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-surface border border-border text-foreground focus:outline-none focus:border-primary-light focus:ring-1 focus:ring-primary-light/50 transition-all font-body">
                        <option value="">Select...</option>
                        <option>PAN Card</option>
                        <option>Aadhaar Card</option>
                        <option>Voter ID</option>
                        <option>Passport</option>
                        <option>Caste Certificate</option>
                        <option>Ration Card</option>
                        <option>PF Works</option>
                        <option>Money Transfer</option>
                        <option>Resume Making</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-muted font-mono uppercase tracking-wider mb-1.5">Message *</label>
                    <textarea required rows={4} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-surface border border-border text-foreground placeholder-muted focus:outline-none focus:border-primary-light focus:ring-1 focus:ring-primary-light/50 transition-all font-body resize-none" placeholder="How can we help you?" />
                  </div>
                  <button type="submit" disabled={sending} className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-primary-light to-accent text-white font-medium hover:shadow-lg hover:shadow-primary/30 transition-all disabled:opacity-50 cursor-pointer">
                    {sending ? (
                      <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending...</>
                    ) : (
                      <><Send className="w-4 h-4" /> Send Message</>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
