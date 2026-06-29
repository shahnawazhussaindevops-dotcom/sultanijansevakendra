import type { Metadata } from "next"
import FAQContent from "./FAQContent"

export const metadata: Metadata = {
  title: "FAQ | Sultani Jan Seva Kendra",
  description: "Frequently asked questions about PAN Card, Aadhaar Card, Voter ID, Passport, Caste Certificate, and other cyber cafe services.",
}

export default function FAQPage() {
  return <FAQContent />
}
