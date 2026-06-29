"use client"

import FrameScroll from "@/components/FrameScroll"
import HeroSection from "@/components/HeroSection"
import ServicesSection from "@/components/ServicesSection"
import AboutSection from "@/components/AboutSection"
import TestimonialMarquee from "@/components/TestimonialMarquee"
import FAQSection from "@/components/FAQSection"
import ContactSection from "@/components/ContactSection"
import ThreeBackground from "@/components/ThreeBackground"

export default function Home() {
  return (
    <>
      <ThreeBackground />
      <FrameScroll />
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <TestimonialMarquee />
      <FAQSection />
      <ContactSection />
    </>
  )
}
