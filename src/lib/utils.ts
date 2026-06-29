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
  // ── Banking Services ──
  {
    id: "aeps",
    title: "AePS",
    description: "Aadhaar enabled payment system for cash withdrawal, balance inquiry, and fund transfer using Aadhaar biometric authentication.",
    icon: "Fingerprint",
    category: "Banking",
    details: [
      "Cash withdrawal using Aadhaar",
      "Balance enquiry",
      "Mini statement",
      "Fund transfer",
      "Biometric authentication"
    ],
    price: "Starting ₹10",
    timeline: "Instant"
  },
  {
    id: "aadhaar-pay",
    title: "Aadhaar Pay",
    description: "Merchant payment service using Aadhaar biometric authentication. No card or PIN required.",
    icon: "Fingerprint",
    category: "Banking",
    details: [
      "Merchant payment via Aadhaar",
      "No card or PIN needed",
      "Biometric authentication",
      "Instant settlement",
      "Available 24x7"
    ],
    price: "Free",
    timeline: "Instant"
  },
  {
    id: "cash-deposit",
    title: "Cash Deposit",
    description: "Cash deposit services for various bank accounts through specialized banking correspondent channels.",
    icon: "Landmark",
    category: "Banking",
    details: [
      "Cash deposit to any bank account",
      "Mini bank statement",
      "Instant receipt",
      "Deposit tracking",
      "Multiple bank support"
    ],
    price: "Starting ₹10",
    timeline: "Instant"
  },
  {
    id: "account-opening",
    title: "Account Opening",
    description: "Assistance in opening savings accounts with partner banks including FINO, Airtel, and other payments banks.",
    icon: "Building2",
    category: "Banking",
    details: [
      "Savings account opening",
      "Zero balance account",
      "KYC verification",
      "Debit card issuance",
      "Mobile banking activation"
    ],
    price: "Free",
    timeline: "Same day"
  },
  {
    id: "money-transfer",
    title: "Money Transfer",
    description: "Domestic and international money transfer services through authorized channels including IMPS, NEFT, and RTGS.",
    icon: "ArrowLeftRight",
    category: "Banking",
    details: [
      "IMPS fund transfer",
      "NEFT & RTGS",
      "DMT (Domestic Money Transfer)",
      "International money transfer",
      "AEPS cash transfer"
    ],
    price: "Starting ₹10",
    timeline: "Instant"
  },
  {
    id: "loan-apply",
    title: "Loan Apply",
    description: "Assistance in applying for personal loans, business loans, and government scheme loans with minimal documentation.",
    icon: "Wallet",
    category: "Banking",
    details: [
      "Personal loan application",
      "Business loan",
      "Government scheme loan",
      "Documentation assistance",
      "Eligibility check"
    ],
    price: "Service charge ₹99",
    timeline: "3-7 days"
  },
  {
    id: "credit-card-apply",
    title: "Credit Card Apply",
    description: "Credit card application assistance with multiple bank options. Best suited cards based on your profile.",
    icon: "CreditCard",
    category: "Banking",
    details: [
      "Credit card application",
      "Multiple bank options",
      "Profile-based recommendation",
      "Documentation support",
      "Track application status"
    ],
    price: "Service charge ₹99",
    timeline: "5-10 days"
  },
  {
    id: "loan-repayment",
    title: "Loan Repayment",
    description: "Loan EMI repayment and loan closure services for multiple banks and NBFCs.",
    icon: "ArrowLeftRight",
    category: "Banking",
    details: [
      "Loan EMI payment",
      "Loan closure payment",
      "Multiple bank support",
      "Instant receipt",
      "Payment tracking"
    ],
    price: "Starting ₹10",
    timeline: "Instant"
  },
  {
    id: "csp-kiosk",
    title: "CSP Kiosk Banking",
    description: "Customer Service Point kiosk banking services for rural banking including all basic banking transactions.",
    icon: "Landmark",
    category: "Banking",
    details: [
      "CSP banking services",
      "Account opening",
      "Cash deposit & withdrawal",
      "Fund transfer",
      "Statement printing"
    ],
    price: "As per bank norms",
    timeline: "Instant"
  },
  {
    id: "micro-atm",
    title: "Micro ATM",
    description: "Micro ATM services for cash withdrawal, balance enquiry, and mini statements using debit card or Aadhaar.",
    icon: "Building2",
    category: "Banking",
    details: [
      "Cash withdrawal (debit card)",
      "Cash withdrawal (Aadhaar)",
      "Balance enquiry",
      "Mini statement",
      "PIN change"
    ],
    price: "Starting ₹10",
    timeline: "Instant"
  },

  // ── Recharge & Bill Payments ──
  {
    id: "mobile-recharge",
    title: "Mobile Recharge",
    description: "Prepaid mobile recharge and postpaid bill payment for all telecom operators at best rates.",
    icon: "Smartphone",
    category: "Recharge",
    details: [
      "Prepaid mobile recharge",
      "Postpaid bill payment",
      "All operators supported",
      "Special recharge plans",
      "International roaming packs"
    ],
    price: "Free service",
    timeline: "Instant"
  },
  {
    id: "dth-recharge",
    title: "DTH Recharge",
    description: "DTH recharge and subscription renewal for all DTH providers including Tata Play, Airtel, Dish TV, and more.",
    icon: "Tv",
    category: "Recharge",
    details: [
      "Tata Play recharge",
      "Airtel DTH",
      "Dish TV",
      "Videocon d2h",
      "SUN Direct"
    ],
    price: "Free service",
    timeline: "Instant"
  },
  {
    id: "electricity-bill",
    title: "Electricity Bill",
    description: "Electricity bill payment for all state and private electricity boards with instant confirmation.",
    icon: "Zap",
    category: "Recharge",
    details: [
      "Electricity bill payment",
      "All state boards supported",
      "Private discoms",
      "Instant confirmation",
      "Payment history"
    ],
    price: "Free service",
    timeline: "Instant"
  },
  {
    id: "water-bill",
    title: "Water Bill",
    description: "Water bill payment for municipal corporations and water supply boards across India.",
    icon: "Droplets",
    category: "Recharge",
    details: [
      "Water bill payment",
      "Municipal corporation support",
      "Water board payments",
      "Instant receipt",
      "Multiple city support"
    ],
    price: "Free service",
    timeline: "Instant"
  },
  {
    id: "gas-bill",
    title: "Gas Bill",
    description: "LPG gas cylinder booking and bill payment for all Gas agencies including HP, Bharat, Indane.",
    icon: "Flame",
    category: "Recharge",
    details: [
      "HP Gas bill payment",
      "Bharat Gas",
      "Indane Gas",
      "Cylinder booking",
      "Subsidy check"
    ],
    price: "Free service",
    timeline: "Instant"
  },
  {
    id: "insurance",
    title: "Insurance Payment",
    description: "Life and general insurance premium payment for all major insurance companies.",
    icon: "Shield",
    category: "Recharge",
    details: [
      "Life insurance premium",
      "Health insurance",
      "Motor insurance",
      "General insurance",
      "LIC premium payment"
    ],
    price: "Free service",
    timeline: "Instant"
  },
  {
    id: "landline-bill",
    title: "Landline Bill",
    description: "Landline and broadband bill payment for BSNL, Airtel, Jio, and other service providers.",
    icon: "Phone",
    category: "Recharge",
    details: [
      "BSNL landline bill",
      "Airtel broadband",
      "Jio fiber",
      "MTNL bill",
      "Broadband plan renewal"
    ],
    price: "Free service",
    timeline: "Instant"
  },
  {
    id: "credit-card-bill",
    title: "Credit Card Bill",
    description: "Credit card bill payment for all major banks with instant confirmation and receipt.",
    icon: "CreditCard",
    category: "Recharge",
    details: [
      "Credit card bill payment",
      "All major banks",
      "Minimum due payment",
      "Full payment",
      "Instant confirmation"
    ],
    price: "Free service",
    timeline: "Instant"
  },
  {
    id: "lic-bill",
    title: "LIC Bill Payment",
    description: "LIC premium payment for all policy types with instant credit and payment receipt.",
    icon: "Shield",
    category: "Recharge",
    details: [
      "LIC premium payment",
      "All policy types",
      "Single & regular premium",
      "Premium receipt",
      "Policy status check"
    ],
    price: "Free service",
    timeline: "Instant"
  },
  {
    id: "fastag",
    title: "FASTag",
    description: "FASTag recharge, issuance, and balance enquiry for electronic toll collection on national highways.",
    icon: "Car",
    category: "Recharge",
    details: [
      "FASTag recharge",
      "New FASTag issuance",
      "Balance enquiry",
      "Transaction history",
      "Vehicle linking"
    ],
    price: "Free service",
    timeline: "Instant"
  },

  // ── Government Services ──
  {
    id: "aadhaar-udyog",
    title: "Aadhaar Udyog",
    description: "Udyam registration for MSMEs using Aadhaar. Essential for small business registration and government benefits.",
    icon: "FileText",
    category: "Government",
    details: [
      "New Udyam registration",
      "Aadhaar-based registration",
      "MSME certificate",
      "Registration update",
      "Udyam certificate print"
    ],
    price: "Starting ₹199",
    timeline: "1-2 days"
  },
  {
    id: "aadhaar-update",
    title: "Aadhaar Update",
    description: "Aadhaar demographic and biometric updates including name, address, DOB, mobile, and email changes.",
    icon: "Fingerprint",
    category: "Government",
    details: [
      "Name correction",
      "Address update",
      "Date of birth correction",
      "Mobile number update",
      "Email update",
      "Biometric update"
    ],
    price: "Starting ₹50",
    timeline: "Same day"
  },
  {
    id: "pan-nsdl",
    title: "PAN NSDL",
    description: "PAN card application through NSDL portal for new PAN, correction, and reprint services.",
    icon: "CreditCard",
    category: "Government",
    details: [
      "New PAN (NSDL)",
      "PAN correction",
      "PAN reprint",
      "e-PAN generation",
      "PAN verification"
    ],
    price: "Starting ₹99",
    timeline: "24-48 hours"
  },
  {
    id: "pan-uti",
    title: "PAN UTI",
    description: "PAN card application through UTIISL portal. Alternative channel for PAN card services.",
    icon: "CreditCard",
    category: "Government",
    details: [
      "New PAN (UTI)",
      "PAN correction",
      "PAN reprint",
      "e-PAN generation",
      "PAN verification"
    ],
    price: "Starting ₹99",
    timeline: "24-48 hours"
  },
  {
    id: "driving-licence",
    title: "Driving Licence",
    description: "Learner's license and permanent driving license application assistance including test preparation.",
    icon: "Car",
    category: "Government",
    details: [
      "Learner's license",
      "Permanent driving license",
      "License renewal",
      "Duplicate license",
      "Address change",
      "International driving permit"
    ],
    price: "Starting ₹199",
    timeline: "7-30 days"
  },
  {
    id: "voter-id",
    title: "Voter ID",
    description: "New voter registration, EPIC card correction, duplicate issuance, and voter list enrollment services.",
    icon: "Vote",
    category: "Government",
    details: [
      "New voter registration",
      "EPIC card correction",
      "Duplicate EPIC card",
      "Address change",
      "Photo correction",
      "Voter list enrollment"
    ],
    price: "Starting ₹50",
    timeline: "Same day"
  },
  {
    id: "death-certificate",
    title: "Death Certificate",
    description: "Death certificate application and registration services through municipal or e-District portal.",
    icon: "FileWarning",
    category: "Government",
    details: [
      "Death registration",
      "Death certificate application",
      "Name correction",
      "Duplicate certificate",
      "e-District portal service"
    ],
    price: "Starting ₹100",
    timeline: "7-15 days"
  },
  {
    id: "disability-certificate",
    title: "Disability Certificate",
    description: "Disability certificate application assistance for persons with disabilities as per government guidelines.",
    icon: "Heart",
    category: "Government",
    details: [
      "New disability certificate",
      "Renewal of certificate",
      "Medical board assessment",
      "Documentation support",
      "Government scheme linkage"
    ],
    price: "Starting ₹100",
    timeline: "15-30 days"
  },
  {
    id: "income-certificate",
    title: "Income Certificate",
    description: "Income certificate application for government schemes, education, and welfare benefits.",
    icon: "FileText",
    category: "Government",
    details: [
      "Income certificate application",
      "Below poverty line (BPL)",
      "Annual income certificate",
      "Tehsildar verification",
      "e-District portal service"
    ],
    price: "Starting ₹100",
    timeline: "7-15 days"
  },
  {
    id: "domicile-certificate",
    title: "Domicile Certificate",
    description: "Domicile/residence certificate application for state government benefits and educational quotas.",
    icon: "MapPin",
    category: "Government",
    details: [
      "Domicile certificate",
      "Residence certificate",
      "State quota benefits",
      "Educational benefits",
      "e-District portal"
    ],
    price: "Starting ₹100",
    timeline: "7-15 days"
  },
  {
    id: "eshram-card",
    title: "E-Shram Card",
    description: "E-Shram card registration for unorganized workers. Government registration for social security benefits.",
    icon: "UserCheck",
    category: "Government",
    details: [
      "E-Shram card registration",
      "Unorganized worker registration",
      "Social security linkage",
      "Card print",
      "Scheme benefits"
    ],
    price: "Free",
    timeline: "Same day"
  },
  {
    id: "aadhaar-center-apply",
    title: "Aadhaar Center Apply",
    description: "New Aadhaar enrollment center application. Set up your own Aadhaar enrollment center.",
    icon: "Building2",
    category: "Government",
    details: [
      "Aadhaar center enrollment",
      "Enrollment agency application",
      "Required documentation",
      "Training guidance",
      "Setup assistance"
    ],
    price: "Starting ₹499",
    timeline: "7-30 days"
  },
  {
    id: "passport-apply",
    title: "Passport Apply",
    description: "Complete passport application assistance including form filling, document verification, and appointment booking.",
    icon: "BookOpen",
    category: "Government",
    details: [
      "New passport application",
      "Passport renewal",
      "Tatkaal passport",
      "Document verification",
      "Appointment booking"
    ],
    price: "Starting ₹299",
    timeline: "3-7 days"
  },
  {
    id: "caste-certificate",
    title: "Caste Certificate",
    description: "Caste certificate application, renewal, and correction for all categories as per government norms.",
    icon: "ScrollText",
    category: "Government",
    details: [
      "New caste certificate",
      "SC/ST/OBC certificate",
      "Certificate renewal",
      "Name correction",
      "Validity verification"
    ],
    price: "Starting ₹100",
    timeline: "7-15 days"
  },
  {
    id: "pmjay",
    title: "PMJAY (Ayushman Bharat)",
    description: "Ayushman Bharat PMJAY card registration for eligible families. Free health insurance up to ₹5 lakh.",
    icon: "Heart",
    category: "Government",
    details: [
      "PMJAY card registration",
      "Eligibility check",
      "Ayushman card print",
      "Hospital empanelment info",
      "Benefit tracking"
    ],
    price: "Free",
    timeline: "1-2 days"
  },
  {
    id: "labour-card",
    title: "Labour Card",
    description: "Building and construction worker labour card registration for government welfare schemes and benefits.",
    icon: "UserCheck",
    category: "Government",
    details: [
      "Labour card registration",
      "Construction worker card",
      "Welfare scheme benefits",
      "Renewal service",
      "Document assistance"
    ],
    price: "Starting ₹50",
    timeline: "7-15 days"
  },
  {
    id: "ration-card",
    title: "Ration Card",
    description: "New ration card application, member addition/deletion, renewal, and Aadhaar seeding for NFSA beneficiaries.",
    icon: "ShoppingBasket",
    category: "Government",
    details: [
      "New ration card",
      "Member add/delete",
      "Card renewal",
      "Aadhaar seeding",
      "e-KYC for ration card"
    ],
    price: "Starting ₹50",
    timeline: "15-30 days"
  },

  // ── Registration & Tax Filing ──
  {
    id: "gst-registration",
    title: "GST Registration",
    description: "GST registration for businesses, sole proprietors, and companies. Complete documentation and filing assistance.",
    icon: "FilePlus",
    category: "Registration",
    details: [
      "New GST registration",
      "GST certificate",
      "GSTIN application",
      "Documentation support",
      "Composition scheme registration"
    ],
    price: "Starting ₹499",
    timeline: "3-7 days"
  },
  {
    id: "one-person-company",
    title: "One Person Company",
    description: "One Person Company (OPC) registration. Perfect for solo entrepreneurs with limited liability protection.",
    icon: "Building2",
    category: "Registration",
    details: [
      "OPC registration",
      "DIN & DSC application",
      "MOA & AOA drafting",
      "Incorporation certificate",
      "PAN & TAN application"
    ],
    price: "Starting ₹2,999",
    timeline: "10-15 days"
  },
  {
    id: "private-limited",
    title: "Private Limited Registration",
    description: "Private limited company registration including DIN, DSC, MOA, AOA, and incorporation certificate.",
    icon: "Building2",
    category: "Registration",
    details: [
      "Company incorporation",
      "DIN & DSC for directors",
      "MOA & AOA drafting",
      "Certificate of incorporation",
      "PAN & TAN",
      "GST registration"
    ],
    price: "Starting ₹4,999",
    timeline: "10-15 days"
  },
  {
    id: "change-business-name",
    title: "Change Business Name",
    description: "Business name change for existing companies including name reservation, MOA amendment, and ROC filing.",
    icon: "RefreshCw",
    category: "Registration",
    details: [
      "Name change application",
      "MOA amendment",
      "AOA amendment",
      "ROC filing",
      "Updated certificate"
    ],
    price: "Starting ₹1,999",
    timeline: "10-15 days"
  },
  {
    id: "add-remove-partner",
    title: "Add/Remove Partner",
    description: "Partner addition or removal in partnership firms including deed amendment and registration update.",
    icon: "UserPlus",
    category: "Registration",
    details: [
      "Partner addition",
      "Partner removal",
      "Deed amendment",
      "Firm registration update",
      "PAN update"
    ],
    price: "Starting ₹999",
    timeline: "5-10 days"
  },
  {
    id: "gst-correction",
    title: "GST Correction",
    description: "GST registration correction including business details, address change, and partner/owner modifications.",
    icon: "Settings",
    category: "Registration",
    details: [
      "Business detail correction",
      "Address change in GST",
      "Partner addition/removal",
      "Bank account update",
      "GST certificate reissue"
    ],
    price: "Starting ₹299",
    timeline: "3-7 days"
  },
  {
    id: "section-8-company",
    title: "Section 8 Company",
    description: "Section 8 company registration for non-profit organizations, NGOs, and charitable trusts.",
    icon: "Heart",
    category: "Registration",
    details: [
      "Section 8 registration",
      "License under Section 8",
      "MOA & AOA for NPO",
      "Income tax exemption",
      "FCRA registration support"
    ],
    price: "Starting ₹3,999",
    timeline: "15-20 days"
  },
  {
    id: "income-tax-return",
    title: "Income Tax Return",
    description: "Income tax return filing for individuals, businesses, and professionals. Maximum refund guaranteed.",
    icon: "FileText",
    category: "Registration",
    details: [
      "ITR filing (individual)",
      "ITR for business",
      "ITR for professional",
      "TDS return filing",
      "Tax planning advice",
      "Maximum refund assistance"
    ],
    price: "Starting ₹299",
    timeline: "1-2 days"
  },
  {
    id: "gst-return",
    title: "GST Return",
    description: "GSTR-1, GSTR-3B, GSTR-9 annual return filing and reconciliation services for registered businesses.",
    icon: "Percent",
    category: "Registration",
    details: [
      "GSTR-1 filing",
      "GSTR-3B filing",
      "GSTR-9 annual return",
      "GSTR-9C reconciliation",
      "Late fee calculation"
    ],
    price: "Starting ₹499/month",
    timeline: "Monthly/quarterly"
  },
  {
    id: "fssai",
    title: "FSSAI Registration",
    description: "Food Safety and Standards Authority of India registration for food businesses, restaurants, and food manufacturers.",
    icon: "ClipboardCheck",
    category: "Registration",
    details: [
      "FSSAI basic registration",
      "FSSAI state license",
      "FSSAI central license",
      "Renewal of license",
      "Food safety compliance"
    ],
    price: "Starting ₹999",
    timeline: "7-15 days"
  },
  {
    id: "tds-return",
    title: "TDS Return",
    description: "TDS return filing for employers, businesses, and deductors. Quarterly TDS return preparation and filing.",
    icon: "Percent",
    category: "Registration",
    details: [
      "TDS return preparation",
      "Form 24Q, 26Q, 27Q",
      "TDS certificate generation",
      "Form 16/16A issuance",
      "TDS correction"
    ],
    price: "Starting ₹299/quarter",
    timeline: "Quarterly"
  },
  {
    id: "tan-registration",
    title: "TAN Registration",
    description: "Tax Deduction Account Number (TAN) registration for businesses required to deduct TDS.",
    icon: "FilePlus",
    category: "Registration",
    details: [
      "New TAN application",
      "TAN correction",
      "Duplicate TAN",
      "TAN verification",
      "TDS compliance support"
    ],
    price: "Starting ₹199",
    timeline: "1-2 days"
  },

  // ── Travel Services ──
  {
    id: "bus-booking",
    title: "Bus Booking",
    description: "Bus ticket booking for intercity and interstate routes with multiple operator options and seat selection.",
    icon: "Bus",
    category: "Travel",
    details: [
      "Intercity bus booking",
      "Interstate bus booking",
      "AC & non-AC options",
      "Sleeper & seater",
      "Seat selection",
      "Cancellation support"
    ],
    price: "Free service",
    timeline: "Instant"
  },
  {
    id: "hotel-booking",
    title: "Hotel Booking",
    description: "Hotel room booking across India for all budgets. Budget stays to premium hotels with best rates.",
    icon: "Hotel",
    category: "Travel",
    details: [
      "Hotel room booking",
      "Budget & premium hotels",
      "Best rate guarantee",
      "Free cancellation",
      "Pay at hotel option"
    ],
    price: "Free service",
    timeline: "Instant"
  },
  {
    id: "flight-booking",
    title: "Flight Booking",
    description: "Domestic and international flight ticket booking with best fare comparison and instant confirmation.",
    icon: "Plane",
    category: "Travel",
    details: [
      "Domestic flight booking",
      "International flights",
      "Fare comparison",
      "Instant confirmation",
      "Cancellation & reschedule",
      "Web check-in support"
    ],
    price: "Free service",
    timeline: "Instant"
  },
  {
    id: "train-booking",
    title: "Train Booking",
    description: "Indian Railway train ticket booking including IRCTC registration, Tatkal, and premium tatkal services.",
    icon: "Train",
    category: "Travel",
    details: [
      "Train ticket booking",
      "IRCTC registration",
      "Tatkal booking",
      "Premium tatkal",
      "Cancellation & refund",
      "PNR status check"
    ],
    price: "Starting ₹20",
    timeline: "Instant"
  },

  // ── Retained legacy services ──
  {
    id: "pf-works",
    title: "PF Works (EPFO Services)",
    description: "PF transfer, withdrawal, UAN activation, KYC update, and member profile management through EPFO portal.",
    icon: "Shield",
    category: "Financial",
    details: [
      "UAN activation & generation",
      "PF transfer (Form 13)",
      "PF withdrawal (Form 19)",
      "Pension claim (Form 10C/10D)",
      "KYC update in EPFO",
      "PF balance check",
      "EPS pension scheme enrollment"
    ],
    price: "Starting ₹199",
    timeline: "2-15 days"
  },
  {
    id: "ats-resume",
    title: "ATS Resume Making",
    description: "Professional ATS-compliant resume creation with keyword optimization, modern templates, and job-specific tailoring.",
    icon: "FileText",
    category: "Career",
    details: [
      "ATS-friendly resume creation",
      "Keyword optimization",
      "Modern templates",
      "Cover letter writing",
      "LinkedIn profile optimization",
      "Multiple format exports"
    ],
    price: "Starting ₹199",
    timeline: "24-48 hours"
  },
]

export const servicesByCategory: Record<string, ServiceItem[]> = {
  "Banking": cyberServices.filter(s => s.category === "Banking"),
  "Recharge": cyberServices.filter(s => s.category === "Recharge"),
  "Government": cyberServices.filter(s => s.category === "Government"),
  "Registration": cyberServices.filter(s => s.category === "Registration"),
  "Travel": cyberServices.filter(s => s.category === "Travel"),
  "Financial": cyberServices.filter(s => s.category === "Financial"),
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
    question: "What banking services do you offer?",
    answer: "We offer a full range of banking services including AePS cash withdrawal, Aadhaar Pay, Money Transfer (IMPS/NEFT/RTGS), Cash Deposit, Account Opening, Loan Apply, Credit Card Apply, CSP Kiosk Banking, Micro ATM, and Loan Repayment services. All transactions are secure and processed through authorized banking channels."
  },
  {
    question: "Which bill payments can I make at your center?",
    answer: "You can pay Mobile Recharge, DTH Recharge, Electricity Bill, Water Bill, Gas Bill, Insurance Premium, Landline Bill, Credit Card Bill, LIC Premium, and FASTag recharge. Payments are instant with immediate confirmation receipt."
  },
  {
    question: "What government services do you provide?",
    answer: "We provide Aadhaar enrollment & update, PAN Card (NSDL & UTI), Driving Licence, Voter ID, Passport, Caste Certificate, Income Certificate, Domicile Certificate, Death Certificate, Disability Certificate, E-Shram Card, Labour Card, Ration Card, PMJAY Ayushman Card, and Udyam Aadhaar registration. We are authorized CSC VLE and E-District Kendra Prabhari."
  },
  {
    question: "Do you help with company registration and tax filing?",
    answer: "Yes, we provide complete business registration services including GST Registration, One Person Company, Private Limited Registration, Section 8 Company, Partnership Firm, and business name change. We also file Income Tax Returns, GST Returns, TDS Returns, and help with FSSAI registration."
  },
  {
    question: "Can I book travel tickets at your center?",
    answer: "Absolutely! We offer bus, train, flight, and hotel booking services. We also provide IRCTC registration and Tatkal train ticket booking assistance. All bookings are confirmed instantly."
  },
  {
    question: "What is AePS and how does it work?",
    answer: "AePS (Aadhaar enabled Payment System) allows you to withdraw cash, check balance, and transfer funds using just your Aadhaar number and fingerprint biometric authentication. No debit card or PIN is needed. Visit our center with your Aadhaar for instant cash withdrawal."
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
