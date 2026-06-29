"use client"

import Link from "next/link"

export default function Footer() {
  const year = new Date().getFullYear()

  const footerLinks: Record<string, { label: string; href: string; external?: boolean }[]> = {
    Services: [
      { label: "PAN Card", href: "/#services" },
      { label: "Aadhaar Card", href: "/#services" },
      { label: "Voter ID", href: "/#services" },
      { label: "Passport", href: "/#services" },
      { label: "Caste Certificate", href: "/#services" },
      { label: "Ration Card", href: "/#services" },
    ],
    Company: [
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/#contact" },
      { label: "FAQ", href: "/#faq" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-conditions" },
    ],
    Connect: [
      { label: "Instagram", href: "https://instagram.com/Sultani_2.0", external: true },
      { label: "WhatsApp", href: "https://wa.me/919927473745", external: true },
      { label: "Email", href: "mailto:salamcsultani@gmail.com", external: true },
    ],
  }

  return (
    <footer className="relative border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary-light to-accent flex items-center justify-center text-white font-bold text-sm">
                SJ
              </div>
              <div>
                <p className="font-heading font-semibold text-sm leading-tight text-foreground">
                  Sultani Jan Seva
                </p>
                <p className="text-[10px] text-muted leading-tight -mt-0.5">Kendra</p>
              </div>
            </Link>
            <p className="text-sm text-muted font-body leading-relaxed mb-4">
              Your trusted partner for all government documentation and cyber cafe services. 
              Serving the community with dedication since 2012.
            </p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com/Sultani_2.0"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-surface-light flex items-center justify-center text-muted hover:text-primary-light hover:neon-border transition-all"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z"/></svg>
              </a>
              <a
                href="https://wa.me/919927473745"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-surface-light flex items-center justify-center text-muted hover:text-primary-light hover:neon-border transition-all"
                aria-label="WhatsApp"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/></svg>
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs text-muted font-mono uppercase tracking-wider mb-4">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-muted hover:text-primary-light transition-colors font-body"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-sm text-muted hover:text-primary-light transition-colors font-body"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted font-body">
          <p>&copy; {year} Sultani Jan Seva Kendra. All rights reserved.</p>
          <p>
            <Link href="/privacy-policy" className="hover:text-primary-light transition-colors">Privacy</Link>
            <span className="mx-2">·</span>
            <Link href="/terms-conditions" className="hover:text-primary-light transition-colors">Terms</Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
