
import React from "react";
import { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, icon: Icon }) => {
  return (
    <div className="bg-card p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 service-card h-full flex flex-col border border-border">
      <div className="w-16 h-16 flex items-center justify-center rounded-lg mb-6 bg-primary/10 service-icon">
        <Icon size={32} className="text-primary" />
      </div>
      <h3 className="text-xl font-bold mb-3 text-foreground">{title}</h3>
      <p className="text-muted-foreground mb-4 flex-grow">{description}</p>
      <Button variant="link" className="text-primary p-0 hover:text-primary/80 mt-auto">
        Learn More →
      </Button>
    </div>
  );
};

export default ServiceCard;
