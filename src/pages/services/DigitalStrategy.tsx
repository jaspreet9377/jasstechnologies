
import React from "react";
import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import Footer from "@/components/Footer";
import { Compass, Target, BarChart3, TrendingUp, Check, ArrowRight, Search } from "lucide-react";
import SEOHead from "@/components/SEO/SEOHead";
import { serviceSchema, organizationSchema } from "@/utils/structuredData";
import { QuoteForm } from "@/components/QuoteForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const DigitalStrategy = () => {
  return (
    <div className="min-h-screen">
      <SEOHead
        title="Digital Strategy Consulting | Digital Transformation USA, UK, Australia"
        description="Strategic digital consulting to transform your business. Digital transformation, market analysis, competitive research, and growth strategies. Serving businesses in USA, UK, Canada, Australia, UAE & India."
        keywords="digital strategy USA, digital transformation Australia, business strategy consulting Canada, market analysis UK, digital consulting India, growth strategy UAE, digital roadmap, business transformation, competitive analysis, online strategy"
        canonicalUrl="https://jasstechnologies.com/services/digital-strategy"
        ogTitle="Digital Strategy Consulting - Digital Transformation | Jass Technologies"
        ogDescription="Expert digital strategy consulting for business transformation. Market analysis & growth strategies. Serving USA, UK, Canada, Australia, UAE & India."
        structuredData={[
          organizationSchema,
          serviceSchema({
            name: "Digital Strategy Services",
            description: "Professional digital strategy consulting including digital transformation, market analysis and growth strategies for businesses in USA, UK, Canada, Australia, UAE & India",
            url: "https://jasstechnologies.com/services/digital-strategy",
            category: "Digital Strategy"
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
                  <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent"> Digital Strategy</span> Consulting
                </h1>
                <p className="text-xl text-muted-foreground">
                  Navigate the digital landscape with expert strategic guidance that transforms your business and drives sustainable growth.
                </p>
                
                <QuoteForm buttonClassName="bg-primary hover:bg-primary/90 text-primary-foreground" showIcon={true} />
              </div>
              
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Professional digital strategy consulting for businesses worldwide" 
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
                We deliver strategic consulting that positions your business for success in the digital economy.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  icon: <Compass className="h-8 w-8" />,
                  title: "Digital Transformation Strategy",
                  description: "Comprehensive roadmaps for digital transformation aligned with business objectives."
                },
                {
                  icon: <BarChart3 className="h-8 w-8" />,
                  title: "Market Analysis & Research",
                  description: "In-depth market research and competitive analysis to inform strategic decisions."
                },
                {
                  icon: <Target className="h-8 w-8" />,
                  title: "Growth Strategy Planning",
                  description: "Data-driven growth strategies that identify opportunities and scalable models."
                },
                {
                  icon: <TrendingUp className="h-8 w-8" />,
                  title: "Performance Optimization",
                  description: "Strategic recommendations to improve digital performance and ROI."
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
        
        {/* Strategy Tools */}
        <section className="py-20 bg-muted/30 overflow-hidden">
          <div className="container mx-auto px-4 mb-12">
            <div className="text-center">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Strategic Analysis Tools</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                We use advanced tools and frameworks to deliver data-driven strategic insights.
              </p>
            </div>
          </div>
          
          {/* First Row - Left to Right */}
          <div className="mb-8">
            <div className="flex animate-[slide-left_30s_linear_infinite] space-x-12">
              {[
                { name: "Google Analytics", logo: "https://www.vectorlogo.zone/logos/google_analytics/google_analytics-icon.svg" },
                { name: "Tableau", logo: "https://cdn.worldvectorlogo.com/logos/tableau-software.svg" },
                { name: "SEMrush", logo: "https://www.vectorlogo.zone/logos/semrush/semrush-icon.svg" },
                { name: "Hotjar", logo: "https://static-assets.hotjar.com/logo/hotjar-logomark.svg" },
                { name: "Miro", logo: "https://cdn.worldvectorlogo.com/logos/miro-2.svg" },
                { name: "Google Analytics", logo: "https://www.vectorlogo.zone/logos/google_analytics/google_analytics-icon.svg" },
                { name: "Tableau", logo: "https://cdn.worldvectorlogo.com/logos/tableau-software.svg" }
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
                { name: "HubSpot", logo: "https://www.vectorlogo.zone/logos/hubspot/hubspot-icon.svg" },
                { name: "Salesforce", logo: "https://cdn.worldvectorlogo.com/logos/salesforce-2.svg" },
                { name: "Ahrefs", logo: "https://cdn.worldvectorlogo.com/logos/ahrefs-1.svg" },
                { name: "HubSpot", logo: "https://www.vectorlogo.zone/logos/hubspot/hubspot-icon.svg" },
                { name: "Salesforce", logo: "https://cdn.worldvectorlogo.com/logos/salesforce-2.svg" }
              ].map((tool, index) => (
                <div key={index} className="flex-shrink-0 flex items-center bg-muted rounded-lg px-6 py-4 min-w-[200px]">
                  <img src={tool.logo} alt={tool.name} className="h-8 w-8 mr-3" />
                  <span className="font-semibold text-muted-foreground">{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Strategic Process */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Strategic Consulting Process</h2>
                <p className="text-xl text-muted-foreground mb-6">
                  A proven methodology that transforms digital challenges into competitive advantages through strategic planning.
                </p>
                <img 
                  src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Digital strategy planning process" 
                  className="w-full rounded-lg shadow-lg"
                />
              </div>
              <div className="grid gap-6">
                {[
                  { 
                    icon: <Search className="h-6 w-6" />, 
                    title: "Discovery & Analysis", 
                    description: "Comprehensive analysis of your digital landscape and market position."
                  },
                  { 
                    icon: <Compass className="h-6 w-6" />, 
                    title: "Strategy Development", 
                    description: "Custom digital strategy aligned with your business goals and resources."
                  },
                  { 
                    icon: <Target className="h-6 w-6" />, 
                    title: "Implementation Planning", 
                    description: "Detailed roadmap with priorities, timelines, and measurable milestones."
                  },
                  { 
                    icon: <BarChart3 className="h-6 w-6" />, 
                    title: "Performance Monitoring", 
                    description: "Continuous optimization based on data insights and market evolution."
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
                <h2 className="text-3xl lg:text-4xl font-bold">Why Choose Our Strategic Consulting?</h2>
                <p className="text-xl text-muted-foreground">
                  Partner with us for strategic guidance that delivers measurable results and sustainable growth.
                </p>
                
                <div className="space-y-4">
                  {[
                    { title: "Proven Track Record", desc: "5+ years of successful digital transformations" },
                    { title: "Data-Driven Approach", desc: "Decisions based on comprehensive market analysis" }, 
                    { title: "Industry Expertise", desc: "Deep knowledge across multiple industry sectors" },
                    { title: "Long-term Partnership", desc: "Ongoing support beyond strategy development" }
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
                  alt="Professional strategy consulting team" 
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
                Ready to Transform Your Digital Future?
              </h2>
              <p className="text-xl opacity-90">
                Partner with our strategic consultants to navigate digital transformation and achieve sustainable growth.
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

export default DigitalStrategy;
