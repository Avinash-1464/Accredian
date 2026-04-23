import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Partners from "@/components/Partners";
import DomainExpertise from "@/components/DomainExpertise";
import CourseSegmentation from "@/components/CourseSegmentation";
import StrategicSkills from "@/components/StrategicSkills";
import CATFramework from "@/components/CATFramework";
import DeliverResults from "@/components/DeliverResults";
import FAQ from "@/components/FAQ";
import Testimonials from "@/components/Testimonials";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <Hero />
      <Stats />
      <Partners />
      <DomainExpertise />
      <CourseSegmentation />
      <StrategicSkills />
      <CATFramework />
      <DeliverResults />
      <FAQ />
      <Testimonials />
      <CTASection />
      <Footer />
    </>
  );
}
