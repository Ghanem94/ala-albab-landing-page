'use client';

import { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import WhyUsSection from '@/components/WhyUsSection';
import ReviewsSection from '@/components/ReviewsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import FloatingWhatsAppButton from '@/components/FloatingWhatsAppButton';
import { ar } from '@/lib/translations/ar';
import { en } from '@/lib/translations/en';

export default function Home() {
  const [currentLang, setCurrentLang] = useState<'ar' | 'en'>('ar');
  const [isRTL, setIsRTL] = useState(true);

  const translations = currentLang === 'ar' ? ar : en;

  useEffect(() => {
    // Update HTML attributes when language changes
    const html = document.documentElement;
    html.lang = currentLang;
    html.dir = isRTL ? 'rtl' : 'ltr';
  }, [currentLang, isRTL]);

  const handleLanguageChange = (lang: 'ar' | 'en') => {
    setCurrentLang(lang);
    setIsRTL(lang === 'ar');
  };

  return (
    <>
      {/* Navigation with Language Switcher */}
      <Navigation
        isRTL={isRTL}
        currentLang={currentLang}
        onLanguageChange={handleLanguageChange}
      />

      {/* Floating WhatsApp Button */}
      <FloatingWhatsAppButton isRTL={isRTL} />

      {/* Main Content */}
      <main>
        <HeroSection t={translations} isRTL={isRTL} />
        <ServicesSection t={translations} isRTL={isRTL} />
        <WhyUsSection t={translations} isRTL={isRTL} />
        <ReviewsSection t={translations} isRTL={isRTL} />
        <ContactSection t={translations} isRTL={isRTL} />
        <Footer t={translations} isRTL={isRTL} />
      </main>
    </>
  );
}
