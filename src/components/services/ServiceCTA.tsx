
import React from "react";
import { QuoteForm } from "@/components/QuoteForm";
import { Button } from "@/components/ui/button";

interface ServiceCTAProps {
  ctaHeading: string;
  ctaSubheading: string;
  isAdmin?: boolean;
  onEdit?: (updates: {
    ctaHeading?: string,
    ctaSubheading?: string
  }) => void;
}

const ServiceCTA: React.FC<ServiceCTAProps> = ({
  ctaHeading,
  ctaSubheading,
  isAdmin = false,
  onEdit
}) => {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-900 to-purple-900 text-white">
      <div className="container mx-auto px-4 text-center">
        {isAdmin && onEdit && (
          <Button 
            onClick={() => {
              const newHeading = prompt("Edit CTA heading:", ctaHeading);
              const newSubheading = prompt("Edit CTA subheading:", ctaSubheading);
              if (newHeading || newSubheading) {
                onEdit({
                  ctaHeading: newHeading || ctaHeading,
                  ctaSubheading: newSubheading || ctaSubheading
                });
              }
            }}
            className="mb-4 bg-yellow-500 hover:bg-yellow-600 text-black"
            size="sm"
          >
            Edit CTA Content
          </Button>
        )}
        <h2 className="text-3xl font-bold mb-6">{ctaHeading}</h2>
        <p className="text-lg mb-8 max-w-2xl mx-auto">
          {ctaSubheading}
        </p>
        <div className="max-w-md mx-auto">
          <QuoteForm buttonClassName="bg-teal-500 hover:bg-teal-600 text-white w-full" showIcon={true} />
        </div>
      </div>
    </section>
  );
};

export default ServiceCTA;
