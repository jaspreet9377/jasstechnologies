import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServicesSection from "@/components/ServicesSection";
import StatsSection from "@/components/StatsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import HomePortfolioSection from "@/components/HomePortfolioSection";
import HomeBlogSection from "@/components/HomeBlogSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEO/SEOHead";
import { organizationSchema, websiteSchema, localBusinessSchema } from "@/utils/structuredData";
const Index: React.FC = () => {
  return <div className="min-h-screen">
      <SEOHead title="Top IT Agency | Web Development & SEO Services USA, UK, Canada, Australia" description="Award-winning IT agency offering professional web development, SEO services, mobile app development & digital marketing solutions. Serving businesses in USA, UK, Canada, Australia, UAE, Europe & India. Get a free quote today!" keywords="web development company USA, SEO agency Australia, mobile app development Canada, digital marketing UAE, IT services UK, website design India, ecommerce development, software development company, best SEO services, top web developers, web design agency, custom website development, responsive web design, React development, WordPress development, Shopify development, affordable web design, professional web developers" canonicalUrl="https://jasstechnologies.com/" ogTitle="Jass Technologies - Top IT Agency | Web Development & Digital Solutions" ogDescription="Professional IT services including web development, SEO, app development, and digital transformation. Trusted by clients in USA, UK, Canada, Australia, UAE & India." ogType="website" structuredData={[organizationSchema, websiteSchema, localBusinessSchema]} />
      <Navbar />
      <Hero />
      <ServicesSection />
      <StatsSection />
      <HomePortfolioSection />
      <TestimonialsSection />
      <HomeBlogSection />
      <CTASection />
      <Footer className="bg-neutral-900" />
    </div>;
};
export default Index;