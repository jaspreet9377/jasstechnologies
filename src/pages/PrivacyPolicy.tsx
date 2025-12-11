
import React from "react";
import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEO/SEOHead";
import { organizationSchema } from "@/utils/structuredData";

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="min-h-screen">
      <SEOHead
        title="Privacy Policy | Jass Technologies"
        description="Read our privacy policy to understand how we collect, use, and protect your personal information. We are committed to maintaining the trust of our clients."
        keywords="privacy policy, data protection, information security, Jass Technologies privacy"
        canonicalUrl="https://jasstechnologies.com/privacy-policy"
        noIndex={true}
        structuredData={[organizationSchema]}
      />
      <Navbar />
      <Breadcrumbs />

      <div className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-8 section-heading">Privacy Policy</h1>
          
          <div className="prose max-w-none">
            <p className="mb-4">Last Updated: April 27, 2025</p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">1. Introduction</h2>
            <p>
              IT Agency ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">2. Information We Collect</h2>
            <p className="mb-4">We may collect the following types of information:</p>
            <ul className="list-disc pl-6 mb-4">
              <li className="mb-2">
                <strong>Personal Information:</strong> Name, email address, phone number, company name, and other information you provide when filling out forms on our website.
              </li>
              <li className="mb-2">
                <strong>Usage Information:</strong> Information about how you use our website, including pages visited, time spent on those pages, and other statistics.
              </li>
              <li className="mb-2">
                <strong>Device Information:</strong> Information about the device you use to access our website, including hardware model, operating system, unique device identifiers, and mobile network information.
              </li>
            </ul>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">3. How We Use Your Information</h2>
            <p className="mb-4">We use the information we collect to:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Provide, maintain, and improve our services</li>
              <li>Process and respond to your inquiries and requests</li>
              <li>Send promotional materials, newsletters, and other communications</li>
              <li>Analyze usage patterns and trends to improve user experience</li>
              <li>Protect against, identify, and prevent fraud and other illegal activities</li>
            </ul>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">4. Sharing Your Information</h2>
            <p>
              We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties except as described in this Privacy Policy. We may share your information with trusted third parties who assist us in operating our website, conducting our business, or servicing you.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">5. Cookies</h2>
            <p>
              We use cookies and similar technologies to enhance your experience on our website, analyze site usage, and assist in our marketing efforts. You can control cookies through your browser settings.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">6. Your Rights</h2>
            <p className="mb-4">Depending on your location, you may have the right to:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Access and receive a copy of the personal information we hold about you</li>
              <li>Rectify any personal information that is inaccurate or incomplete</li>
              <li>Request the deletion of your personal information</li>
              <li>Object to or restrict the processing of your personal information</li>
              <li>Data portability</li>
            </ul>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">7. Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your personal information against unauthorized or unlawful processing and against accidental loss, destruction, or damage.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">8. Updates to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">9. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy or our data practices, please contact us at privacy@itagency.com.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
