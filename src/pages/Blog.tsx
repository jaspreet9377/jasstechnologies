import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Search, Calendar, User, ArrowRight, Plus } from "lucide-react";
import SEOHead from "@/components/SEO/SEOHead";
import { organizationSchema } from "@/utils/structuredData";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { toast } from "sonner";
interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  image: string;
  author: string;
  date: string;
}
const Blog: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;
  const blogPosts: BlogPost[] = [{
    id: 1,
    title: "How to Improve Your Website's SEO in 2023",
    excerpt: "Learn the latest SEO techniques to boost your website's ranking and drive more organic traffic.",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
    category: "SEO",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
    author: "Sarah Johnson",
    date: "May 15, 2023"
  }, {
    id: 2,
    title: "The Benefits of Responsive Web Design for Business",
    excerpt: "Discover why responsive design is crucial for providing an optimal user experience across all devices.",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1565106430482-8f6e74349ca1",
    author: "Michael Chen",
    date: "June 2, 2023"
  }, {
    id: 3,
    title: "5 Key Elements of Effective Logo Design",
    excerpt: "Explore the essential components that make a logo memorable, versatile, and effective for your brand.",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
    category: "Logo & Branding",
    image: "https://images.unsplash.com/photo-1507809260343-3eba9f83f373",
    author: "David Mitchell",
    date: "June 18, 2023"
  }, {
    id: 4,
    title: "Mobile App Development Trends to Watch in 2023",
    excerpt: "Stay ahead of the curve with these emerging trends in mobile application development.",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
    category: "Application Development",
    image: "https://images.unsplash.com/photo-1603345899880-984d7e9c6a86",
    author: "Olivia Rodriguez",
    date: "July 5, 2023"
  }, {
    id: 5,
    title: "The Power of Visual Storytelling in Digital Marketing",
    excerpt: "Learn how to leverage graphic design to create compelling visual narratives that engage your audience.",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
    category: "Graphic Design",
    image: "https://images.unsplash.com/photo-1508006728353-6ecef00dcbb8",
    author: "James Wilson",
    date: "July 20, 2023"
  }, {
    id: 6,
    title: "Why User Experience Matters for Your Website",
    excerpt: "Discover the importance of UX design and how it impacts customer satisfaction and conversion rates.",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1513128034602-7814ccaddd4e",
    author: "Emma Thompson",
    date: "August 8, 2023"
  }];
  const categories = ["All", "Web Development", "SEO", "Application Development", "Graphic Design", "Logo & Branding"];
  const [activeCategory, setActiveCategory] = useState("All");
  const filteredPosts = blogPosts.filter(post => activeCategory === "All" || post.category === activeCategory).filter(post => post.title.toLowerCase().includes(searchTerm.toLowerCase()) || post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()));
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, Math.min(indexOfLastPost, filteredPosts.length));
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  return <div className="min-h-screen">
      <SEOHead title="Blog | Jass Technologies - Latest Tech Insights & Digital Solutions" description="Stay updated with the latest technology trends, digital marketing insights, web development tips and IT industry news. Expert articles from our professional team." keywords="IT blog, tech insights, digital marketing trends, web development tips, SEO guides, technology news, software development, digital transformation" canonicalUrl="https://jasstechnologies.com/blog" ogTitle="Jass Technologies Blog - Tech Insights & Digital Marketing" ogDescription="Expert insights on web development, SEO, digital marketing and technology trends. Stay ahead with our latest articles and industry updates." structuredData={[organizationSchema]} />
      
      <Navbar />
      <Breadcrumbs />
      
      {/* Hero Section */}
      <div className="bg-agency-dark text-white pt-28 pb-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Blog</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Insights, tips, and updates from our team of experts in IT and digital marketing.
          </p>
          
        </div>
      </div>
      
      {/* Blog Content */}
      <div className="bg-background py-16">
        <div className="container mx-auto px-4 md:px-6">
          {/* Search and Filter */}
          <div className="mb-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Search */}
              <div className="col-span-1 md:col-span-2">
                <div className="relative">
                  <input type="text" placeholder="Search articles..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full py-3 px-4 pr-12 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary" />
                  <Search className="absolute right-4 top-3 text-muted-foreground" />
                </div>
              </div>
              
              {/* Category Dropdown */}
              <div>
                <select value={activeCategory} onChange={e => {
                setActiveCategory(e.target.value);
                setCurrentPage(1); // Reset to first page when changing category
              }} className="w-full py-3 px-4 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
                  {categories.map(category => <option key={category} value={category}>
                      {category}
                    </option>)}
                </select>
              </div>
            </div>
          </div>
          
          {/* Blog Posts */}
          {filteredPosts.length > 0 ? <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {currentPosts.map(post => <div key={post.id} className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-border">
                  <div className="h-48 bg-cover bg-center" style={{
              backgroundImage: `url(${post.image})`
            }}></div>
                  <div className="p-6">
                    <div className="flex justify-between items-center mb-3">
                      <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                        {post.category}
                      </span>
                      <div className="text-sm text-muted-foreground flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {post.date}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-foreground">{post.title}</h3>
                    <p className="text-muted-foreground mb-4 line-clamp-3">{post.excerpt}</p>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center">
                        <User className="h-4 w-4 mr-1 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">{post.author}</span>
                      </div>
                      <Link to={`/blog/${post.id}`}>
                        <Button variant="link" className="text-primary hover:text-primary/80 p-0">
                          Read More
                          <ArrowRight className="ml-1 h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>)}
            </div> : <div className="text-center py-8">
              <p className="text-muted-foreground">No blog posts found matching your criteria.</p>
            </div>}
          
          {/* Pagination */}
          {filteredPosts.length > postsPerPage && <div className="flex justify-center mt-12">
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} className={currentPage === 1 ? "pointer-events-none opacity-50" : ""} />
                  </PaginationItem>
                  
                  {/* Show first page */}
                  {currentPage > 2 && <PaginationItem>
                      <PaginationLink onClick={() => setCurrentPage(1)}>1</PaginationLink>
                    </PaginationItem>}
                  
                  {/* Ellipsis */}
                  {currentPage > 3 && <PaginationItem>
                      <span className="px-4 py-2">...</span>
                    </PaginationItem>}
                  
                  {/* Current page and neighbors */}
                  {[...Array(totalPages)].map((_, i) => {
                const pageNum = i + 1;
                if (pageNum === currentPage || pageNum === currentPage - 1 || pageNum === currentPage + 1) {
                  return <PaginationItem key={i}>
                          <PaginationLink onClick={() => setCurrentPage(pageNum)} isActive={pageNum === currentPage}>
                            {pageNum}
                          </PaginationLink>
                        </PaginationItem>;
                }
                return null;
              })}
                  
                  {/* Ellipsis */}
                  {currentPage < totalPages - 2 && <PaginationItem>
                      <span className="px-4 py-2">...</span>
                    </PaginationItem>}
                  
                  {/* Show last page */}
                  {currentPage < totalPages - 1 && <PaginationItem>
                      <PaginationLink onClick={() => setCurrentPage(totalPages)}>
                        {totalPages}
                      </PaginationLink>
                    </PaginationItem>}
                  
                  <PaginationItem>
                    <PaginationNext onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} className={currentPage === totalPages ? "pointer-events-none opacity-50" : ""} />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>}
          
        </div>
      </div>
      
      <Footer />
    </div>;
};
export default Blog;