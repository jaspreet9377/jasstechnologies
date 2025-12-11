
import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface ServicePageCTAProps {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonLink?: string;
}

const ServicePageCTA: React.FC<ServicePageCTAProps> = ({
  title = "Ready to Transform Your Business?",
  description = "Contact us today to discuss your project and discover how our services can help your business grow.",
  buttonText = "Get Started",
  buttonLink = "/contact"
}) => {
  return (
    <div className="bg-gradient-to-r from-blue-900 to-purple-900 py-16">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h2 className="text-3xl font-bold mb-6 text-white">{title}</h2>
        <p className="text-white/90 mb-8 max-w-2xl mx-auto">
          {description}
        </p>
        <Button asChild className="bg-white text-blue-900 hover:bg-gray-100">
          <Link to={buttonLink}>{buttonText}</Link>
        </Button>
      </div>
    </div>
  );
};

export default ServicePageCTA;
