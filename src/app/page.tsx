import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { ProcessSection } from "@/components/ProcessSection";
import { OurWorkSection } from "@/components/OurWorkSection";
import { ProjectsGallery } from "@/components/ProjectsGallery";
import { CtaSection } from "@/components/CtaSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <ProcessSection />
      <OurWorkSection />
      <ProjectsGallery />
      <CtaSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}
