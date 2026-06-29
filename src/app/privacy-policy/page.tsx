import type { Metadata } from "next"
import PrivacyContent from "./PrivacyContent"

export const metadata: Metadata = {
  title: "Privacy Policy | Sultani Jan Seva Kendra",
  description: "Privacy Policy for Sultani Jan Seva Kendra. Learn how we collect, use, and protect your personal information.",
}

export default function PrivacyPolicyPage() {
  return <PrivacyContent />
}
