
import React from "react";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight, Star } from "lucide-react";

interface ServiceOverviewProps {
  servicesHeading: string;
  servicesDescription: string;
  services: string[];
  isAdmin?: boolean;
  onEdit?: (updates: {
    servicesHeading?: string,
    servicesDescription?: string,
    services?: string[]
  }) => void;
}

const ServiceOverview: React.FC<ServiceOverviewProps> = ({
  servicesHeading,
  servicesDescription,
  services,
  isAdmin = false,
  onEdit
}) => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            {isAdmin && onEdit && (
              <Button 
                onClick={() => {
                  const newHeading = prompt("Enter new heading:", servicesHeading);
                  const newDesc = prompt("Enter new description:", servicesDescription);
                  if (newHeading || newDesc) {
                    onEdit({
                      servicesHeading: newHeading || servicesHeading,
                      servicesDescription: newDesc || servicesDescription
                    });
                  }
                }}
                className="mb-4 bg-yellow-500 hover:bg-yellow-600 text-black"
                size="sm"
              >
                Edit Content
              </Button>
            )}
            <h2 className="text-3xl font-bold mb-6 text-gray-800 border-l-4 border-teal-600 pl-4">
              {servicesHeading}
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              {servicesDescription}
            </p>

            <div className="mb-6 bg-gray-50 p-6 rounded-lg shadow-sm">
              {isAdmin && onEdit && (
                <Button 
                  onClick={() => {
                    const servicesStr = prompt("Enter services (comma separated):", services.join(", "));
                    if (servicesStr) {
                      onEdit({
                        services: servicesStr.split(",").map((s: string) => s.trim())
                      });
                    }
                  }}
                  className="mb-4 bg-yellow-500 hover:bg-yellow-600 text-black"
                  size="sm"
                >
                  Edit Services
                </Button>
              )}
              <h4 className="font-semibold text-lg mb-3 text-teal-700">Our Services</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {services.map((service: string, index: number) => (
                  <li key={index} className="flex items-start">
                    <Check className="h-5 w-5 text-teal-600 mr-2 flex-shrink-0" />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="flex justify-center md:justify-start">
              <Button className="bg-teal-600 hover:bg-teal-700 flex items-center gap-2">
                Request Custom Solution <ArrowRight size={16} />
              </Button>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <div className="rounded-lg overflow-hidden shadow-2xl relative">
              <div className="absolute top-0 right-0 bg-teal-600 text-white px-4 py-1 rounded-bl-lg z-10 flex items-center gap-1">
                <Star size={16} fill="currentColor" /> Premium
              </div>
              <img
                src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6"
                alt="Web Development Process"
                className="w-full transform hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceOverview;
