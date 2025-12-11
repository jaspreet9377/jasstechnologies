
import React from "react";
import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEO/SEOHead";
import { organizationSchema } from "@/utils/structuredData";

const TermsAndConditions: React.FC = () => {
  return (
    <div className="min-h-screen">
      <SEOHead
        title="Terms and Conditions | Jass Technologies"
        description="Review our terms and conditions for using Jass Technologies services. Understanding our service agreement and client responsibilities."
        keywords="terms and conditions, service agreement, Jass Technologies terms, legal terms"
        canonicalUrl="https://jasstechnologies.com/terms-and-conditions"
        noIndex={true}
        structuredData={[organizationSchema]}
      />
      <Navbar />
      <Breadcrumbs />

      <div className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-8 section-heading">Terms and Conditions</h1>
          
          <div className="prose max-w-none">
            <p className="mb-4">Last Updated: April 27, 2025</p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">1. Agreement to Terms</h2>
            <p>
              By accessing or using the services of IT Agency ("we," "our," or "us"), you agree to be bound by these Terms and Conditions. If you do not agree to these Terms, you may not access or use our services.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">2. Services</h2>
            <p>
              IT Agency provides various digital services, including but not limited to web development, SEO optimization, application development, graphic design, logo and branding, UX/UI design, content marketing, and digital strategy. The specific services to be provided will be outlined in a separate agreement or statement of work.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">3. Client Responsibilities</h2>
            <p className="mb-4">Clients are responsible for:</p>
            <ul className="list-disc pl-6 mb-4">
              <li className="mb-2">Providing accurate and complete information necessary for the performance of services</li>
              <li className="mb-2">Reviewing and approving deliverables in a timely manner</li>
              <li className="mb-2">Ensuring they have the necessary rights to materials provided to us</li>
              <li className="mb-2">Making payments in accordance with the agreed-upon terms</li>
            </ul>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">4. Intellectual Property</h2>
            <p className="mb-4">
              Upon full payment, clients will own the deliverables specifically created for them, except for:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li className="mb-2">Third-party materials that may be incorporated into the deliverables</li>
              <li className="mb-2">Our pre-existing intellectual property</li>
              <li className="mb-2">Tools, methods, and processes used to create the deliverables</li>
            </ul>
            <p>
              We reserve the right to use the deliverables for promotional purposes, unless otherwise agreed in writing.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">5. Payment Terms</h2>
            <p>
              Payment terms will be specified in the service agreement. Unless otherwise stated, invoices are due within 30 days of issuance. Late payments may incur interest charges and could result in suspension of services.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">6. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, IT Agency shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">7. Confidentiality</h2>
            <p>
              Both parties agree to maintain the confidentiality of any proprietary or sensitive information shared during the course of the business relationship.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">8. Termination</h2>
            <p>
              Either party may terminate the service agreement with written notice if the other party materially breaches the agreement and fails to remedy such breach within a reasonable time. Clients will be responsible for payment for all services rendered up to the termination date.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">9. Governing Law</h2>
            <p>
              These Terms and any separate agreements shall be governed by and construed in accordance with the laws of [Jurisdiction].
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">10. Changes to Terms</h2>
            <p>
              We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting on our website.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">11. Contact Us</h2>
            <p>
              If you have any questions about these Terms, please contact us at legal@itagency.com.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default TermsAndConditions;
