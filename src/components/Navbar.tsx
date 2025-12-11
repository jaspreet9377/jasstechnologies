
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import { QuoteForm } from "@/components/QuoteForm";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const menuItems = [
    { title: "Home", path: "/" },
    { title: "About Us", path: "/about" },
    { title: "Portfolio", path: "/portfolio" },
    { title: "Blog", path: "/blog" },
    { title: "Contact", path: "/contact" },
  ];

  const serviceItems = [
    { title: "Web Development", path: "/services/web-development" },
    { title: "Application Development", path: "/services/application-development" },
    { title: "Graphic Design", path: "/services/graphic-design" },
    { title: "Logo & Branding", path: "/services/logo-branding" },
    { title: "SEO Services", path: "/services/seo-services" },
    { title: "UX/UI Design", path: "/services/ux-ui-design" },
    { title: "Content Marketing", path: "/services/content-marketing" },
    { title: "Digital Strategy", path: "/services/digital-strategy" },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-sm shadow-md py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-3xl font-bold gradient-text">
            Jass Technologies
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            <Link
              to="/"
              className="text-foreground hover:text-primary font-medium transition-colors"
            >
              Home
            </Link>
            
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-foreground hover:text-primary font-medium bg-transparent">
                    Services
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid w-[400px] gap-3 p-4 bg-background">
                      {serviceItems.map((service) => (
                        <Link
                          key={service.path}
                          to={service.path}
                          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                        >
                          <div className="text-sm font-medium leading-none">{service.title}</div>
                        </Link>
                      ))}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
            
            {menuItems.slice(1).map((item) => (
              <Link
                key={item.title}
                to={item.path}
                className="text-foreground hover:text-primary font-medium transition-colors"
              >
                {item.title}
              </Link>
            ))}
            
            <ThemeToggle />
            <QuoteForm />
          </div>

          <div className="flex items-center gap-3 md:hidden">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-foreground focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden bg-background/95 backdrop-blur-sm absolute left-0 right-0 top-16 shadow-md animate-fade-in z-50">
            <div className="flex flex-col p-4 space-y-3">
              {menuItems.map((item) => (
                <Link
                  key={item.title}
                  to={item.path}
                  className="text-foreground hover:text-primary py-2 font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  {item.title}
                </Link>
              ))}
              
              <div className="border-t border-border pt-3">
                <div className="text-sm font-semibold text-muted-foreground mb-2 px-2">Services</div>
                {serviceItems.map((service) => (
                  <Link
                    key={service.path}
                    to={service.path}
                    className="block text-foreground hover:text-primary py-2 px-2 font-medium"
                    onClick={() => setIsOpen(false)}
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
              
              <div className="py-2 border-t border-border">
                <QuoteForm />
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
