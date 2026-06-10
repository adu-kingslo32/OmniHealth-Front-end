import React from 'react';
import Navbar          from '../components/Navbar';
import HeroSection     from '../components/HeroSection';
import AboutSection    from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import HospitalsSection from '../components/HospitalsSection';
import CTABanner       from '../components/CTABanner';
import Footer          from '../components/Footer';

export default function LandingPage() {
  return (
    <div className="font-body bg-offwhite text-navy overflow-x-hidden">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <HospitalsSection />
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}
