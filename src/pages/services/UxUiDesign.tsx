
import React from "react";
import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import Footer from "@/components/Footer";
import { QuoteForm } from "@/components/QuoteForm";
import { Layout, Users, Eye, Smartphone, Check, ArrowRight, Target } from "lucide-react";
import SEOHead from "@/components/SEO/SEOHead";
import { serviceSchema, organizationSchema } from "@/utils/structuredData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const UxUiDesign = () => {
  return (
    <div className="min-h-screen">
      <SEOHead
        title="UI UX Design Company | User Experience Design USA, UK, Australia"
        description="Create exceptional user experiences with our expert UX/UI design services. Intuitive interfaces, user research, wireframing & prototyping. Serving businesses in USA, UK, Canada, Australia, UAE & India."
        keywords="UI UX design company USA, user experience design Australia, interface design Canada, mobile app UI design UK, SaaS design India, product design agency UAE, UX research, wireframing, prototyping, user interface design, responsive design, web app design"
        canonicalUrl="https://jasstechnologies.com/services/ux-ui-design"
        ogTitle="UI UX Design Company - User Experience Design | Jass Technologies"
        ogDescription="Expert UX/UI design services for web and mobile apps. User research, wireframing & beautiful interfaces. Serving USA, UK, Canada, Australia, UAE & India."
        structuredData={[
          organizationSchema,
          serviceSchema({
            name: "UX/UI Design Services",
            description: "Professional user experience and interface design services including user research, wireframing, prototyping for businesses in USA, UK, Canada, Australia, UAE & India",
            url: "https://jasstechnologies.com/services/ux-ui-design",
            category: "UX/UI Design"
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
                  <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent"> UX/UI Design</span> Services
                </h1>
                <p className="text-xl text-muted-foreground">
                  Create exceptional user experiences with intuitive interfaces that engage users and drive business growth.
                </p>
                
                <QuoteForm buttonClassName="bg-primary hover:bg-primary/90 text-primary-foreground" showIcon={true} />
              </div>
              
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Professional UX/UI design services for businesses worldwide" 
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
                We deliver user-centered design solutions that prioritize both user needs and business goals.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  icon: <Users className="h-8 w-8" />,
                  title: "User Research & Analysis",
                  description: "Deep insights into user behavior and needs through comprehensive research methodologies."
                },
                {
                  icon: <Layout className="h-8 w-8" />,
                  title: "Wireframing & Prototyping",
                  description: "Interactive prototypes that visualize user journeys and validate design concepts."
                },
                {
                  icon: <Eye className="h-8 w-8" />,
                  title: "Visual Interface Design",
                  description: "Beautiful, intuitive interfaces that align with your brand and enhance engagement."
                },
                {
                  icon: <Smartphone className="h-8 w-8" />,
                  title: "Mobile & Web App Design",
                  description: "Responsive designs optimized for all platforms and screen sizes."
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
                We use industry-leading tools to create exceptional user experiences and interfaces.
              </p>
            </div>
          </div>
          
          {/* First Row - Left to Right */}
          <div className="mb-8">
            <div className="flex animate-[slide-left_30s_linear_infinite] space-x-12">
              {[
                { name: "Figma", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
                { name: "Adobe XD", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/xd/xd-original.svg" },
                { name: "Sketch", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sketch/sketch-original.svg" },
                { name: "InVision", logo: "https://www.vectorlogo.zone/logos/invisionapp/invisionapp-icon.svg" },
                { name: "Framer", logo: "https://www.vectorlogo.zone/logos/framer/framer-icon.svg" },
                { name: "Figma", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
                { name: "Adobe XD", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/xd/xd-original.svg" }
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
                { name: "Miro", logo: "https://cdn.worldvectorlogo.com/logos/miro-2.svg" },
                { name: "Zeplin", logo: "https://cdn.worldvectorlogo.com/logos/zeplin.svg" },
                { name: "Hotjar", logo: "https://static-assets.hotjar.com/logo/hotjar-logomark.svg" },
                { name: "Miro", logo: "https://cdn.worldvectorlogo.com/logos/miro-2.svg" },
                { name: "Zeplin", logo: "https://cdn.worldvectorlogo.com/logos/zeplin.svg" }
              ].map((tool, index) => (
                <div key={index} className="flex-shrink-0 flex items-center bg-muted rounded-lg px-6 py-4 min-w-[200px]">
                  <img src={tool.logo} alt={tool.name} className="h-8 w-8 mr-3" />
                  <span className="font-semibold text-muted-foreground">{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Design Process */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our UX/UI Design Process</h2>
                <p className="text-xl text-muted-foreground mb-6">
                  We follow a proven methodology that ensures every design decision is backed by research and user insights.
                </p>
                <img 
                  src="https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="UX/UI design process" 
                  className="w-full rounded-lg shadow-lg"
                />
              </div>
              <div className="grid gap-6">
                {[
                  { 
                    icon: <Users className="h-6 w-6" />, 
                    title: "User Research", 
                    description: "Understanding your users through interviews, surveys, and behavioral analysis."
                  },
                  { 
                    icon: <Layout className="h-6 w-6" />, 
                    title: "Information Architecture", 
                    description: "Creating logical content structures and intuitive user flows."
                  },
                  { 
                    icon: <Eye className="h-6 w-6" />, 
                    title: "Visual Design", 
                    description: "Crafting beautiful interfaces that reflect your brand identity."
                  },
                  { 
                    icon: <Target className="h-6 w-6" />, 
                    title: "Testing & Optimization", 
                    description: "Continuous improvement based on user feedback and analytics."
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
                <h2 className="text-3xl lg:text-4xl font-bold">Why Choose Our UX/UI Design Services?</h2>
                <p className="text-xl text-muted-foreground">
                  Partner with us for design that drives engagement, conversions, and business growth.
                </p>
                
                <div className="space-y-4">
                  {[
                    { title: "User-Centered Approach", desc: "Every design decision is based on user research and data" },
                    { title: "Conversion Optimization", desc: "Designs that turn visitors into customers" }, 
                    { title: "Accessibility Focused", desc: "Inclusive designs that work for everyone" },
                    { title: "Rapid Prototyping", desc: "Quick iterations and fast feedback cycles" }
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
                  alt="Professional UX/UI design team" 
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
                Ready to Create Exceptional User Experiences?
              </h2>
              <p className="text-xl opacity-90">
                Let's design interfaces that users love and that drive your business forward.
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

export default UxUiDesign;
