import type { Metadata } from "next"
import TermsContent from "./TermsContent"

export const metadata: Metadata = {
  title: "Terms & Conditions | Sultani Jan Seva Kendra",
  description: "Terms and Conditions for Sultani Jan Seva Kendra. Understand the terms of service for our cyber cafe and documentation services.",
}

export default function TermsConditionsPage() {
  return <TermsContent />
}
