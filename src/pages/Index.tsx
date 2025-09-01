import { useEffect } from "react";
import ChromeHeader from "@/components/ChromeHeader";
import HeroSection from "@/components/HeroSection";
import FeatureSection from "@/components/FeatureSection";
import SecuritySection from "@/components/SecuritySection";
import ScrollImageSection from "@/components/ScrollImageSection";
import CustomizeSection from "@/components/CustomizeSection";
import ExtensionsSection from "@/components/ExtensionsSection";
import SafetySection from "@/components/SafetySection";
import CardSliderSection from "@/components/CardSliderSection";
import GoogleFeaturesSection from "@/components/GoogleFeaturesSection";
import QuestionSection from "@/components/QuestionSection";
import DownloadSection from "@/components/DownloadSection";
import ChromeFooter from "@/components/ChromeFooter";

const Index = () => {
  useEffect(() => {
    // Intersection Observer for scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in');
        }
      });
    }, observerOptions);

    // Observe all animatable elements
    const animatableElements = document.querySelectorAll('.animate-slide-up, .animate-scale-in');
    animatableElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <ChromeHeader />
      <main>
        <HeroSection />
        <FeatureSection />
        <SecuritySection />
        <ScrollImageSection />
        <CustomizeSection />
        <ExtensionsSection />
        <SafetySection />
        <CardSliderSection />
        <GoogleFeaturesSection />
        <QuestionSection />
        <DownloadSection />
      </main>
      <ChromeFooter />
    </div>
  );
};

export default Index;
