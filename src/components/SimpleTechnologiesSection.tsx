
import React from "react";

interface Technology {
  name: string;
  category: string;
  icon?: string;
  image?: string;
}

interface SimpleTechnologiesSectionProps {
  technologies: Technology[];
  heading?: string;
  title?: string;
  description?: string;
}

const SimpleTechnologiesSection: React.FC<SimpleTechnologiesSectionProps> = ({
  technologies,
  heading,
  title,
  description,
}) => {
  const displayTitle = heading || title || "Technologies";

  // Group technologies by category
  const frontendTech = technologies.filter(t => t.category === 'frontend');
  const backendTech = technologies.filter(t => t.category === 'backend');
  const devopsTech = technologies.filter(t => t.category === 'devops' || !t.category);

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-3">{displayTitle}</h2>
          <div className="h-1 w-24 bg-teal-600 mx-auto mb-6"></div>
          {description && (
            <p className="text-gray-600 max-w-2xl mx-auto">
              {description}
            </p>
          )}
          {!description && (
            <p className="text-gray-600 max-w-2xl mx-auto">
              We leverage the latest technologies to build modern, scalable, and high-performance solutions.
            </p>
          )}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Show categories conditionally based on if tech exists for that category */}
          {frontendTech.length > 0 && (
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-center mb-4 text-teal-600 border-b pb-2">Frontend</h3>
              <div className="flex flex-wrap gap-2 justify-center">
                {frontendTech.map((tech, index) => (
                  <div 
                    key={`frontend-${index}`}
                    className="bg-teal-50 text-teal-700 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {tech.name}
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* Backend */}
          {backendTech.length > 0 && (
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-center mb-4 text-blue-600 border-b pb-2">Backend</h3>
              <div className="flex flex-wrap gap-2 justify-center">
                {backendTech.map((tech, index) => (
                  <div 
                    key={`backend-${index}`}
                    className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {tech.name}
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* DevOps */}
          {devopsTech.length > 0 && (
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-center mb-4 text-purple-600 border-b pb-2">DevOps</h3>
              <div className="flex flex-wrap gap-2 justify-center">
                {devopsTech.map((tech, index) => (
                  <div 
                    key={`devops-${index}`}
                    className="bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {tech.name}
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* If no categories found, show all technologies without categories */}
          {frontendTech.length === 0 && backendTech.length === 0 && devopsTech.length === 0 && (
            <div className="bg-white p-6 rounded-lg shadow-md col-span-3">
              <div className="flex flex-wrap gap-2 justify-center">
                {technologies.map((tech, index) => (
                  <div 
                    key={`tech-${index}`}
                    className="bg-gray-50 text-gray-700 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {tech.name}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default SimpleTechnologiesSection;
