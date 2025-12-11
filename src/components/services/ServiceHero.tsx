
import React from "react";
import { QuoteForm } from "@/components/QuoteForm";

interface ServiceHeroProps {
  mainHeading: string;
  mainSubheading: string;
}

const ServiceHero: React.FC<ServiceHeroProps> = ({ 
  mainHeading, 
  mainSubheading
}) => {
  return (
    <section className="relative bg-gradient-to-r from-teal-600 to-cyan-600 text-white pt-32 pb-20">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            {mainHeading}
          </h1>
          <p className="text-lg text-teal-50 mb-8 max-w-2xl mx-auto">
            {mainSubheading}
          </p>
          <div className="max-w-md mx-auto">
            <QuoteForm buttonClassName="bg-white text-teal-600 hover:bg-gray-100 w-full" showIcon={true} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceHero;
