import type { Metadata } from "next"
import ContactContent from "./ContactContent"

export const metadata: Metadata = {
  title: "Contact Us | Sultani Jan Seva Kendra",
  description: "Get in touch with Sultani Jan Seva Kendra. Visit us for PAN Card, Aadhaar Card, Voter ID, Passport, Caste Certificate, and all cyber cafe services.",
}

export default function ContactPage() {
  return <ContactContent />
}
