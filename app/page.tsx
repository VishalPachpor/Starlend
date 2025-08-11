import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import LoanInterface from "@/components/loan-interface";
import FeaturesSection from "@/components/features-section";
import FAQSection from "@/components/faq-section";
import Footer from "@/components/footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <LoanInterface />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
}
