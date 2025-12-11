
import React from "react";

const StatsSection: React.FC = () => {
  const stats = [
    { count: "200+", label: "Happy Clients" },
    { count: "500+", label: "Projects Completed" },
    { count: "10+", label: "Years of Experience" },
    { count: "25+", label: "Team Members" },
  ];

  return (
    <section className="py-20 bg-agency-primary text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="p-6">
              <div className="text-4xl md:text-5xl font-bold mb-2">{stat.count}</div>
              <div className="text-sm md:text-base font-medium opacity-80">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
