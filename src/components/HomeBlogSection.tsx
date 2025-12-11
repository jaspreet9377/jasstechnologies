
import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const HomeBlogSection: React.FC = () => {
  const latestPosts = [
    {
      id: 1,
      title: "The Future of Web Development in 2025",
      excerpt: "Discover the latest trends and technologies shaping the future of web development",
      date: "April 15, 2025",
      image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b",
    },
    {
      id: 2,
      title: "SEO Best Practices for Better Rankings",
      excerpt: "Learn the most effective SEO strategies to improve your website's visibility",
      date: "April 12, 2025",
      image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a",
    },
    {
      id: 3,
      title: "Mobile App Development Trends",
      excerpt: "Stay ahead of the curve with these mobile app development trends",
      date: "April 10, 2025",
      image: "https://images.unsplash.com/photo-1481487196290-c152efe083f5",
    },
  ];

  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block py-1 px-3 text-sm font-medium gradient-text bg-primary/10 rounded-full mb-4">
            Blog
          </span>
          <h2 className="section-heading mb-4">Latest Insights</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Stay updated with the latest trends and insights in technology and digital solutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {latestPosts.map((post, index) => (
            <article key={index} className="bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow border border-border">
              <div className="image-with-gradient">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-sm gradient-text mb-2">{post.date}</p>
                <h3 className="text-xl font-semibold mb-3 text-foreground">{post.title}</h3>
                <p className="text-muted-foreground mb-4">{post.excerpt}</p>
                <Link to={`/blog/${post.id}`} className="gradient-text font-medium">
                  Read More →
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center">
          <Link to="/blog">
            <Button className="primary-gradient-button" size="lg">
              View All Posts
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomeBlogSection;
