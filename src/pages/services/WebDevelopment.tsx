
import React from "react";
import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import Footer from "@/components/Footer";
import { Code, Globe, Smartphone, Server, Check, ArrowRight, Search, Layout, Zap, Users, Award, Clock, Shield, Database } from "lucide-react";
import SEOHead from "@/components/SEO/SEOHead";
import { serviceSchema, organizationSchema } from "@/utils/structuredData";
import { QuoteForm } from "@/components/QuoteForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import heroImage from "@/assets/web-dev-hero.jpg";
import processImage from "@/assets/web-dev-process.jpg";
import teamImage from "@/assets/web-dev-team.jpg";

const WebDevelopment = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Web Development Company | Custom Websites USA, UK, Canada, Australia"
        description="Expert web development services for custom websites, e-commerce stores, and web applications. Responsive design, modern frameworks, SEO-optimized. Serving businesses in USA, UK, Canada, Australia, UAE & India."
        keywords="custom website development USA, responsive web design Canada, ecommerce website development Australia, WordPress development UK, React development company, affordable web design India, best web developers UAE, website design agency, professional web development, Shopify development, custom web applications"
        canonicalUrl="https://jasstechnologies.com/services/web-development"
        ogTitle="Web Development Company - Custom Websites | Jass Technologies"
        ogDescription="Expert web development for custom websites, e-commerce & web apps. Serving USA, UK, Canada, Australia, UAE & India."
        structuredData={[
          organizationSchema,
          serviceSchema({
            name: "Web Development Services",
            description: "Professional web development including custom websites, e-commerce solutions, and web applications for businesses in USA, UK, Canada, Australia, UAE & India",
            url: "https://jasstechnologies.com/services/web-development",
            category: "Web Development"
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
                  <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent"> Web Development</span> Services
                </h1>
                <p className="text-xl text-muted-foreground">
                  Transform your business with custom web solutions that drive growth and deliver exceptional user experiences.
                </p>
                
                <QuoteForm buttonClassName="bg-primary hover:bg-primary/90 text-primary-foreground" showIcon={true} />
              </div>
              
              <div className="relative">
                <img 
                  src={heroImage} 
                  alt="Professional web development services" 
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
                We deliver cutting-edge web solutions using modern technologies and best practices.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  icon: <Globe className="h-8 w-8" />,
                  title: "Custom Website Development",
                  description: "Tailored websites built to match your business requirements and brand identity."
                },
                {
                  icon: <Smartphone className="h-8 w-8" />,
                  title: "Responsive Web Design",
                  description: "Mobile-first designs that work perfectly on all devices and screen sizes."
                },
                {
                  icon: <Server className="h-8 w-8" />,
                  title: "E-commerce Development",
                  description: "Powerful online stores with secure payments and user-friendly interfaces."
                },
                {
                  icon: <Code className="h-8 w-8" />,
                  title: "Web Applications",
                  description: "Custom applications with advanced functionality and scalable architecture."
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
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Modern Technologies</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                We use cutting-edge technologies to build fast, secure, and scalable solutions.
              </p>
            </div>
          </div>
          
          {/* First Row - Left to Right */}
          <div className="mb-8">
            <div className="flex animate-[slide-left_30s_linear_infinite] space-x-12">
              {[
                { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
                { name: "Next.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
                { name: "Vue.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg" },
                { name: "Angular", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg" },
                { name: "Svelte", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/svelte/svelte-original.svg" },
                { name: "TypeScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
                { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
                { name: "HTML5", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
                { name: "CSS3", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
                { name: "Tailwind CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
                { name: "Bootstrap", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
                { name: "Material UI", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/materialui/materialui-original.svg" },
                { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
                { name: "Next.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" }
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
                { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
                { name: "Express", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
                { name: "MongoDB", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
                { name: "PostgreSQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
                { name: "MySQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
                { name: "Redis", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg" },
                { name: "GraphQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg" },
                { name: "AWS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg" },
                { name: "Docker", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
                { name: "Kubernetes", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg" },
                { name: "Firebase", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
                { name: "Supabase", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg" },
                { name: "Vercel", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg" },
                { name: "Git", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" }
              ].map((tech, index) => (
                <div key={index} className="flex-shrink-0 flex items-center bg-muted rounded-lg px-6 py-4 min-w-[200px]">
                  <img src={tech.logo} alt={tech.name} className="h-8 w-8 mr-3" />
                  <span className="font-semibold text-muted-foreground">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Development Process */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Development Process</h2>
                <p className="text-xl text-muted-foreground mb-6">
                  We follow a proven methodology that ensures your project is delivered on time and exceeds expectations.
                </p>
                <img 
                  src={processImage} 
                  alt="Web development process" 
                  className="w-full rounded-lg shadow-lg"
                />
              </div>
              <div className="grid gap-6">
                {[
                  { 
                    icon: <Search className="h-6 w-6" />, 
                    title: "Discovery & Planning", 
                    description: "Understanding your goals and creating a comprehensive strategy."
                  },
                  { 
                    icon: <Layout className="h-6 w-6" />, 
                    title: "Design & Development", 
                    description: "Building your solution with modern technologies and best practices."
                  },
                  { 
                    icon: <Check className="h-6 w-6" />, 
                    title: "Testing & Launch", 
                    description: "Thorough testing and smooth deployment to production."
                  },
                  { 
                    icon: <Shield className="h-6 w-6" />, 
                    title: "Support & Maintenance", 
                    description: "Ongoing support to keep your website running perfectly."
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
                <h2 className="text-3xl lg:text-4xl font-bold">Why Choose Our Services?</h2>
                <p className="text-xl text-muted-foreground">
                  Partner with us for web development that combines expertise, creativity, and results.
                </p>
                
                <div className="space-y-4">
                  {[
                    { title: "Expert Development Team", desc: "5+ years experience with modern technologies" },
                    { title: "Responsive Design Guaranteed", desc: "Perfect functionality across all devices" }, 
                    { title: "SEO-Optimized Solutions", desc: "Built-in best practices for search rankings" },
                    { title: "24/7 Support", desc: "Ongoing maintenance and support included" }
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
                  src={teamImage} 
                  alt="Professional development team" 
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
                Ready to Build Your Website?
              </h2>
              <p className="text-xl opacity-90">
                Let's discuss your project and create a website that drives results for your business.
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

export default WebDevelopment;
