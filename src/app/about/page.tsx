import type { Metadata } from "next"
import AboutContent from "./AboutContent"

export const metadata: Metadata = {
  title: "About Us | Sultani Jan Seva Kendra",
  description: "Learn about Sultani Jan Seva Kendra - CSC VLE, E-District Kendra Prabhari, Bank BC partner. Serving the community with government documentation services.",
}

export default function AboutPage() {
  return <AboutContent />
}
