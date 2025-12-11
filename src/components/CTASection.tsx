
import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { QuoteForm } from "./QuoteForm";

const CTASection: React.FC = () => {
  return (
    <section className="py-20 bg-agency-dark text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your Business?</h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's discuss how our custom IT solutions can help you achieve your business goals and stay ahead of the competition.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <QuoteForm buttonText="Get a Free Consultation" buttonClassName="bg-agency-primary hover:bg-agency-secondary text-white" showIcon={true} />
            
            <Link to="/portfolio">
              <Button size="lg" variant="outline" className="border-white bg-white text-agency-dark hover:bg-gray-100 w-full sm:w-auto">
                View Our Portfolio
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
