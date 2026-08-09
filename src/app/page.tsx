import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/landing/Hero";
import { Discover } from "@/components/landing/Discover";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { CtaBand } from "@/components/landing/CtaBand";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Discover />
        <HowItWorks />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
