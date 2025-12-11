
import React from "react";
import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import Footer from "@/components/Footer";
import { Target, PenTool, MessageSquare, Mail } from "lucide-react";
import SEOHead from "@/components/SEO/SEOHead";
import { serviceSchema, organizationSchema } from "@/utils/structuredData";
import { QuoteForm } from "@/components/QuoteForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const ContentMarketing = () => {
  return (
    <div className="min-h-screen">
      <SEOHead
        title="Content Marketing Agency | SEO Content & Strategy USA, UK, Australia"
        description="Drive traffic and engagement with strategic content marketing services. Blog writing, SEO content, social media content, email marketing. Serving businesses in USA, UK, Canada, Australia, UAE & India."
        keywords="content marketing agency USA, content strategy Australia, blog writing services Canada, SEO content UK, copywriting services India, content creation UAE, content planning, digital marketing content, content marketing strategy, blog content writing"
        canonicalUrl="https://jasstechnologies.com/services/content-marketing"
        ogTitle="Content Marketing Agency - SEO Content & Strategy | Jass Technologies"
        ogDescription="Strategic content marketing services including blog writing, SEO content & social media. Serving USA, UK, Canada, Australia, UAE & India."
        structuredData={[
          organizationSchema,
          serviceSchema({
            name: "Content Marketing Services",
            description: "Professional content marketing services including content strategy, blog writing, SEO content and social media for businesses in USA, UK, Canada, Australia, UAE & India",
            url: "https://jasstechnologies.com/services/content-marketing",
            category: "Content Marketing"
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
                  Strategic 
                  <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent"> Content Marketing</span> Services
                </h1>
                <p className="text-xl text-muted-foreground">
                  Drive traffic, engagement, and conversions with compelling content that resonates with your audience and ranks high in search engines.
                </p>
                
                <QuoteForm buttonClassName="bg-primary hover:bg-primary/90 text-primary-foreground" showIcon={true} />
              </div>
              
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1542435503-956c469947f6" 
                  alt="Strategic content marketing services for businesses worldwide" 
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
                From strategy to execution, we create compelling content that builds authority and drives results.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  icon: <Target className="h-8 w-8" />,
                  title: "Content Strategy & Planning",
                  description: "Data-driven content strategies aligned with your business goals and audience needs for maximum impact."
                },
                {
                  icon: <PenTool className="h-8 w-8" />,
                  title: "Blog Writing & SEO Content",
                  description: "High-quality, SEO-optimized blog posts that drive organic traffic and establish thought leadership."
                },
                {
                  icon: <MessageSquare className="h-8 w-8" />,
                  title: "Social Media Content",
                  description: "Engaging social media content that builds community and drives traffic to your website."
                },
                {
                  icon: <Mail className="h-8 w-8" />,
                  title: "Email Marketing Content",
                  description: "Targeted email campaigns that nurture leads and maintain strong customer relationships."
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

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-3xl mx-auto space-y-8">
              <h2 className="text-3xl lg:text-4xl font-bold">
                Ready to Amplify Your Brand with Content?
              </h2>
              <p className="text-xl opacity-90">
                Let's create a content marketing strategy that drives traffic, builds authority, and converts visitors into customers.
              </p>
              
              <QuoteForm buttonClassName="bg-primary-foreground text-primary hover:bg-primary-foreground/90" />
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default ContentMarketing;
