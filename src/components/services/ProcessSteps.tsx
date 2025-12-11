
import React from "react";
import { Button } from "@/components/ui/button";
import { Search, Layout, Code, CircleCheck, Rocket, Layers } from "lucide-react";

interface ProcessStep {
  title: string;
  description: string;
  icon: string;
}

interface ProcessStepsProps {
  processHeading: string;
  processSteps: ProcessStep[];
  isAdmin?: boolean;
  onEdit?: (updates: {
    processHeading?: string,
    processSteps?: ProcessStep[]
  }) => void;
}

const ProcessSteps: React.FC<ProcessStepsProps> = ({
  processHeading,
  processSteps,
  isAdmin = false,
  onEdit
}) => {
  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case "Search": return <Search className="w-10 h-10 text-teal-500" />;
      case "Layout": return <Layout className="w-10 h-10 text-teal-500" />;
      case "Code": return <Code className="w-10 h-10 text-teal-500" />;
      case "CircleCheck": return <CircleCheck className="w-10 h-10 text-teal-500" />;
      case "Rocket": return <Rocket className="w-10 h-10 text-teal-500" />;
      case "Layers": return <Layers className="w-10 h-10 text-teal-500" />;
      default: return <Code className="w-10 h-10 text-teal-500" />;
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          {isAdmin && onEdit && (
            <Button 
              onClick={() => {
                const newHeading = prompt("Edit process heading:", processHeading);
                if (newHeading) {
                  onEdit({processHeading: newHeading});
                }
              }}
              className="mb-4 bg-yellow-500 hover:bg-yellow-600 text-black"
              size="sm"
            >
              Edit Heading
            </Button>
          )}
          <h2 className="text-3xl font-bold mb-3">{processHeading}</h2>
          <div className="h-1 w-24 bg-teal-600 mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Our proven development methodology ensures high-quality, on-time delivery for every project.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {processSteps.map((step: ProcessStep, index: number) => (
            <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden transform transition-all hover:-translate-y-2 hover:shadow-xl">
              <div className="p-1 bg-gradient-to-r from-teal-400 to-cyan-500"></div>
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-14 h-14 flex items-center justify-center rounded-full bg-teal-50 mr-4">
                    {getIconComponent(step.icon)}
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between">
                      <h3 className="text-xl font-bold text-gray-800">
                        {isAdmin && onEdit ? (
                          <span 
                            className="cursor-pointer hover:text-teal-600" 
                            onClick={() => {
                              const newTitle = prompt("Edit step title:", step.title);
                              if (newTitle) {
                                const updatedSteps = [...processSteps];
                                updatedSteps[index] = {...step, title: newTitle};
                                onEdit({processSteps: updatedSteps});
                              }
                            }}
                          >
                            {step.title} ✏️
                          </span>
                        ) : (
                          step.title
                        )}
                      </h3>
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-teal-500 text-white text-sm font-bold ml-2">
                        {index + 1}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 pl-0 lg:pl-[4.5rem]">
                  {isAdmin && onEdit ? (
                    <span 
                      className="cursor-pointer hover:text-teal-600" 
                      onClick={() => {
                        const newDesc = prompt("Edit step description:", step.description);
                        if (newDesc) {
                          const updatedSteps = [...processSteps];
                          updatedSteps[index] = {...step, description: newDesc};
                          onEdit({processSteps: updatedSteps});
                        }
                      }}
                    >
                      {step.description} ✏️
                    </span>
                  ) : (
                    step.description
                  )}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        {isAdmin && onEdit && (
          <div className="text-center mt-8">
            <Button 
              onClick={() => {
                const newTitle = prompt("New step title:");
                const newDesc = prompt("New step description:");
                const iconOptions = ["Search", "Layout", "Code", "CircleCheck", "Rocket", "Layers"];
                const iconIndex = parseInt(prompt(`Icon (1-6):\n1: Search\n2: Layout\n3: Code\n4: CircleCheck\n5: Rocket\n6: Layers`) || "3");
                const icon = iconOptions[Math.min(iconIndex - 1, 5)];
                
                if (newTitle && newDesc) {
                  const updatedSteps = [...processSteps];
                  updatedSteps.push({
                    title: newTitle,
                    description: newDesc,
                    icon: icon
                  });
                  onEdit({processSteps: updatedSteps});
                }
              }}
              className="bg-teal-600 hover:bg-teal-700"
            >
              Add Process Step
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProcessSteps;
