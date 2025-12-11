
import React from "react";
import ServiceCard from "./ServiceCard";
import { Globe, Search, Smartphone, PenTool, Palette, Layout, FileText, Compass } from "lucide-react";
import { Link } from "react-router-dom";

const ServicesSection: React.FC = () => {
  const services = [
    {
      title: "Web Development",
      description: "Custom websites designed to perform and convert, optimized for all devices and search engines.",
      icon: Globe,
      link: "/services/web-development",
    },
    {
      title: "SEO Optimization",
      description: "Improve your visibility online with our comprehensive SEO strategies and techniques.",
      icon: Search,
      link: "/services/seo-services",
    },
    {
      title: "Application Development",
      description: "Native and cross-platform applications built with cutting-edge technologies for optimal performance.",
      icon: Smartphone,
      link: "/services/application-development",
    },
    {
      title: "Graphic Design",
      description: "Visual assets that communicate your message effectively and enhance your brand image.",
      icon: PenTool,
      link: "/services/graphic-design",
    },
    {
      title: "Logo & Branding",
      description: "Create a distinctive brand identity that resonates with your audience and stands out from competitors.",
      icon: Palette,
      link: "/services/logo-branding",
    },
    {
      title: "UX/UI Design",
      description: "Create intuitive digital experiences that delight your users and drive engagement.",
      icon: Layout,
      link: "/services/ux-ui-design",
    },
    {
      title: "Content Marketing",
      description: "Create valuable content that attracts, engages, and converts your target audience.",
      icon: FileText,
      link: "/services/content-marketing",
    },
    {
      title: "Digital Strategy",
      description: "Navigate the digital landscape with confidence using our expert strategic guidance.",
      icon: Compass,
      link: "/services/digital-strategy",
    },
  ];

  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <span className="inline-block py-1 px-3 text-sm font-medium text-primary bg-primary/10 rounded-full mb-4">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 section-heading">What We Do Best</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We offer a comprehensive range of IT services designed to help businesses thrive in the digital landscape.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Link key={index} to={service.link} className="h-full">
              <div className="h-full">
                <ServiceCard
                  title={service.title}
                  description={service.description}
                  icon={service.icon}
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
