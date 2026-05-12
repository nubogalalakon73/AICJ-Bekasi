import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ValueProp from "../components/ValueProp";
import JenjangSection from "../components/JenjangSection";
import KeunggulanSection from "../components/KeunggulanSection";
import AIAssistantSection from "../components/AIAssistantSection";
import AlurPPDB from "../components/AlurPPDB";
import LeadForm from "../components/LeadForm";
import SchoolVisitSection from "../components/SchoolVisitSection";
import NurturingSection from "../components/NurturingSection";
import TestimoniSection from "../components/TestimoniSection";
import FAQSection from "../components/FAQSection";
import FinalCTA from "../components/FinalCTA";
import Footer from "../components/Footer";
import FloatingWhatsapp from "../components/FloatingWhatsapp";
import FloatingChatbot from "../components/FloatingChatbot";

export default function Landing() {
  return (
    <div className="bg-[#FDFBF7]" data-testid="landing-page">
      <Navbar />
      <main>
        <Hero />
        <ValueProp />
        <JenjangSection />
        <KeunggulanSection />
        <AIAssistantSection />
        <AlurPPDB />
        <LeadForm />
        <SchoolVisitSection />
        <NurturingSection />
        <TestimoniSection />
        <FAQSection />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsapp />
      <FloatingChatbot />
    </div>
  );
}
