import React from "react";
import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import SEOHead from "@/components/SEO/SEOHead";
import { serviceSchema, organizationSchema } from "@/utils/structuredData";
import { QuoteForm } from "@/components/QuoteForm";
import { Globe, Search, Smartphone, PenTool, Palette, Layout, FileText, Compass, ArrowRight, Star, Building, ShoppingCart, Heart, Users, Briefcase, GraduationCap } from "lucide-react";
const Services: React.FC = () => {
  const services = [{
    title: "Web Development",
    description: "Custom websites designed to perform and convert, optimized for all devices and search engines.",
    features: ["Responsive Design", "E-commerce", "CMS Integration", "Performance Optimization"],
    icon: <Globe className="h-8 w-8" />,
    linkPath: "/services/web-development",
    bgColor: "bg-gradient-to-br from-blue-50 to-blue-100",
    textColor: "text-blue-600"
  }, {
    title: "SEO Optimization",
    description: "Improve your visibility online with our comprehensive SEO strategies and techniques.",
    features: ["Keyword Research", "Technical SEO", "Content Optimization", "Link Building"],
    icon: <Search className="h-8 w-8" />,
    linkPath: "/services/seo-services",
    bgColor: "bg-gradient-to-br from-green-50 to-green-100",
    textColor: "text-green-600"
  }, {
    title: "Application Development",
    description: "Native and cross-platform applications built with cutting-edge technologies for optimal performance.",
    features: ["iOS Development", "Android Development", "Cross-platform", "App Store Optimization"],
    icon: <Smartphone className="h-8 w-8" />,
    linkPath: "/services/application-development",
    bgColor: "bg-gradient-to-br from-purple-50 to-purple-100",
    textColor: "text-purple-600"
  }, {
    title: "Graphic Design",
    description: "Visual assets that communicate your message effectively and enhance your brand image.",
    features: ["Logo Design", "Print Design", "Digital Graphics", "Brand Materials"],
    icon: <PenTool className="h-8 w-8" />,
    linkPath: "/services/graphic-design",
    bgColor: "bg-gradient-to-br from-orange-50 to-orange-100",
    textColor: "text-orange-600"
  }, {
    title: "Logo & Branding",
    description: "Create a distinctive brand identity that resonates with your audience and stands out from competitors.",
    features: ["Logo Creation", "Brand Guidelines", "Color Palettes", "Brand Strategy"],
    icon: <Palette className="h-8 w-8" />,
    linkPath: "/services/logo-branding",
    bgColor: "bg-gradient-to-br from-pink-50 to-pink-100",
    textColor: "text-pink-600"
  }, {
    title: "UX/UI Design",
    description: "Create intuitive digital experiences that delight your users and drive engagement.",
    features: ["User Research", "Wireframing", "Prototyping", "Interface Design"],
    icon: <Layout className="h-8 w-8" />,
    linkPath: "/services/ux-ui-design",
    bgColor: "bg-gradient-to-br from-indigo-50 to-indigo-100",
    textColor: "text-indigo-600"
  }, {
    title: "Content Marketing",
    description: "Create valuable content that attracts, engages, and converts your target audience.",
    features: ["Content Strategy", "Blog Writing", "Social Media", "Email Marketing"],
    icon: <FileText className="h-8 w-8" />,
    linkPath: "/services/content-marketing",
    bgColor: "bg-gradient-to-br from-teal-50 to-teal-100",
    textColor: "text-teal-600"
  }, {
    title: "Digital Strategy",
    description: "Navigate the digital landscape with confidence using our expert strategic guidance.",
    features: ["Digital Planning", "Market Analysis", "Growth Strategy", "Digital Transformation"],
    icon: <Compass className="h-8 w-8" />,
    linkPath: "/services/digital-strategy",
    bgColor: "bg-gradient-to-br from-cyan-50 to-cyan-100",
    textColor: "text-cyan-600"
  }, {
    title: "Get Started Today",
    description: "Don't see what you are looking for?",
    isCtaCard: true,
    bgColor: "bg-gradient-to-br from-gray-800 to-gray-900",
    textColor: "text-white"
  }];
  const industries = [{
    icon: <Building className="h-6 w-6" />,
    label: "Business Services"
  }, {
    icon: <ShoppingCart className="h-6 w-6" />,
    label: "E-commerce & Retail"
  }, {
    icon: <Heart className="h-6 w-6" />,
    label: "Healthcare & Medical"
  }, {
    icon: <Users className="h-6 w-6" />,
    label: "Education & Training"
  }, {
    icon: <Briefcase className="h-6 w-6" />,
    label: "Finance & Banking"
  }, {
    icon: <GraduationCap className="h-6 w-6" />,
    label: "Real Estate"
  }, {
    icon: <Globe className="h-6 w-6" />,
    label: "Travel & Tourism"
  }, {
    icon: <Palette className="h-6 w-6" />,
    label: "Creative Industries"
  }, {
    icon: <Smartphone className="h-6 w-6" />,
    label: "Technology & SaaS"
  }, {
    icon: <FileText className="h-6 w-6" />,
    label: "Legal & Professional"
  }, {
    icon: <Compass className="h-6 w-6" />,
    label: "Manufacturing"
  }, {
    icon: <Search className="h-6 w-6" />,
    label: "Non-Profit Organizations"
  }];
  const techStack = [{
    name: "React",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
  }, {
    name: "Vue.js",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg"
  }, {
    name: "Angular",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg"
  }, {
    name: "Next.js",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg"
  }, {
    name: "Svelte",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/svelte/svelte-original.svg"
  }, {
    name: "Node.js",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
  }, {
    name: "Express",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg"
  }, {
    name: "FastAPI",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg"
  }, {
    name: "Django",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg"
  }, {
    name: "Flask",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg"
  }, {
    name: "Spring Boot",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg"
  }, {
    name: "Laravel",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg"
  }, {
    name: "Ruby on Rails",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rails/rails-original-wordmark.svg"
  }, {
    name: "Python",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
  }, {
    name: "JavaScript",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
  }, {
    name: "TypeScript",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg"
  }, {
    name: "Go",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg"
  }, {
    name: "Rust",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rust/rust-original.svg"
  }, {
    name: "Java",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg"
  }, {
    name: "C#",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg"
  }, {
    name: "PHP",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg"
  }, {
    name: "MongoDB",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg"
  }, {
    name: "PostgreSQL",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg"
  }, {
    name: "MySQL",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg"
  }, {
    name: "Redis",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg"
  }, {
    name: "Elasticsearch",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/elasticsearch/elasticsearch-original.svg"
  }, {
    name: "Supabase",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg"
  }, {
    name: "Firebase",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-original.svg"
  }, {
    name: "AWS",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg"
  }, {
    name: "Google Cloud",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg"
  }, {
    name: "Azure",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg"
  }, {
    name: "Vercel",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg"
  }, {
    name: "Netlify",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/netlify/netlify-original.svg"
  }, {
    name: "Docker",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg"
  }, {
    name: "Kubernetes",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-original.svg"
  }, {
    name: "Jenkins",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg"
  }, {
    name: "GitHub Actions",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
  }, {
    name: "GitLab CI",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gitlab/gitlab-original.svg"
  }, {
    name: "Terraform",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg"
  }, {
    name: "Ansible",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ansible/ansible-original.svg"
  }, {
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
    name: "TensorFlow",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg"
  }, {
    name: "PyTorch",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg"
  }, {
    name: "OpenAI",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/OpenAI_Logo.svg/512px-OpenAI_Logo.svg.png"
  }, {
    name: "Jupyter",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg"
  }, {
    name: "Pandas",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg"
  }, {
    name: "NumPy",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg"
  }, {
    name: "Figma",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg"
  }, {
    name: "Adobe XD",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/xd/xd-original.svg"
  }, {
    name: "Sketch",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sketch/sketch-original.svg"
  }, {
    name: "Photoshop",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-original.svg"
  }, {
    name: "Illustrator",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-original.svg"
  }, {
    name: "Jest",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jest/jest-plain.svg"
  }, {
    name: "Cypress",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cypress/cypress-original.svg"
  }, {
    name: "Playwright",
    logo: "https://playwright.dev/img/playwright-logo.svg"
  }, {
    name: "Selenium",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/selenium/selenium-original.svg"
  }, {
    name: "Postman",
    logo: "https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg"
  }, {
    name: "GraphQL",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg"
  }, {
    name: "Apache Kafka",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apachekafka/apachekafka-original.svg"
  }, {
    name: "RabbitMQ",
    logo: "https://www.vectorlogo.zone/logos/rabbitmq/rabbitmq-icon.svg"
  }, {
    name: "Nginx",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg"
  }, {
    name: "Apache",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apache/apache-original.svg"
  }, {
    name: "Vite",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg"
  }, {
    name: "Webpack",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/webpack/webpack-original.svg"
  }, {
    name: "Babel",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/babel/babel-original.svg"
  }, {
    name: "ESLint",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/eslint/eslint-original.svg"
  }, {
    name: "Prettier",
    logo: "https://prettier.io/icon.png"
  }, {
    name: "Tailwind CSS",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg"
  }, {
    name: "Sass",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg"
  }, {
    name: "Less",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/less/less-plain-wordmark.svg"
  }, {
    name: "Bootstrap",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg"
  }, {
    name: "Material-UI",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/materialui/materialui-original.svg"
  }, {
    name: "Storybook",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/storybook/storybook-original.svg"
  }, {
    name: "Prisma",
    logo: "https://www.vectorlogo.zone/logos/prismaio/prismaio-icon.svg"
  }, {
    name: "Stripe",
    logo: "https://www.vectorlogo.zone/logos/stripe/stripe-icon.svg"
  }, {
    name: "PayPal",
    logo: "https://www.vectorlogo.zone/logos/paypal/paypal-icon.svg"
  }, {
    name: "Shopify",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/shopify/shopify-original.svg"
  }, {
    name: "WordPress",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-original.svg"
  }, {
    name: "Drupal",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/drupal/drupal-original.svg"
  }, {
    name: "Magento",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/magento/magento-original.svg"
  }, {
    name: "WooCommerce",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/woocommerce/woocommerce-original.svg"
  }];
  const testimonials = [{
    company: "Clutch",
    rating: 5,
    text: "Expert Development Services Delivered on Time",
    description: "Our team delivered exceptional results with development services focused on quality and speed. The project management and coordination was remarkable, providing clear timeline expectations.",
    author: "Mark Johnson",
    position: "CEO"
  }, {
    company: "Reviews",
    rating: 5,
    text: "Seamless Integration and Flawless Functionality",
    description: "The service provided was exceptional, with attention to detail and smooth communication. The integration was handled with advanced technical coordination, providing consistent results."
  }];
  return <div className="min-h-screen bg-background">
      <SEOHead
        title="Professional IT Services | Web Development, SEO & Digital Solutions"
        description="Comprehensive IT services including web development, mobile apps, SEO optimization, UI/UX design, graphic design, content marketing and digital strategy. Transform your business today."
        keywords="IT services, web development services, mobile app development, SEO optimization, UI/UX design, digital marketing, graphic design, logo design, content marketing, digital strategy"
        canonicalUrl="https://jasstechnologies.com/services"
        ogTitle="Professional IT Services - Web Development, SEO & Digital Solutions"
        ogDescription="Expert IT services: web development, mobile apps, SEO, UI/UX design, graphic design & digital marketing. 80+ technologies, proven results."
        structuredData={[
          organizationSchema,
          serviceSchema({
            name: "Professional IT Services",
            description: "Comprehensive digital solutions including web development, mobile applications, SEO optimization, and digital marketing services",
            url: "https://jasstechnologies.com/services",
            category: "Information Technology Services"
          })
        ]}
      />
      
      <Navbar />
      <Breadcrumbs />
      
      {/* Hero Section */}
      <section className=" pt-32 pb-20 bg-agency-dark">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight text-white">
              WE'RE A DIGITAL MARKETING<br />
              <span className="text-accent">AGENCY WITH EXPERTISE</span>
            </h1>
            <p className="text-xl text-primary-foreground/80 mb-12 max-w-3xl mx-auto leading-relaxed">
              At Jass Technologies, we offer a comprehensive range of digital services to scale your business, 
              enhance your online presence with cutting-edge SEO and social media marketing.
            </p>
            
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="section-heading mb-4">
              EXPLORE OUR EXPERT SERVICES
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => <Card key={index} className={`${service.bgColor} border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-full group service-card`}>
                <CardContent className="p-8 h-full flex flex-col">
                  {service.isCtaCard ? <div className="text-center h-full flex flex-col justify-center">
                      <h3 className="text-2xl font-bold mb-4 text-white">Get Started Today</h3>
                      <p className="text-primary-foreground/70 mb-8">Don't see what you are looking for?</p>
                      <Button className="primary-gradient-button font-semibold" asChild>
                        <Link to="/contact">Get In Touch</Link>
                      </Button>
                    </div> : <>
                      <div className={`${service.textColor} mb-6 service-icon`}>
                        {service.icon}
                      </div>
                      <h3 className="text-xl font-bold mb-4 text-foreground">{service.title}</h3>
                      <p className="text-muted-foreground mb-6 flex-grow">{service.description}</p>
                      <ul className="space-y-2 mb-8">
                        {service.features?.map((feature, idx) => <li key={idx} className="flex items-center text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
                            {feature}
                          </li>)}
                      </ul>
                      <Button variant="ghost" className={`${service.textColor} p-0 justify-start hover:bg-transparent group-hover:translate-x-2 transition-transform`} asChild>
                        <Link to={service.linkPath}>
                          Learn More <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </>}
                </CardContent>
              </Card>)}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Star className="h-6 w-6 text-primary mr-2" />
              <span className="text-primary font-semibold">INDUSTRIES WE SERVE</span>
            </div>
            <h2 className="section-heading">
              TRANSFORMING BUSINESSES<br />ACROSS ALL SECTORS
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {industries.map((industry, index) => <div key={index} className="flex items-center bg-card hover:bg-primary/5 transition-colors px-4 py-3 rounded-lg shadow-sm">
                <span className="text-primary mr-3">{industry.icon}</span>
                <span className="font-medium text-foreground text-sm">{industry.label}</span>
              </div>)}
          </div>
        </div>
      </section>


      {/* Tech Stack */}
      <section className="py-20 overflow-hidden bg-agency-dark">
        <div className="container mx-auto px-4 mb-12">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <Star className="h-6 w-6 text-accent mr-2" />
              <span className="text-accent font-semibold">OUR TECH STACK</span>
            </div>
          </div>
        </div>
        
        {/* First Row - Left to Right */}
        <div className="mb-8">
          <div className="flex animate-slide-left space-x-12">
            {[...techStack, ...techStack].map((tech, index) => <div key={index} className="flex-shrink-0 flex items-center bg-background rounded-lg px-6 py-4 min-w-[200px]">
                <img src={tech.logo} alt={tech.name} className="h-8 w-8 mr-3" />
                <span className="font-semibold text-foreground">{tech.name}</span>
              </div>)}
          </div>
        </div>
        
        {/* Second Row - Right to Left */}
        <div>
          <div className="flex animate-slide-right space-x-12">
            {[...techStack.slice().reverse(), ...techStack.slice().reverse()].map((tech, index) => <div key={index} className="flex-shrink-0 flex items-center bg-card rounded-lg px-6 py-4 min-w-[200px]">
                <img src={tech.logo} alt={tech.name} className="h-8 w-8 mr-3" />
                <span className="font-semibold text-card-foreground">{tech.name}</span>
              </div>)}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      
      
      <Footer />
    </div>;
};
export default Services;