import React from "react";
import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import Footer from "@/components/Footer";
import { PenTool, Image, Layout, Check, ArrowRight, Search, Brush, Rocket } from "lucide-react";
import SEOHead from "@/components/SEO/SEOHead";
import { serviceSchema, organizationSchema } from "@/utils/structuredData";
import { QuoteForm } from "@/components/QuoteForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const GraphicDesign = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Graphic Design Services | Professional Creative Design USA, UK, Australia"
        description="Transform your brand with our expert graphic design services. Logo design, branding, print materials, and digital graphics. Serving businesses in USA, UK, Canada, Australia, UAE & India."
        keywords="graphic design services USA, brand design Australia, marketing materials design Canada, social media graphics UK, packaging design India, corporate design UAE, logo design, print design, digital graphics, creative services, visual identity"
        canonicalUrl="https://jasstechnologies.com/services/graphic-design"
        ogTitle="Graphic Design Services - Professional Creative Design | Jass Technologies"
        ogDescription="Expert graphic design services including logo design, branding, print & digital graphics. Serving USA, UK, Canada, Australia, UAE & India."
        structuredData={[
          organizationSchema,
          serviceSchema({
            name: "Graphic Design Services",
            description: "Professional graphic design services including logo design, branding, print materials and digital graphics for businesses in USA, UK, Canada, Australia, UAE & India",
            url: "https://jasstechnologies.com/services/graphic-design",
            category: "Graphic Design"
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
                  <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent"> Graphic Design</span> Services
                </h1>
                <p className="text-xl text-muted-foreground">
                  Create stunning visual experiences that captivate your audience and strengthen your brand identity with professional design solutions.
                </p>
                
                <QuoteForm buttonClassName="bg-primary hover:bg-primary/90 text-primary-foreground" showIcon={true} />
              </div>
              
              <div className="relative">
                <img src="https://images.unsplash.com/photo-1561070791-2526d30994b5" alt="Professional graphic design services for businesses worldwide" className="w-full h-auto object-cover rounded-3xl shadow-2xl" />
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
                We create visually stunning graphics that communicate your message effectively and leave lasting impressions.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  icon: <Brush className="h-8 w-8" />,
                  title: "Logo & Brand Design",
                  description: "Create memorable logos and complete brand identity systems that represent your business."
                },
                {
                  icon: <Layout className="h-8 w-8" />,
                  title: "Print Design",
                  description: "Professional print materials including business cards, brochures, and marketing collateral."
                },
                {
                  icon: <Image className="h-8 w-8" />,
                  title: "Digital Graphics",
                  description: "Eye-catching social media graphics, web banners, and digital assets for online marketing."
                },
                {
                  icon: <PenTool className="h-8 w-8" />,
                  title: "Custom Illustration",
                  description: "Unique custom illustrations and artwork that bring your ideas to life with distinctive style."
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

        {/* Technology Stack */}
        <section className="py-20 bg-muted/30 overflow-hidden">
          <div className="container mx-auto px-4 mb-12">
            <div className="text-center">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Design Tools & Software</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                We use industry-leading design software and tools to create professional graphics and branding.
              </p>
            </div>
          </div>
          
          {/* First Row - Left to Right */}
          <div className="mb-8">
            <div className="flex animate-[slide-left_30s_linear_infinite] space-x-12">
              {[
                { name: "Adobe Photoshop", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-line.svg" },
                { name: "Adobe Illustrator", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-line.svg" },
                { name: "Figma", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
                { name: "Sketch", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sketch/sketch-original.svg" },
                { name: "Canva", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg" },
                { name: "Adobe Photoshop", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-line.svg" },
                { name: "Adobe Illustrator", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-line.svg" }
              ].map((tech, index) => (
                <div key={index} className="flex-shrink-0 flex items-center bg-background rounded-lg px-6 py-4 min-w-[200px] shadow-sm">
                  <img src={tech.logo} alt={tech.name} className="h-8 w-8 mr-3" />
                  <span className="font-semibold text-foreground">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Second Row - Right to Left */}
          <div>
            <div className="flex animate-[slide-right_30s_linear_infinite] space-x-12">
              {[
                { name: "After Effects", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/aftereffects/aftereffects-original.svg" },
                { name: "Premiere Pro", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/premierepro/premierepro-original.svg" },
                { name: "Blender", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/blender/blender-original.svg" },
                { name: "GIMP", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gimp/gimp-original.svg" },
                { name: "After Effects", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/aftereffects/aftereffects-original.svg" },
                { name: "Premiere Pro", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/premierepro/premierepro-original.svg" }
              ].map((tech, index) => (
                <div key={index} className="flex-shrink-0 flex items-center bg-muted rounded-lg px-6 py-4 min-w-[200px]">
                  <img src={tech.logo} alt={tech.name} className="h-8 w-8 mr-3" />
                  <span className="font-semibold text-muted-foreground">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Design Process */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Creative Process</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                We follow a collaborative design process that ensures your vision is brought to life with creativity and precision.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: <Search className="h-6 w-6" />,
                  title: "Discovery & Research",
                  description: "Understanding your brand, goals, and target audience to inform design decisions."
                },
                {
                  icon: <PenTool className="h-6 w-6" />,
                  title: "Concept Development",
                  description: "Brainstorming and developing multiple initial design concepts based on insights."
                },
                {
                  icon: <Brush className="h-6 w-6" />,
                  title: "Design Creation",
                  description: "Creating detailed designs with careful attention to typography, color, and hierarchy."
                },
                {
                  icon: <Rocket className="h-6 w-6" />,
                  title: "Final Delivery",
                  description: "Delivering final files in all required formats with usage guidelines."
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
        </section>

        {/* Why Choose Us */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl lg:text-4xl font-bold">Why Professional Design Matters</h2>
                <p className="text-xl text-muted-foreground">
                  Invest in professional design that builds trust, increases engagement, and drives business results.
                </p>
                
                <div className="space-y-4">
                  {[
                    { title: "Build Trust & Credibility", desc: "Professional designs establish trust from the first impression" },
                    { title: "Increase Brand Recognition", desc: "Consistent, memorable designs that make your brand recognizable" },
                    { title: "Improve Marketing ROI", desc: "Well-designed materials have higher conversion rates" },
                    { title: "Stand Out from Competitors", desc: "Unique, creative designs that differentiate your brand" }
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
                <img src="https://images.unsplash.com/photo-1558655146-364adbe5d0fe" alt="Professional graphic design team" className="w-full rounded-lg shadow-lg" />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-3xl mx-auto space-y-8">
              <h2 className="text-3xl lg:text-4xl font-bold">
                Ready to Elevate Your Brand?
              </h2>
              <p className="text-xl opacity-90">
                Let's create stunning visuals that make your brand stand out and leave lasting impressions.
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

export default GraphicDesign;
