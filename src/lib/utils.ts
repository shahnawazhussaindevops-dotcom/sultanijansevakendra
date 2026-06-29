import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPhone(phone: string): string {
  const cleaned = phone.replace(/\D/g, "")
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/)
  if (match) {
    return `${match[1]}-${match[2]}-${match[3]}`
  }
  return phone
}

export interface ServiceItem {
  id: string
  title: string
  description: string
  icon: string
  category: string
  details: string[]
  price?: string
  timeline?: string
}

export const cyberServices: ServiceItem[] = [
  {
    id: "pan-card",
    title: "PAN Card",
    description: "New PAN Card application, correction, reprint, and linking with Aadhaar. Complete digital documentation service.",
    icon: "CreditCard",
    category: "Identity",
    details: [
      "New PAN Card application (Form 49A)",
      "PAN correction & reprint",
      "PAN to Aadhaar linking",
      "Online PAN verification",
      "Instant e-PAN generation",
      "Name/DOB correction in PAN"
    ],
    price: "Starting ₹99",
    timeline: "24-48 hours"
  },
  {
    id: "aadhar-card",
    title: "Aadhaar Card",
    description: "New Aadhaar enrollment, biometric updates, demographic corrections, and print services at our center.",
    icon: "Fingerprint",
    category: "Identity",
    details: [
      "New Aadhaar enrollment",
      "Biometric update (fingerprint/iris)",
      "Demographic correction (name/address/DOB)",
      "Aadhaar PVC card ordering",
      "Aadhaar download & print",
      "Mobile number update in Aadhaar",
      "Email ID update in Aadhaar"
    ],
    price: "Starting ₹50",
    timeline: "30 minutes"
  },
  {
    id: "voter-card",
    title: "Voter ID Card",
    description: "New voter registration, EPIC card correction, duplicate issuance, and voter list enrollment services.",
    icon: "Vote",
    category: "Identity",
    details: [
      "New voter registration (Form 6)",
      "EPIC card correction (Form 8)",
      "Duplicate EPIC card (Form 8)",
      "Address change in voter ID",
      "Voter list enrollment",
      "Online voter ID verification",
      "Photo correction in EPIC card"
    ],
    price: "Starting ₹50",
    timeline: "Same day"
  },
  {
    id: "passport",
    title: "Passport Services",
    description: "Complete passport application assistance including form filling, document verification, and appointment booking.",
    icon: "BookOpen",
    category: "Travel",
    details: [
      "New passport application (fresh)",
      "Passport renewal (re-issue)",
      "Name change in passport",
      "Address change procedure",
      "Tatkaal passport application",
      "Document verification & attestation",
      "Appointment booking assistance"
    ],
    price: "Starting ₹299",
    timeline: "3-7 days"
  },
  {
    id: "caste-certificate",
    title: "Jaati Pramad Patr (Caste Certificate)",
    description: "Caste certificate application, renewal, and correction services for all categories as per government norms.",
    icon: "ScrollText",
    category: "Certificate",
    details: [
      "New caste certificate application",
      "SC/ST/OBC certificate",
      "Caste certificate renewal",
      "Name correction in certificate",
      "Income & caste certificate",
      "Validity verification"
    ],
    price: "Starting ₹100",
    timeline: "7-15 days"
  },
  {
    id: "rashan-card",
    title: "Rashan Card (Food Security)",
    description: "New ration card application, addition/deletion of members, and card renewal for NFSA beneficiaries.",
    icon: "ShoppingBasket",
    category: "Government",
    details: [
      "New ration card application",
      "Member addition/deletion",
      "Card renewal & update",
      "Aadhaar seeding in ration card",
      "e-KYC for ration card",
      "Rashan card correction",
      "Digital ration card access"
    ],
    price: "Starting ₹50",
    timeline: "15-30 days"
  },
  {
    id: "dob-change",
    title: "DOB Change in All Documents",
    description: "Date of Birth correction across all government documents including Aadhaar, PAN, Voter ID, Passport, and more.",
    icon: "Calendar",
    category: "Correction",
    details: [
      "DOB correction in Aadhaar",
      "DOB correction in PAN Card",
      "DOB correction in Voter ID",
      "DOB correction in Passport",
      "DOB correction in 10th/12th marksheet",
      "DOB correction in Driving License",
      "Affidavit for DOB change"
    ],
    price: "Starting ₹200",
    timeline: "Varies by document"
  },
  {
    id: "pf-works",
    title: "PF Works (EPFO Services)",
    description: "PF transfer, withdrawal, UAN activation, KYC update, and member profile management through EPFO portal.",
    icon: "Shield",
    category: "Financial",
    details: [
      "UAN activation & generation",
      "PF transfer (Form 13)",
      "PF withdrawal/claim (Form 19)",
      "Pension claim (Form 10C/10D)",
      "KYC update in EPFO",
      "PF balance check & statement",
      "Member profile correction",
      "EPS pension scheme enrollment"
    ],
    price: "Starting ₹199",
    timeline: "2-15 days"
  },
  {
    id: "lost-id",
    title: "Lost Identity Card Services",
    description: "Assistance for lost identity cards including FIR, duplicate issuance, and reissue of FINO, Airtel Bank, and other documents.",
    icon: "FileWarning",
    category: "Recovery",
    details: [
      "Lost Aadhaar reissue",
      "Lost PAN reprint",
      "Lost Voter ID duplicate",
      "Lost Passport reissue",
      "Lost Driving License duplicate",
      "FIR filing assistance",
      "Affidavit for lost documents"
    ],
    price: "Starting ₹150",
    timeline: "Varies by document"
  },
  {
    id: "fino-airtel",
    title: "FINO & Airtel Bank Services",
    description: "FINO Payments Bank and Airtel Payments Bank account opening, KYC update, and transaction support for banking services.",
    icon: "Building2",
    category: "Banking",
    details: [
      "FINO Bank account opening",
      "Airtel Payments Bank account",
      "KYC update & verification",
      "Mini statement & balance check",
      "Aadhaar seeding in bank",
      "Mobile number update",
      "Passbook printing"
    ],
    price: "Free (account opening)",
    timeline: "Same day"
  },
  {
    id: "ats-resume",
    title: "ATS Resume Making",
    description: "Professional ATS-compliant resume creation with keyword optimization, modern templates, and job-specific tailoring.",
    icon: "FileText",
    category: "Career",
    details: [
      "ATS-friendly resume creation",
      "Keyword optimization for jobs",
      "Modern professional templates",
      "Cover letter writing",
      "LinkedIn profile optimization",
      "Government job resume format",
      "Private sector resume format",
      "Multiple format exports (PDF/DOCX)"
    ],
    price: "Starting ₹199",
    timeline: "24-48 hours"
  },
  {
    id: "money-transfer",
    title: "Money Transfer",
    description: "Domestic and international money transfer services through authorized channels with competitive rates.",
    icon: "ArrowLeftRight",
    category: "Financial",
    details: [
      "Domestic money transfer (IMPS/NEFT/RTGS)",
      "AEPS cash withdrawal",
      "Aadhaar Pay services",
      "Micro ATM transactions",
      "Bill payments & recharges",
      "International money transfer",
      "DMT (Domestic Money Transfer)"
    ],
    price: "Starting ₹10",
    timeline: "Instant"
  }
]

export const servicesByCategory: Record<string, ServiceItem[]> = {
  "Identity": cyberServices.filter(s => s.category === "Identity"),
  "Government": cyberServices.filter(s => s.category === "Government"),
  "Financial": cyberServices.filter(s => s.category === "Financial"),
  "Certificate": cyberServices.filter(s => s.category === "Certificate"),
  "Travel": cyberServices.filter(s => s.category === "Travel"),
  "Correction": cyberServices.filter(s => s.category === "Correction"),
  "Recovery": cyberServices.filter(s => s.category === "Recovery"),
  "Banking": cyberServices.filter(s => s.category === "Banking"),
  "Career": cyberServices.filter(s => s.category === "Career"),
}

export const faqItems = [
  {
    question: "What documents do I need to bring for Aadhaar enrollment?",
    answer: "For Aadhaar enrollment, you need to carry your proof of identity (Passport, Voter ID, Driving License, or PAN Card), proof of address (Bank Passbook, Ration Card, Voter ID, or Passport), and proof of date of birth (Birth Certificate, 10th Marksheet, or Passport). Original documents are required for verification."
  },
  {
    question: "How long does it take to get a PAN Card?",
    answer: "An e-PAN is generated instantly and sent to your registered email within 24 hours. The physical PAN Card is delivered within 7-10 working days to your home address via speed post."
  },
  {
    question: "Do you provide services for cyber cafe owners?",
    answer: "Yes, we provide complete support for small cyber cafe owners including CSC VLE registration assistance, software setup, document digitization training, and operational guidance to help you run a successful cyber cafe business."
  },
  {
    question: "What is the process for caste certificate application?",
    answer: "We fill the application form online on the e-District portal, upload required documents (proof of identity, address, and caste), and track the application status. The certificate is issued by the Tehsildar office and typically takes 7-15 working days."
  },
  {
    question: "Can I change my date of birth in Aadhaar?",
    answer: "Yes, date of birth correction in Aadhaar is possible with valid supporting documents (Birth Certificate, 10th Marksheet, or Passport). The process requires submitting the correction form at our center along with original documents for verification. Biometric authentication is required."
  },
  {
    question: "How do I transfer my PF from one company to another?",
    answer: "PF transfer is done through Form 13 on the EPFO member portal. We help you activate your UAN, link previous and current employer accounts, and submit the transfer claim online. The processing time is typically 10-15 working days after claim submission."
  },
  {
    question: "What is the fee for money transfer services?",
    answer: "Our money transfer charges are minimal - starting from just ₹10 per transaction for IMPS/NEFT transfers. AEPS cash withdrawals and Aadhaar Pay services have competitive charges. We provide receipts for all transactions."
  },
  {
    question: "Do you help with passport application for first-time applicants?",
    answer: "Yes, we provide end-to-end passport application assistance for first-time applicants including form filling, document checklist preparation, online appointment booking at PSK/POPSK, and document verification guidance."
  }
]

export const testimonials = [
  { name: "Rajesh Kumar", role: "Business Owner", text: "Best cyber cafe in the area! Got my PAN card and Aadhaar correction done quickly. Very professional service." },
  { name: "Priya Sharma", role: "Student", text: "Excellent resume making service. Got interview calls within a week. Highly recommend for ATS resume." },
  { name: "Amit Singh", role: "Government Job Aspirant", text: "Thanks to Sultani Jan Seva Kendra for helping with my caste certificate and PF transfer. Very helpful staff." },
  { name: "Sunita Devi", role: "Homemaker", text: "Got my ration card and Aadhaar card made here. The process was smooth and the staff explained everything clearly." },
  { name: "Vikram Patel", role: "Small Business Owner", text: "Regularly use their money transfer and bill payment services. Fast and reliable. Trustworthy cyber cafe." },
  { name: "Neha Gupta", role: "Professional", text: "Outstanding passport service! They helped with all documentation and I got my passport in just 5 days." },
  { name: "Mohammad Faiz", role: "Student", text: "Very affordable prices for all services. The ATS resume they made got me multiple job interviews." },
  { name: "Kavita Rani", role: "Village Sarpanch", text: "Our village CSC center works with Sultani Jan Seva Kendra. They provide excellent support for all documentation work." },
]
