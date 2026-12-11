import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import ProjectsHubSection from '@/components/ProjectsHubSection';
import ReelsSection from '@/components/ReelsSection';
import CTASection from '@/components/CTASection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-jakarta">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <ProjectsHubSection />
      <ReelsSection />
      <CTASection />
      <ContactSection />
      <Footer />
    </main>
  );
}
