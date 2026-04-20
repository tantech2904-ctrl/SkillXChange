// app/page.tsx
"use client";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Features from "@/components/Features";
import WhyChooseUs from "@/components/WhyChooseUs";
import DemoSection from "@/components/DemoSection";
import Testimonials from "@/components/Testimonials";
import CallToAction from "@/components/CallToAction";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Header />
      <Hero />
      <HowItWorks />
      <Features />
      <WhyChooseUs />
      <DemoSection />
      <Testimonials />
      <CallToAction />
      <Contact />
      <Footer />
    </main>
  );
}