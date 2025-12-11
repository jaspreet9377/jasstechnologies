import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle, Users, Target, Award } from "lucide-react";
import SEOHead from "@/components/SEO/SEOHead";
import { organizationSchema } from "@/utils/structuredData";
interface TeamMemberProps {
  name: string;
  position: string;
  bio: string;
  initial: string;
}
const TeamMember: React.FC<TeamMemberProps> = ({
  name,
  position,
  bio,
  initial
}) => {
  return <div className="bg-card rounded-lg shadow-md p-6 text-center">
      <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center text-primary text-2xl font-bold mx-auto mb-4">
        {initial}
      </div>
      <h3 className="text-xl font-bold mb-1 text-foreground">{name}</h3>
      <p className="text-primary mb-3">{position}</p>
      <p className="text-muted-foreground">{bio}</p>
    </div>;
};
const About: React.FC = () => {
  const [showJobModal, setShowJobModal] = useState(false);
  const [jobFormData, setJobFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    message: '',
    resume: null as File | null
  });
  const teamMembers = [{
    name: "David Mitchell",
    position: "CEO & Founder",
    bio: "With over 15 years in the tech industry, David has led multiple successful IT ventures before founding our agency.",
    initial: "DM"
  }, {
    name: "Sarah Johnson",
    position: "Creative Director",
    bio: "Sarah brings 10 years of design expertise, ensuring every project meets the highest aesthetic standards.",
    initial: "SJ"
  }, {
    name: "Michael Chen",
    position: "Lead Developer",
    bio: "Michael is an expert in multiple programming languages with a passion for clean, efficient code.",
    initial: "MC"
  }, {
    name: "Olivia Rodriguez",
    position: "SEO Specialist",
    bio: "Olivia has helped numerous businesses improve their online visibility through strategic SEO implementations.",
    initial: "OR"
  }];
  const handleJobSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Job application submitted:', jobFormData);
    alert('Thank you for your application! We will review it and get back to you soon.');
    setShowJobModal(false);
  };
  return <div className="min-h-screen">
      <SEOHead
        title="About Us | Jass Technologies - Our Story & Expert Team"
        description="Meet our talented team of IT professionals. Learn about our mission, values, and how we've been transforming businesses through innovative technology solutions since 2020."
        keywords="IT agency team, tech experts, company history, IT professionals, digital solutions team, about Jass Technologies, technology company"
        canonicalUrl="https://jasstechnologies.com/about"
        ogTitle="About Jass Technologies - Expert IT Team & Company Story"
        ogDescription="Discover our journey, mission, and the expert team behind Jass Technologies. Transforming businesses through innovative digital solutions."
        structuredData={[organizationSchema]}
      />
      
      <Navbar />
      <Breadcrumbs />
      
      {/* Hero Section */}
      <div className="bg-agency-dark text-white pt-28 pb-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Us</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Learn more about our company, our mission, and the team behind our success.
          </p>
        </div>
      </div>
      
      {/* Our Story Section */}
      <div className="py-16 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block py-1 px-3 text-sm font-medium text-primary bg-primary/10 rounded-full mb-4">
                Our Story
              </span>
              <h2 className="text-3xl font-bold mb-6 text-foreground">How We Got Started</h2>
              <p className="text-muted-foreground mb-4">
                Founded in 2010, IT Agency began with a simple mission: to help businesses harness the power of technology to grow and succeed. What started as a small team of passionate tech enthusiasts has grown into a full-service IT agency with a reputation for excellence.
              </p>
              <p className="text-muted-foreground mb-4">
                Over the years, we've evolved with the rapidly changing digital landscape, continuously expanding our services and refining our expertise to meet the diverse needs of our clients.
              </p>
              <p className="text-muted-foreground mb-6">
                Today, we pride ourselves on being at the forefront of digital innovation, delivering cutting-edge solutions that drive tangible results for businesses of all sizes.
              </p>
            </div>
            <div>
              <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c" alt="Our team working together" className="rounded-lg shadow-xl" />
            </div>
          </div>
        </div>
      </div>
      
      {/* Mission & Vision */}
      <div className="py-16 bg-muted">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <span className="inline-block py-1 px-3 text-sm font-medium text-primary bg-background rounded-full mb-4">
              Our Purpose
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Mission & Vision</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-card p-8 rounded-lg shadow-md">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <Target className="text-primary h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-foreground">Our Mission</h3>
              <p className="text-muted-foreground">
                To empower businesses through innovative digital solutions that drive growth, improve efficiency, and create exceptional user experiences. We are committed to delivering high-quality services that exceed client expectations and help them achieve their strategic objectives.
              </p>
            </div>
            
            <div className="bg-card p-8 rounded-lg shadow-md">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <Award className="text-primary h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-foreground">Our Vision</h3>
              <p className="text-muted-foreground">
                To be recognized as the leading IT agency known for innovation, quality, and client satisfaction. We aspire to build long-term partnerships with our clients, continuously evolve our expertise, and make a positive impact through technology solutions that matter.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Core Values */}
      <div className="py-16 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <span className="inline-block py-1 px-3 text-sm font-medium text-primary bg-primary/10 rounded-full mb-4">
              What We Stand For
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Our Core Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              These principles guide our work and define our culture.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[{
            title: "Excellence",
            description: "We strive for excellence in everything we do, from project execution to client service."
          }, {
            title: "Innovation",
            description: "We embrace new technologies and creative approaches to solve complex business challenges."
          }, {
            title: "Integrity",
            description: "We maintain the highest ethical standards and build relationships based on trust and honesty."
          }, {
            title: "Collaboration",
            description: "We believe great ideas come from teamwork and close collaboration with our clients."
          }].map((value, index) => <div key={index} className="p-6 border border-border rounded-lg bg-card">
                <CheckCircle className="text-primary h-10 w-10 mb-4" />
                <h3 className="text-xl font-bold mb-2 text-foreground">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>)}
          </div>
        </div>
      </div>
      
      {/* Our Team */}
      
      
      {/* Job Application Modal */}
      {showJobModal && <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold">Join Our Team</h3>
              <button onClick={() => setShowJobModal(false)} className="text-gray-500 hover:text-gray-700">
                ✕
              </button>
            </div>
            
            <form onSubmit={handleJobSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name *
                </label>
                <input type="text" required className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-agency-primary" value={jobFormData.name} onChange={e => setJobFormData({
              ...jobFormData,
              name: e.target.value
            })} />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email *
                </label>
                <input type="email" required className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-agency-primary" value={jobFormData.email} onChange={e => setJobFormData({
              ...jobFormData,
              email: e.target.value
            })} />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone
                </label>
                <input type="tel" className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-agency-primary" value={jobFormData.phone} onChange={e => setJobFormData({
              ...jobFormData,
              phone: e.target.value
            })} />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Position You're Interested In *
                </label>
                <input type="text" required className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-agency-primary" value={jobFormData.position} onChange={e => setJobFormData({
              ...jobFormData,
              position: e.target.value
            })} />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-agency-primary" rows={4} value={jobFormData.message} onChange={e => setJobFormData({
              ...jobFormData,
              message: e.target.value
            })}></textarea>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Resume *
                </label>
                <input type="file" required accept=".pdf,.doc,.docx" className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-agency-primary" onChange={e => setJobFormData({
              ...jobFormData,
              resume: e.target.files?.[0] || null
            })} />
                <p className="text-sm text-gray-500 mt-1">
                  Accepted formats: PDF, DOC, DOCX
                </p>
              </div>
              
              <Button type="submit" className="w-full bg-agency-primary hover:bg-agency-secondary text-white">
                Submit Application
              </Button>
            </form>
          </div>
        </div>}
      
      <Footer />
    </div>;
};
export default About;