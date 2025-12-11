import React from "react";
import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import Footer from "@/components/Footer";
import { Smartphone, Code, Globe, Server, Check, ArrowRight, Search, Layout, Shield } from "lucide-react";
import SEOHead from "@/components/SEO/SEOHead";
import { serviceSchema, organizationSchema } from "@/utils/structuredData";
import { QuoteForm } from "@/components/QuoteForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
const ApplicationDevelopment = () => {
  return <div className="min-h-screen bg-background">
      <SEOHead title="Mobile App Development Company | iOS & Android Apps USA, UK, Australia" description="Build powerful mobile and web applications with our expert development team. iOS, Android, React Native & Flutter development. Trusted app developers serving USA, UK, Canada, Australia, UAE & India." keywords="mobile app development USA, iOS app development Australia, Android app development Canada, cross-platform development UK, React Native development, Flutter app development India, custom app development UAE, mobile application company, app developers near me, best app development company" canonicalUrl="https://jasstechnologies.com/services/application-development" ogTitle="Mobile App Development Company - iOS & Android | Jass Technologies" ogDescription="Expert mobile app development for iOS, Android & cross-platform. React Native, Flutter, Swift & Kotlin. Serving USA, UK, Canada, Australia, UAE & India." structuredData={[organizationSchema, serviceSchema({
      name: "Application Development Services",
      description: "Professional mobile app development including iOS, Android, React Native and Flutter for businesses in USA, UK, Canada, Australia, UAE & India",
      url: "https://jasstechnologies.com/services/application-development",
      category: "Mobile App Development"
    })]} />
      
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
                  <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent"> Application Development</span> Services
                </h1>
                <p className="text-xl text-muted-foreground">
                  Transform your ideas into powerful mobile and web applications that drive business growth and deliver exceptional user experiences.
                </p>
                
                <QuoteForm buttonClassName="bg-primary hover:bg-primary/90 text-primary-foreground" showIcon={true} />
              </div>
              
              <div className="relative">
                <img src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c" alt="Professional mobile app development services for businesses worldwide" className="w-full h-auto object-cover rounded-3xl shadow-2xl" />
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
                We deliver cutting-edge application solutions using modern technologies and best practices.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[{
              icon: <Smartphone className="h-8 w-8" />,
              title: "Native Mobile Development",
              description: "iOS and Android apps with superior performance and platform-specific experiences."
            }, {
              icon: <Globe className="h-8 w-8" />,
              title: "Cross-Platform Solutions",
              description: "React Native and Flutter apps that work seamlessly across all platforms."
            }, {
              icon: <Code className="h-8 w-8" />,
              title: "Progressive Web Apps",
              description: "Modern web applications with native app features and offline functionality."
            }, {
              icon: <Server className="h-8 w-8" />,
              title: "Backend Development",
              description: "Scalable backend systems with robust APIs and secure data management."
            }].map((service, index) => <Card key={index} className="hover:shadow-lg transition-all duration-300">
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
                </Card>)}
            </div>
          </div>
        </section>

        {/* Technology Stack */}
        <section className="py-20 bg-muted/30 overflow-hidden">
          <div className="container mx-auto px-4 mb-12">
            <div className="text-center">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Modern Technologies</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                We use cutting-edge technologies to build fast, secure, and scalable applications.
              </p>
            </div>
          </div>
          
          {/* First Row - Left to Right */}
          <div className="mb-8">
            <div className="flex animate-[slide-left_30s_linear_infinite] space-x-12">
              {[{
              name: "React Native",
              logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
            }, {
              name: "Flutter",
              logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg"
            }, {
              name: "Swift",
              logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg"
            }, {
              name: "Kotlin",
              logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg"
            }, {
              name: "Expo",
              logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
            }, {
              name: "Ionic",
              logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ionic/ionic-original.svg"
            }, {
              name: "React Native",
              logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
            }, {
              name: "Flutter",
              logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg"
            }].map((tech, index) => <div key={index} className="flex-shrink-0 flex items-center bg-background rounded-lg px-6 py-4 min-w-[200px] shadow-sm">
                  <img src={tech.logo} alt={tech.name} className="h-8 w-8 mr-3" />
                  <span className="font-semibold text-foreground">{tech.name}</span>
                </div>)}
            </div>
          </div>
          
          {/* Second Row - Right to Left */}
          <div>
            <div className="flex animate-[slide-right_30s_linear_infinite] space-x-12">
              {[{
              name: "Node.js",
              logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
            }, {
              name: "Python",
              logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
            }, {
              name: "PostgreSQL",
              logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg"
            }, {
              name: "MongoDB",
              logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg"
            }, {
              name: "Firebase",
              logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg"
            }, {
              name: "AWS",
              logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg"
            }, {
              name: "Docker",
              logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg"
            }, {
              name: "GraphQL",
              logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg"
            }].map((tech, index) => <div key={index} className="flex-shrink-0 flex items-center bg-muted rounded-lg px-6 py-4 min-w-[200px]">
                  <img src={tech.logo} alt={tech.name} className="h-8 w-8 mr-3" />
                  <span className="font-semibold text-muted-foreground">{tech.name}</span>
                </div>)}
            </div>
          </div>
        </section>

        {/* Development Process */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Development Process</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                We follow a proven methodology that ensures your project is delivered on time and exceeds expectations.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {[{
              icon: <Search className="h-6 w-6" />,
              title: "Discovery & Planning",
              description: "Understanding your goals and creating a comprehensive strategy."
            }, {
              icon: <Layout className="h-6 w-6" />,
              title: "Design & Development",
              description: "Building your solution with modern technologies and best practices."
            }, {
              icon: <Check className="h-6 w-6" />,
              title: "Testing & Launch",
              description: "Thorough testing and smooth deployment to production."
            }, {
              icon: <Shield className="h-6 w-6" />,
              title: "Support & Maintenance",
              description: "Ongoing support to keep your application running perfectly."
            }].map((step, index) => <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    {step.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                </div>)}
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
                  Partner with us for application development that combines expertise, creativity, and results.
                </p>
                
                <div className="space-y-4">
                  {[{
                  title: "Expert Development Team",
                  desc: "5+ years experience with modern technologies"
                }, {
                  title: "Cross-Platform Expertise",
                  desc: "Native and hybrid app development solutions"
                }, {
                  title: "App Store Success",
                  desc: "Proven track record of successful app launches"
                }, {
                  title: "24/7 Support",
                  desc: "Ongoing maintenance and support included"
                }].map((benefit, index) => <div key={index} className="flex gap-4">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                        <Check className="h-4 w-4 text-primary-foreground" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{benefit.title}</h3>
                        <p className="text-muted-foreground">{benefit.desc}</p>
                      </div>
                    </div>)}
                </div>
              </div>
              
              <div className="relative">
                <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c" alt="Professional mobile app development team" className="w-full rounded-lg shadow-lg" />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-3xl mx-auto space-y-8">
              <h2 className="text-3xl lg:text-4xl font-bold">
                Ready to Build Your App?
              </h2>
              <p className="text-xl opacity-90">
                Let's discuss your project and create an application that drives results for your business.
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
      
      <Footer className="bg-neutral-900" />
    </div>;
};
export default ApplicationDevelopment;