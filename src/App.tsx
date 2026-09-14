import React, { useState, useEffect } from 'react';
import { Preloader } from './components/Preloader';
import { AmbientBackground } from './components/AmbientBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ExperienceSection } from './components/ExperienceSection';
import { PersonalizerStudio } from './components/PersonalizerStudio';
import { WhatWeCreate } from './components/WhatWeCreate';
import { TheFeel } from './components/TheFeel';
import { ProcessSection } from './components/ProcessSection';
import { WhyKayora } from './components/WhyKayora';
import { AboutSection } from './components/AboutSection';
import { PhilosophyBanner } from './components/PhilosophyBanner';
import { FoundingCohort } from './components/FoundingCohort';
import { SocialProof } from './components/SocialProof';
import { PricingPhilosophy } from './components/PricingPhilosophy';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  // Continuous ScrollSpy & Progress Tracking
  useEffect(() => {
    const sections = [
      'home',
      'experience',
      'what-we-create',
      'personalise',
      'founding-cohort',
      'why-kayora',
      'about',
      'pricing',
      'faq',
      'contact',
    ];

    const handleScroll = () => {
      // Calculate continuous 0-1 progress
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress(window.scrollY / totalScroll);
      }

      // Determine active section
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -70;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-luxury-900 text-paper-100 font-sans selection:bg-champagne-400/20 selection:text-champagne-200">
      {/* Luxury Brand Preloader with Orbital Tracking Line */}
      <Preloader />

      {/* Ambient Lighting & Canvas Particle Background */}
      <AmbientBackground />

      {/* Sticky Translucent Luxury Navbar with Continuous Active Section Tracker & Progress Bar */}
      <Navbar
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        onNavigate={scrollToSection}
        onOpenPersonalizer={() => scrollToSection('personalise')}
      />

      {/* Main Page Flow */}
      <main className="relative z-10">
        {/* Hero Section with Official KAYORA Artwork */}
        <Hero
          onPersonalizeClick={() => scrollToSection('personalise')}
          onExploreClick={() => scrollToSection('experience')}
        />

        {/* The KAYORA Experience & Scientific Conversion Proof */}
        <ExperienceSection />

        {/* What We Create - 7 Categories Spotlight */}
        <WhatWeCreate onSelectCategory={() => scrollToSection('personalise')} />

        {/* Live Interactive "Personalise Your Own Website" Studio Configurator */}
        <PersonalizerStudio />

        {/* The Inaugural Collection - Founding Client Cohort Program */}
        <FoundingCohort onReserveSlot={() => scrollToSection('personalise')} />

        {/* The Feel We Provide (5 Words Cinematic Showcase) */}
        <TheFeel />

        {/* 4-Step Process Timeline */}
        <ProcessSection />

        {/* Why KAYORA (6 Value Pillars) */}
        <WhyKayora />

        {/* Know Us Better (Story, Location & Official Brand Poster) */}
        <AboutSection />

        {/* Large Editorial Philosophy Banner */}
        <PhilosophyBanner />

        {/* Social Proof & Building First Collection Notice */}
        <SocialProof />

        {/* Pricing Positioning ("Premium doesn't have to mean overpriced") */}
        <PricingPhilosophy onQuoteClick={() => scrollToSection('personalise')} />

        {/* Expandable Luxury FAQ Accordion */}
        <FAQSection />

        {/* Contact & WhatsApp Conversation Section */}
        <ContactSection />

        {/* Full-Screen Final Cinematic CTA */}
        <FinalCTA onStartClick={() => scrollToSection('personalise')} />
      </main>

      {/* Minimal Luxury Footer */}
      <Footer />
    </div>
  );
};

export default App;
