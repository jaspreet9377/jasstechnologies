import React from "react";
import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import Footer from "@/components/Footer";
import { Search, Layout, Globe, BarChart, ArrowRight, Check } from "lucide-react";
import SEOHead from "@/components/SEO/SEOHead";
import { serviceSchema, organizationSchema } from "@/utils/structuredData";
import { QuoteForm } from "@/components/QuoteForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const SeoServices = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Best SEO Agency | Search Engine Optimization Services USA, UK, Australia"
        description="Boost your online visibility with expert SEO services. Increase organic traffic, improve Google rankings, and grow your business. Trusted SEO agency serving USA, UK, Canada, Australia, UAE & India."
        keywords="SEO agency USA, search engine optimization Australia, local SEO services Canada, technical SEO UK, ecommerce SEO, SEO consultant India, Google ranking services UAE, organic traffic growth, best SEO company, affordable SEO services, SEO expert, keyword research, link building, on-page SEO, off-page SEO"
        canonicalUrl="https://jasstechnologies.com/services/seo-services"
        ogTitle="Best SEO Agency - Search Engine Optimization Services | Jass Technologies"
        ogDescription="Expert SEO services to boost your Google rankings and drive organic traffic. Serving clients in USA, UK, Canada, Australia, UAE & India."
        structuredData={[
          organizationSchema,
          serviceSchema({
            name: "SEO Services",
            description: "Professional search engine optimization services including keyword research, on-page SEO, link building, and analytics for businesses in USA, UK, Canada, Australia, UAE & India",
            url: "https://jasstechnologies.com/services/seo-services",
            category: "SEO Services"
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
                  <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent"> SEO Services</span>
                </h1>
                <p className="text-xl text-muted-foreground">
                  Dominate search results and drive organic growth with data-driven SEO strategies that deliver measurable results.
                </p>
                
                <QuoteForm buttonClassName="bg-primary hover:bg-primary/90 text-primary-foreground" showIcon={true} />
              </div>
              
              <div className="relative">
                <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f" alt="Professional SEO services for businesses in USA, UK, Canada, Australia" className="w-full h-auto object-cover rounded-3xl shadow-2xl" />
              </div>
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Core SEO Services</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                We deliver comprehensive SEO solutions using proven strategies and cutting-edge tools.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  icon: <Search className="h-8 w-8" />,
                  title: "Keyword Research & Strategy",
                  description: "Comprehensive keyword analysis to target the right terms for maximum search volume and conversion potential."
                },
                {
                  icon: <Layout className="h-8 w-8" />,
                  title: "On-Page Optimization",
                  description: "Technical and content optimization to improve your site's search performance and user experience."
                },
                {
                  icon: <Globe className="h-8 w-8" />,
                  title: "Link Building",
                  description: "Quality backlink acquisition to boost your domain authority and rankings through strategic outreach."
                },
                {
                  icon: <BarChart className="h-8 w-8" />,
                  title: "Analytics & Reporting",
                  description: "Detailed tracking and reporting of your SEO performance with actionable insights for improvement."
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
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">SEO Tools & Technologies</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                We use industry-leading SEO tools and analytics platforms for maximum results.
              </p>
            </div>
          </div>
          
          {/* First Row - Left to Right */}
          <div className="mb-8">
            <div className="flex animate-[slide-left_30s_linear_infinite] space-x-12">
              {[
                { name: "Google Analytics", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" },
                { name: "Google Search Console", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" },
                { name: "SEMrush", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" },
                { name: "Ahrefs", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" },
                { name: "Moz Pro", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" },
                { name: "Screaming Frog", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" },
                { name: "GTMetrix", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" },
                { name: "PageSpeed Insights", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" },
                { name: "Google Analytics", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" },
                { name: "SEMrush", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" }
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
                { name: "Yoast SEO", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg" },
                { name: "Rank Math", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg" },
                { name: "Ubersuggest", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" },
                { name: "BrightLocal", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" },
                { name: "Majestic SEO", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" },
                { name: "SpyFu", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" },
                { name: "Google Trends", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" },
                { name: "Surfer SEO", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" },
                { name: "SE Ranking", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" },
                { name: "Yoast SEO", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg" }
              ].map((tech, index) => (
                <div key={index} className="flex-shrink-0 flex items-center bg-muted rounded-lg px-6 py-4 min-w-[200px]">
                  <img src={tech.logo} alt={tech.name} className="h-8 w-8 mr-3" />
                  <span className="font-semibold text-muted-foreground">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SEO Process */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our SEO Process</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                We follow a systematic approach that ensures consistent, long-term results for your business.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: <Search className="h-6 w-6" />,
                  title: "Audit & Analysis",
                  description: "Comprehensive website and competitor analysis to identify opportunities."
                },
                {
                  icon: <Layout className="h-6 w-6" />,
                  title: "Strategy Development",
                  description: "Custom SEO strategy based on your goals and competitive landscape."
                },
                {
                  icon: <Globe className="h-6 w-6" />,
                  title: "Implementation",
                  description: "Execute optimization techniques across technical and content elements."
                },
                {
                  icon: <BarChart className="h-6 w-6" />,
                  title: "Monitor & Optimize",
                  description: "Continuous monitoring and refinement based on performance data."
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
                <h2 className="text-3xl lg:text-4xl font-bold">Why Choose Our SEO Services?</h2>
                <p className="text-xl text-muted-foreground">
                  Partner with SEO experts who deliver measurable results through proven strategies.
                </p>
                
                <div className="space-y-4">
                  {[
                    { title: "Increase Organic Traffic", desc: "Drive up to 300% more qualified visitors to your website" },
                    { title: "Improve Search Rankings", desc: "Achieve top 10 rankings for target keywords in your industry" },
                    { title: "Boost Brand Visibility", desc: "Enhance online credibility and brand awareness" },
                    { title: "Generate Quality Leads", desc: "Attract high-intent prospects actively searching for your services" }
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
                <img src="https://images.unsplash.com/photo-1553484771-371a605b060b" alt="Professional SEO team serving clients worldwide" className="w-full rounded-lg shadow-lg" />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-3xl mx-auto space-y-8">
              <h2 className="text-3xl lg:text-4xl font-bold">
                Ready to Dominate Search Results?
              </h2>
              <p className="text-xl opacity-90">
                Let's boost your search rankings and drive more organic traffic to your website.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <QuoteForm buttonClassName="bg-primary-foreground text-primary hover:bg-primary-foreground/90" />
                <Button variant="outline" size="lg" className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  View Case Studies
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

export default SeoServices;
