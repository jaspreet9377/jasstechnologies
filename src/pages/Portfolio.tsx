import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import SEOHead from "@/components/SEO/SEOHead";
import { organizationSchema } from "@/utils/structuredData";

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  client: string;
  technology: string[];
  link: string;
}

const Portfolio: React.FC = () => {
  const projectsData: Project[] = [
    // Web Development Projects
    {
      id: 1,
      title: "E-Commerce Platform Redesign",
      category: "Web Development",
      description: "Complete redesign and development of an e-commerce platform, resulting in a 40% increase in conversion rates and improved user experience.",
      image: "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?auto=format&fit=crop&w=800&h=600",
      client: "GadgetWorld",
      technology: ["React", "Node.js", "MongoDB", "AWS"],
      link: "#",
    },
    {
      id: 2,
      title: "B2B SaaS Web Application",
      category: "Web Development",
      description: "Designed and developed a complex B2B SaaS platform for project management and team collaboration with advanced analytics.",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&h=600",
      client: "TeamFlow",
      technology: ["Vue.js", "Laravel", "MySQL", "Docker"],
      link: "#",
    },
    {
      id: 3,
      title: "Real Estate Portal",
      category: "Web Development",
      description: "Built a comprehensive real estate platform with property listings, virtual tours, and advanced search functionality.",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&h=600",
      client: "PropertyHub",
      technology: ["Next.js", "PostgreSQL", "Stripe", "AWS S3"],
      link: "#",
    },
    {
      id: 4,
      title: "Healthcare Management System",
      category: "Web Development",
      description: "Developed a secure healthcare management system with patient records, appointment scheduling, and telemedicine features.",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?auto=format&fit=crop&w=800&h=600",
      client: "MedCare Solutions",
      technology: ["React", "Django", "PostgreSQL", "WebRTC"],
      link: "#",
    },
    {
      id: 5,
      title: "Educational Learning Platform",
      category: "Web Development",
      description: "Created an interactive online learning platform with video streaming, quizzes, and progress tracking for students.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&h=600",
      client: "EduTech Pro",
      technology: ["Angular", "Node.js", "MongoDB", "Socket.io"],
      link: "#",
    },

    // Application Development Projects
    {
      id: 6,
      title: "Mobile Fitness Tracking App",
      category: "Application Development",
      description: "Developed a cross-platform mobile app for fitness tracking with workout planning, progress tracking, and social sharing.",
      image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&w=800&h=600",
      client: "FitLife",
      technology: ["React Native", "Firebase", "Redux"],
      link: "#",
    },
    {
      id: 7,
      title: "Food Delivery Mobile App",
      category: "Application Development",
      description: "Built a comprehensive food delivery app with real-time tracking, payment integration, and restaurant management system.",
      image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=800&h=600",
      client: "QuickBite",
      technology: ["Flutter", "Node.js", "MongoDB", "Stripe"],
      link: "#",
    },
    {
      id: 8,
      title: "Financial Planning App",
      category: "Application Development",
      description: "Created a personal finance app with budget tracking, investment analysis, and financial goal setting features.",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=800&h=600",
      client: "MoneyWise",
      technology: ["React Native", "GraphQL", "PostgreSQL"],
      link: "#",
    },
    {
      id: 9,
      title: "Travel Companion App",
      category: "Application Development",
      description: "Developed a travel planning app with itinerary management, local recommendations, and offline map functionality.",
      image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&h=600",
      client: "WanderGuide",
      technology: ["Swift", "Kotlin", "Firebase", "Google Maps API"],
      link: "#",
    },
    {
      id: 10,
      title: "Task Management Mobile App",
      category: "Application Development",
      description: "Built a productivity app for teams with task assignment, time tracking, and collaboration features.",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=800&h=600",
      client: "TaskMaster Pro",
      technology: ["React Native", "Node.js", "Redis", "WebSocket"],
      link: "#",
    },

    // UX/UI Design Projects
    {
      id: 11,
      title: "Banking App UI/UX Redesign",
      category: "UX/UI Design",
      description: "Redesigned the user interface for a mobile banking app, improving user satisfaction by 60% and reducing support tickets.",
      image: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?auto=format&fit=crop&w=800&h=600",
      client: "SecureBank",
      technology: ["Figma", "Adobe XD", "Principle", "InVision"],
      link: "#",
    },
    {
      id: 12,
      title: "E-learning Platform Design",
      category: "UX/UI Design",
      description: "Created an intuitive user experience for an online learning platform with focus on accessibility and engagement.",
      image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=800&h=600",
      client: "LearnHub",
      technology: ["Sketch", "Figma", "Zeplin", "Maze"],
      link: "#",
    },
    {
      id: 13,
      title: "Healthcare Dashboard Design",
      category: "UX/UI Design",
      description: "Designed a comprehensive dashboard for healthcare professionals with data visualization and patient management tools.",
      image: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=800&h=600",
      client: "HealthTech Solutions",
      technology: ["Adobe XD", "Figma", "Framer", "Hotjar"],
      link: "#",
    },
    {
      id: 14,
      title: "SaaS Platform Interface",
      category: "UX/UI Design",
      description: "Developed a clean and modern interface for a project management SaaS platform with emphasis on user workflow optimization.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&h=600",
      client: "ProjectSync",
      technology: ["Figma", "Adobe Creative Suite", "Marvel"],
      link: "#",
    },
    {
      id: 15,
      title: "E-commerce Mobile UI",
      category: "UX/UI Design",
      description: "Crafted a mobile-first shopping experience with personalized recommendations and streamlined checkout process.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&h=600",
      client: "ShopEasy",
      technology: ["Sketch", "Principle", "Flinto", "Lottie"],
      link: "#",
    },

    // Digital Strategy Projects
    {
      id: 16,
      title: "Digital Transformation Strategy",
      category: "Digital Strategy",
      description: "Developed a comprehensive digital transformation roadmap for a traditional manufacturing company, increasing efficiency by 45%.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&h=600",
      client: "Industrial Corp",
      technology: ["Market Analysis", "Process Automation", "Cloud Migration"],
      link: "#",
    },
    {
      id: 17,
      title: "Omnichannel Customer Experience",
      category: "Digital Strategy",
      description: "Created an integrated customer experience strategy across multiple touchpoints, improving customer retention by 35%.",
      image: "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=800&h=600",
      client: "RetailMax",
      technology: ["Customer Journey Mapping", "CRM Integration", "Analytics"],
      link: "#",
    },
    {
      id: 18,
      title: "Data-Driven Marketing Strategy",
      category: "Digital Strategy",
      description: "Implemented a data-driven marketing approach with predictive analytics, resulting in 50% improvement in campaign ROI.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&h=600",
      client: "MarketLeader",
      technology: ["Data Analytics", "Marketing Automation", "AI/ML"],
      link: "#",
    },
    {
      id: 19,
      title: "Digital Innovation Framework",
      category: "Digital Strategy",
      description: "Established a digital innovation framework for a financial services company to accelerate digital product development.",
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&h=600",
      client: "FinanceForward",
      technology: ["Innovation Labs", "Agile Methodology", "Design Thinking"],
      link: "#",
    },
    {
      id: 20,
      title: "Cloud Migration Strategy",
      category: "Digital Strategy",
      description: "Designed and executed a comprehensive cloud migration strategy, reducing operational costs by 40% while improving scalability.",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&h=600",
      client: "TechStart Inc",
      technology: ["AWS", "Azure", "DevOps", "Security Assessment"],
      link: "#",
    },

    // Graphic Design Projects
    {
      id: 21,
      title: "Corporate Brand Identity",
      category: "Graphic Design",
      description: "Created a complete brand identity package including logo design, color palette, typography, and brand guidelines.",
      image: "https://images.unsplash.com/photo-1600267204091-5c1ab8b10c02?auto=format&fit=crop&w=800&h=600",
      client: "InnovateFinance",
      technology: ["Adobe Illustrator", "Adobe Photoshop"],
      link: "#",
    },
    {
      id: 22,
      title: "Marketing Campaign Design",
      category: "Graphic Design",
      description: "Designed a comprehensive marketing campaign with print and digital materials for a product launch.",
      image: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?auto=format&fit=crop&w=800&h=600",
      client: "LaunchPad Marketing",
      technology: ["Adobe Creative Suite", "InDesign", "After Effects"],
      link: "#",
    },
    {
      id: 23,
      title: "Event Branding Package",
      category: "Graphic Design",
      description: "Created complete visual identity for a tech conference including signage, merchandise, and digital assets.",
      image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=800&h=600",
      client: "TechConf 2024",
      technology: ["Illustrator", "Photoshop", "InDesign"],
      link: "#",
    },
    {
      id: 24,
      title: "Product Packaging Design",
      category: "Graphic Design",
      description: "Designed premium packaging for a luxury skincare brand with focus on sustainability and brand storytelling.",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?auto=format&fit=crop&w=800&h=600",
      client: "LuxSkin Beauty",
      technology: ["Adobe Illustrator", "3D Mockups", "Color Management"],
      link: "#",
    },
    {
      id: 25,
      title: "Annual Report Design",
      category: "Graphic Design",
      description: "Created visually compelling annual report with infographics and data visualization for a nonprofit organization.",
      image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?auto=format&fit=crop&w=800&h=600",
      client: "Global Impact Foundation",
      technology: ["InDesign", "Illustrator", "Data Visualization"],
      link: "#",
    },

    // Logo & Branding Projects
    {
      id: 26,
      title: "Restaurant Branding",
      category: "Logo & Branding",
      description: "Developed a distinctive brand identity for a new restaurant, including logo, menu design, signage, and marketing materials.",
      image: "https://images.unsplash.com/photo-1516876437184-593fda40c542?auto=format&fit=crop&w=800&h=600",
      client: "Savory Bistro",
      technology: ["Adobe Illustrator", "Adobe InDesign"],
      link: "#",
    },
    {
      id: 27,
      title: "Tech Startup Logo Design",
      category: "Logo & Branding",
      description: "Created a modern and scalable logo system for a tech startup with comprehensive brand guidelines and applications.",
      image: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&w=800&h=600",
      client: "AI Innovations",
      technology: ["Illustrator", "Brand Strategy", "Typography"],
      link: "#",
    },
    {
      id: 28,
      title: "Fashion Brand Identity",
      category: "Logo & Branding",
      description: "Designed elegant brand identity for a luxury fashion brand including logo, patterns, and packaging design.",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&h=600",
      client: "Elegance Couture",
      technology: ["Adobe Creative Suite", "Typography", "Color Theory"],
      link: "#",
    },
    {
      id: 29,
      title: "Healthcare Brand Redesign",
      category: "Logo & Branding",
      description: "Rebranded a healthcare clinic with focus on trust, professionalism, and patient-centered care approach.",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=800&h=600",
      client: "CareFirst Medical",
      technology: ["Logo Design", "Brand Guidelines", "Signage Design"],
      link: "#",
    },
    {
      id: 30,
      title: "Environmental NGO Branding",
      category: "Logo & Branding",
      description: "Created impactful brand identity for an environmental organization with focus on sustainability and global impact.",
      image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&h=600",
      client: "Green Future Alliance",
      technology: ["Sustainable Design", "Symbol Design", "Brand Strategy"],
      link: "#",
    },

    // SEO Services Projects
    {
      id: 31,
      title: "E-commerce SEO Optimization",
      category: "SEO Services",
      description: "Comprehensive SEO strategy that improved organic traffic by 75% within 6 months, including keyword optimization and technical SEO.",
      image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=800&h=600",
      client: "HealthPlus",
      technology: ["SEO", "Content Marketing", "Analytics"],
      link: "#",
    },
    {
      id: 32,
      title: "Local Business SEO Campaign",
      category: "SEO Services",
      description: "Implemented local SEO strategy for a chain of restaurants, achieving #1 ranking in local search results across 15 locations.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&h=600",
      client: "Urban Eats",
      technology: ["Local SEO", "Google My Business", "Citation Building"],
      link: "#",
    },
    {
      id: 33,
      title: "SaaS Platform SEO Strategy",
      category: "SEO Services",
      description: "Developed content-driven SEO strategy for B2B SaaS company, increasing qualified leads by 120% through organic search.",
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&h=600",
      client: "CloudSync Pro",
      technology: ["Technical SEO", "Content Strategy", "Link Building"],
      link: "#",
    },
    {
      id: 34,
      title: "E-learning Platform SEO",
      category: "SEO Services",
      description: "Executed comprehensive SEO audit and optimization for an online education platform, improving search visibility by 200%.",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&h=600",
      client: "EduMaster Online",
      technology: ["SEO Audit", "Content Optimization", "Schema Markup"],
      link: "#",
    },
    {
      id: 35,
      title: "Healthcare Practice SEO",
      category: "SEO Services",
      description: "Optimized online presence for a medical practice, resulting in 85% increase in appointment bookings through organic search.",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?auto=format&fit=crop&w=800&h=600",
      client: "Advanced Medical Care",
      technology: ["Medical SEO", "Local Citations", "Content Marketing"],
      link: "#",
    },

    // Content Marketing Projects
    {
      id: 36,
      title: "B2B Content Marketing Strategy",
      category: "Content Marketing",
      description: "Developed comprehensive content marketing strategy for tech company, generating 300% increase in qualified leads.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&h=600",
      client: "TechSolutions Inc",
      technology: ["Content Strategy", "Blog Writing", "Social Media"],
      link: "#",
    },
    {
      id: 37,
      title: "E-commerce Content Campaign",
      category: "Content Marketing",
      description: "Created engaging content campaign for fashion e-commerce brand, increasing brand awareness and sales by 150%.",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&h=600",
      client: "StyleHub Fashion",
      technology: ["Video Content", "Influencer Marketing", "Email Campaigns"],
      link: "#",
    },
    {
      id: 38,
      title: "Financial Services Content Hub",
      category: "Content Marketing",
      description: "Built educational content hub for financial advisory firm, establishing thought leadership and attracting high-value clients.",
      image: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?auto=format&fit=crop&w=800&h=600",
      client: "WealthWise Advisors",
      technology: ["Educational Content", "Webinars", "Whitepapers"],
      link: "#",
    },
    {
      id: 39,
      title: "Healthcare Content Marketing",
      category: "Content Marketing",
      description: "Developed patient education content strategy for medical group, improving patient engagement and trust scores by 90%.",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=800&h=600",
      client: "Community Health Partners",
      technology: ["Patient Education", "Video Marketing", "Social Media"],
      link: "#",
    },
    {
      id: 40,
      title: "SaaS Product Content Strategy",
      category: "Content Marketing",
      description: "Created product-focused content marketing strategy including tutorials, case studies, and thought leadership content.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&h=600",
      client: "DataAnalytics Pro",
      technology: ["Product Marketing", "Case Studies", "Tutorial Videos"],
      link: "#",
    },
  ];

  const categories = ["All", "Web Development", "Application Development", "UX/UI Design", "Digital Strategy", "Graphic Design", "Logo & Branding", "SEO Services", "Content Marketing"];
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = activeCategory === "All"
    ? projectsData
    : projectsData.filter(project => project.category === activeCategory);

  return (
    <div className="min-h-screen">
      <SEOHead
        title="Portfolio | Jass Technologies - Our Success Stories & Projects"
        description="Explore our portfolio of successful digital projects. See how we've helped businesses achieve their goals through innovative web development, SEO, and IT solutions."
        keywords="IT portfolio, web development projects, digital transformation cases, SEO success stories, mobile app portfolio, design portfolio"
        canonicalUrl="https://jasstechnologies.com/portfolio"
        ogTitle="Jass Technologies Portfolio - Success Stories & Digital Projects"
        ogDescription="Discover our impressive portfolio of web development, mobile apps, SEO campaigns and digital solutions that have transformed businesses."
        structuredData={[organizationSchema]}
      />
      
      <Navbar />
      <Breadcrumbs />
      
      {/* Hero Section */}
      <div className="bg-agency-dark text-white pt-28 pb-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Portfolio</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Explore our recent projects and see how we've helped businesses achieve their goals.
          </p>
        </div>
      </div>
      
      {/* Portfolio Filter */}
      <div className="bg-background py-16">
        <div className="container mx-auto px-4 md:px-6">
          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full transition-colors ${
                  activeCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          
          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map(project => (
              <div
                key={project.id}
                className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-border"
              >
                <div
                  className="h-64 bg-cover bg-center"
                  style={{ backgroundImage: `url(${project.image})` }}
                ></div>
                <div className="p-6">
                  <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full mb-3">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-bold mb-2 text-foreground">{project.title}</h3>
                  <p className="text-muted-foreground mb-4 line-clamp-3">{project.description}</p>
                  <Button
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary/10"
                    onClick={() => setSelectedProject(project)}
                  >
                    View Project
                  </Button>
                </div>
              </div>
            ))}
          </div>
          
          {/* Project Modal */}
          {selectedProject && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-card rounded-lg max-w-4xl max-h-[90vh] overflow-y-auto border border-border">
                <div className="p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-2xl font-bold text-foreground">{selectedProject.title}</h3>
                    <button
                      onClick={() => setSelectedProject(null)}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      ✕
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <img 
                        src={selectedProject.image} 
                        alt={selectedProject.title} 
                        className="rounded-lg w-full"
                      />
                    </div>
                    <div>
                      <p className="text-muted-foreground mb-4">{selectedProject.description}</p>
                      
                      <div className="mb-4">
                        <h4 className="font-semibold mb-2 text-foreground">Client:</h4>
                        <p className="text-muted-foreground">{selectedProject.client}</p>
                      </div>
                      
                      <div className="mb-4">
                        <h4 className="font-semibold mb-2 text-foreground">Category:</h4>
                        <p className="text-muted-foreground">{selectedProject.category}</p>
                      </div>
                      
                      <div className="mb-6">
                        <h4 className="font-semibold mb-2 text-foreground">Technologies Used:</h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedProject.technology.map((tech, index) => (
                            <span
                              key={index}
                              className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <a
                        href={selectedProject.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-primary hover:text-primary/80"
                      >
                        <ExternalLink className="h-4 w-4 mr-1" />
                        Visit Project
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* CTA Section */}
      <div className="bg-muted py-16">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl font-bold mb-6 text-foreground">Ready to Start Your Project?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's discuss how we can help bring your vision to life with our expertise in digital solutions.
          </p>
          <Link to="/contact">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Contact Us Today
            </Button>
          </Link>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Portfolio;
