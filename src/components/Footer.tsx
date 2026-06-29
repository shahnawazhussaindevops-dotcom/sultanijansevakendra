import Link from "next/link"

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

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-border bg-surface-alt/30">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 py-16 sm:py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Link href="/" className="flex items-center gap-3 mb-4 group">
              <div className="h-9 w-9 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-base font-heading">
                SJ
              </div>
              <div>
                <p className="font-heading font-semibold text-sm leading-tight text-foreground">
                  Sultani Jan Seva
                </p>
                <p className="text-[10px] text-muted leading-tight -mt-0.5">Kendra</p>
              </div>
            </Link>
            <p className="text-sm text-muted leading-relaxed max-w-xs mb-6">
              Your trusted partner for government documentation and cyber cafe services.
              CSC VLE certified with 12+ years of community service.
            </p>
            <p className="text-xs text-muted/70 leading-relaxed mb-4">
              Sunar wali gali, Bhangel chowki<br />
              Bhangel, Noida 201301
            </p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com/Sultani_2.0"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center text-muted hover:text-primary hover:bg-primary/20 transition-all"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z"/></svg>
              </a>
              <a
                href="https://wa.me/919927473745"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center text-muted hover:text-primary hover:bg-primary/20 transition-all"
                aria-label="WhatsApp"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-foreground mb-4">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-muted hover:text-foreground transition-colors"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-sm text-muted hover:text-foreground transition-colors"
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

        <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted/60">
          <p>&copy; {year} Sultani Jan Seva Kendra. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="hover:text-muted transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-conditions" className="hover:text-muted transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
