import React from "react";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { QuoteForm } from "@/components/QuoteForm";
import { useCart } from "@/hooks/useCart";
import { useNavigate } from "react-router-dom";
interface PricingTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  buttonText: string;
  popular?: boolean;
}
interface PricingSectionProps {
  title?: string;
  description?: string;
  pricingTiers?: PricingTier[];
  tiers?: PricingTier[]; // Add support for legacy "tiers" prop
}
const PricingSection: React.FC<PricingSectionProps> = ({
  title = "Our Pricing Plans",
  description = "Choose the perfect plan for your business needs",
  pricingTiers,
  tiers
}) => {
  const {
    addToCart
  } = useCart();
  const navigate = useNavigate();

  // Use pricingTiers if provided, otherwise use tiers (for backward compatibility)
  const tierItems = pricingTiers || tiers || [];
  const handleAddToCart = (tier: PricingTier) => {
    // Special case for Enterprise tier - we'll use the quote form
    if (tier.name === "Enterprise") {
      return;
    }
    addToCart({
      id: `tier-${tier.name.toLowerCase().replace(/\s+/g, '-')}`,
      name: `${tier.name} Plan`,
      price: tier.price,
      description: tier.description
    });
    navigate("/checkout");
  };
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">{title}</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">{description}</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {tierItems.map((tier, index) => (
            <div
              key={index}
              className={`relative p-8 rounded-2xl border-2 transition-all duration-300 hover:shadow-lg ${
                tier.popular
                  ? "border-primary bg-primary/5 shadow-lg"
                  : "border-border bg-card hover:border-primary/50"
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-foreground mb-2">{tier.name}</h3>
                <div className="text-4xl font-bold text-foreground mb-2">{tier.price}</div>
                <p className="text-muted-foreground">{tier.description}</p>
              </div>
              
              <ul className="space-y-4 mb-8">
                {tier.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-foreground">
                    <Check className="h-5 w-5 text-primary mr-3 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              {tier.name === "Enterprise" ? (
                <QuoteForm />
              ) : (
                <Button
                  onClick={() => handleAddToCart(tier)}
                  className={`w-full ${
                    tier.popular
                      ? "bg-primary hover:bg-primary/90"
                      : "bg-secondary hover:bg-secondary/90"
                  }`}
                >
                  {tier.buttonText}
                </Button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default PricingSection;