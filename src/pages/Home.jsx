import React from "react";

import Hero from "../components/Hero";
import OurStrength from "../components/OurStrength";
import CountsSection from "../components/CountsSection";
import ServicesSection from "../components/ServiceSection";
import TechSection from "../components/TechSection";
import Footer from "../components/Footer";
import ReasonsWhySection from "../components/ReasonsWhySection";
import IndustriesSection from "../components/IndustriesSection";
import AwardsSection from "../components/AwardsSection";
import ClientSlider from "../components/ClientSlider";
import FAQSection from "../components/FAQ";
import SEO from "../components/SEO";
import { faqContent } from "../data/faqContent";

const Home = () => {
  return (
    <>
      {/* SEO Meta Tags Start*/}
      <SEO
        title="Shilsha Technologies | ShilshaTech | Software Development & AI Solutions"
        description="Shilsha Technologies delivers innovative web development, mobile apps, AI solutions, and custom software to help businesses grow digitally."
        keywords="software development company, development company software, best software development company, software developing company, custom software development company, offshore software development company, software product development company, software development outsourcing company, software development services company, ecommerce software development company, software development startup company, custom software product development company, outsourced software development company, offshore outsourcing software development company, full cycle software development company, custom software application development company, cloud software development company, company software development, software company development, software developers company, software development consulting company, supply chain software development company, software development services companies, startup software development company, custom software development services company"
        canonical="https://www.shilshatech.com/"
        faqItems={faqContent}
      />
      {/* SEO Meta Tags end */}

      <main
        className="
        min-h-screen
        overflow-x-hidden
        bg-slate-50
        text-slate-900
        dark:bg-[#050b14]
        dark:text-white
      "
      >
        <Hero />
        <OurStrength />
        <CountsSection />
        <ServicesSection />
        <TechSection />
        <ReasonsWhySection />
        <IndustriesSection />
        <AwardsSection />
        <ClientSlider />
        <FAQSection />
        <Footer />
      </main>
    </>
  );
};

export default React.memo(Home);
