
import React from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-background min-h-[90vh] flex items-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop" 
          alt="Digital technology background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/70"></div>
      </div>
      
      <div className="container mx-auto px-4 md:px-6 py-32 relative z-10">
        <div className="max-w-3xl">
          <div className="animate-fade-in space-y-8">
            <span className="inline-block py-2 px-4 text-sm font-semibold text-primary bg-primary/10 rounded-full backdrop-blur-sm">
              Innovative IT Solutions
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold leading-tight">
              Transforming Ideas Into <span className="text-primary">Digital Reality</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl">
              We help businesses grow by crafting cutting-edge digital solutions tailored to your unique needs and goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link to="/contact">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl">
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/portfolio">
                <Button size="lg" variant="outline" className="border-primary/30 hover:bg-primary/10 backdrop-blur-sm">
                  View Our Work
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
