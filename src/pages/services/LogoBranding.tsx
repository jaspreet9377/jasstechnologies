import React from "react";
import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import Footer from "@/components/Footer";
import { Palette, Eye, Brush, Zap, Users, Shield, Check, ArrowRight } from "lucide-react";
import SEOHead from "@/components/SEO/SEOHead";
import { serviceSchema, organizationSchema } from "@/utils/structuredData";
import { QuoteForm } from "@/components/QuoteForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const LogoBranding: React.FC = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Logo Design Company | Brand Identity Services USA, UK, Australia"
        description="Create powerful brand identity with professional logo design and branding services. Custom logos, brand guidelines, and complete visual identity solutions. Serving USA, UK, Canada, Australia, UAE & India."
        keywords="logo design company USA, brand identity Australia, corporate branding Canada, brand strategy UK, business logo design India, visual branding UAE, logo designer, professional branding, brand guidelines, logo creation, custom logo design"
        canonicalUrl="https://jasstechnologies.com/services/logo-branding"
        ogTitle="Logo Design Company - Professional Brand Identity | Jass Technologies"
        ogDescription="Expert logo design and branding services. Custom logos, brand guidelines & visual identity. Serving USA, UK, Canada, Australia, UAE & India."
        structuredData={[
          organizationSchema,
          serviceSchema({
            name: "Logo & Branding Services",
            description: "Professional logo design and brand identity services including custom logos, brand guidelines and visual identity for businesses in USA, UK, Canada, Australia, UAE & India",
            url: "https://jasstechnologies.com/services/logo-branding",
            category: "Logo & Branding"
          })
        ]}
      />
      
      <Navbar />
      <Breadcrumbs />
      
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-24 pb-20">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent"></div>
          <div className="relative container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                  Professional 
                  <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent"> Logo Design</span> & Branding
                </h1>
                <p className="text-xl text-muted-foreground">
                  Create memorable brand identities that connect with your audience and elevate your business to new heights.
                </p>
                
                <QuoteForm buttonClassName="bg-primary hover:bg-primary/90 text-primary-foreground" showIcon={true} />
              </div>
              
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1559028012-481c04fa702d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1336&q=80" 
                  alt="Professional logo design and branding services for businesses worldwide" 
                  className="w-full h-auto object-cover rounded-3xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </section>
      
        {/* Services Overview */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Core Services</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                We deliver compelling visual identities using modern design principles and brand strategy.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  icon: <Palette className="h-8 w-8" />,
                  title: "Custom Logo Design",
                  description: "Distinctive logos that embody your brand values and create lasting impressions."
                },
                {
                  icon: <Eye className="h-8 w-8" />,
                  title: "Brand Identity Systems",
                  description: "Comprehensive visual systems that work seamlessly across all touchpoints."
                },
                {
                  icon: <Brush className="h-8 w-8" />,
                  title: "Brand Guidelines",
                  description: "Detailed style guides ensuring consistent brand application everywhere."
                },
                {
                  icon: <Zap className="h-8 w-8" />,
                  title: "Brand Strategy",
                  description: "Strategic positioning that differentiates your brand in the marketplace."
                }
              ].map((service, index) => (
                <Card key={index} className="hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-lg bg-primary/10 text-primary">
                        {service.icon}
                      </div>
                      <CardTitle className="text-xl">{service.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      
        {/* Design Tools */}
        <section className="py-20 bg-muted/30 overflow-hidden">
          <div className="container mx-auto px-4 mb-12">
            <div className="text-center">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Professional Design Tools</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                We use industry-leading tools to create stunning brand identities that stand out.
              </p>
            </div>
          </div>
          
          {/* First Row - Left to Right */}
          <div className="mb-8">
            <div className="flex animate-[slide-left_30s_linear_infinite] space-x-12">
              {[
                { name: "Adobe Illustrator", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-line.svg" },
                { name: "Adobe Photoshop", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-line.svg" },
                { name: "Figma", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
                { name: "Sketch", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sketch/sketch-original.svg" },
                { name: "InVision", logo: "https://www.vectorlogo.zone/logos/invisionapp/invisionapp-icon.svg" },
                { name: "Adobe Illustrator", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-line.svg" },
                { name: "Adobe Photoshop", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-line.svg" }
              ].map((tool, index) => (
                <div key={index} className="flex-shrink-0 flex items-center bg-background rounded-lg px-6 py-4 min-w-[200px] shadow-sm">
                  <img src={tool.logo} alt={tool.name} className="h-8 w-8 mr-3" />
                  <span className="font-semibold text-foreground">{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Second Row - Right to Left */}
          <div>
            <div className="flex animate-[slide-right_30s_linear_infinite] space-x-12">
              {[
                { name: "Canva Pro", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg" },
                { name: "FontAwesome", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fontawesome/fontawesome-original.svg" },
                { name: "Canva Pro", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg" },
                { name: "FontAwesome", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fontawesome/fontawesome-original.svg" }
              ].map((tool, index) => (
                <div key={index} className="flex-shrink-0 flex items-center bg-muted rounded-lg px-6 py-4 min-w-[200px]">
                  <img src={tool.logo} alt={tool.name} className="h-8 w-8 mr-3" />
                  <span className="font-semibold text-muted-foreground">{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Branding Process */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Branding Process</h2>
                <p className="text-xl text-muted-foreground mb-6">
                  We follow a strategic approach that ensures your brand resonates with your audience and achieves your business goals.
                </p>
                <img 
                  src="https://images.unsplash.com/photo-1542744094-3a31f272c490?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Brand design process" 
                  className="w-full rounded-lg shadow-lg"
                />
              </div>
              <div className="grid gap-6">
                {[
                  { 
                    icon: <Users className="h-6 w-6" />, 
                    title: "Brand Discovery", 
                    description: "Understanding your vision, values, and target audience."
                  },
                  { 
                    icon: <Palette className="h-6 w-6" />, 
                    title: "Creative Development", 
                    description: "Designing concepts that capture your brand essence."
                  },
                  { 
                    icon: <Eye className="h-6 w-6" />, 
                    title: "Refinement & Testing", 
                    description: "Perfecting designs based on feedback and testing."
                  },
                  { 
                    icon: <Shield className="h-6 w-6" />, 
                    title: "Brand Guidelines", 
                    description: "Complete style guide for consistent brand application."
                  }
                ].map((step, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                      {step.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                      <p className="text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl lg:text-4xl font-bold">Why Choose Our Branding Services?</h2>
                <p className="text-xl text-muted-foreground">
                  Partner with us for branding that creates lasting impressions and drives business growth.
                </p>
                
                <div className="space-y-4">
                  {[
                    { title: "Award-Winning Design Team", desc: "5+ years experience creating memorable brands" },
                    { title: "Strategic Brand Positioning", desc: "Research-driven approach to brand development" }, 
                    { title: "Complete Brand Systems", desc: "From logo to guidelines, everything you need" },
                    { title: "Unlimited Revisions", desc: "We work until you're completely satisfied" }
                  ].map((benefit, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                        <Check className="h-4 w-4 text-primary-foreground" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{benefit.title}</h3>
                        <p className="text-muted-foreground">{benefit.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Professional branding team" 
                  className="w-full rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-3xl mx-auto space-y-8">
              <h2 className="text-3xl lg:text-4xl font-bold">
                Ready to Build Your Brand Identity?
              </h2>
              <p className="text-xl opacity-90">
                Let's create a brand that tells your story and connects with your audience.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <QuoteForm buttonClassName="bg-primary-foreground text-primary hover:bg-primary-foreground/90" />
                <Button variant="outline" size="lg" className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  View Portfolio
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default LogoBranding;
