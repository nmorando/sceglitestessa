import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import AboutSection from "@/components/AboutSection";
import StoryCTASection from "@/components/StoryCTASection";
import VideoSection from "@/components/VideoSection";
import MethodSection from "@/components/MethodSection";
import IndependenceCodeSection from "@/components/IndependenceCodeSection";
import ProgramSection from "@/components/ProgramSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CourseSection from "@/components/CourseSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <AboutSection />
      <StoryCTASection />
      <VideoSection />
      <MethodSection />
      <IndependenceCodeSection />
      <ProgramSection />
      <TestimonialsSection />
      <CourseSection />
      <FAQSection />
      <ContactSection />
      <FinalCTA />
      <Footer />
    </div>
  );
};

export default Index;
