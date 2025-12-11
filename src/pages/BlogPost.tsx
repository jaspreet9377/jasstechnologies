
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, User, Share2 } from "lucide-react";
import { Helmet } from "react-helmet";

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

const BlogPost: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    // In a real application, you would fetch the post from an API
    // For now, we'll use the mock data from the Blog component
    const blogPosts: BlogPost[] = [
      {
        id: 1,
        title: "How to Improve Your Website's SEO in 2023",
        excerpt: "Learn the latest SEO techniques to boost your website's ranking and drive more organic traffic.",
        content: "Search Engine Optimization (SEO) is crucial for any website looking to increase visibility and drive organic traffic. In 2023, several key techniques have emerged as essential practices for improving your website's search engine rankings.\n\nFirst, focus on creating high-quality, relevant content that addresses the needs and questions of your target audience. Google's algorithms increasingly prioritize content that demonstrates expertise, authoritativeness, and trustworthiness (E-A-T).\n\nSecond, optimize for mobile users. With mobile-first indexing, Google primarily uses the mobile version of your site for ranking and indexing. Ensure your website is responsive and provides an excellent user experience across all devices.\n\nThird, improve page loading speed. Site speed is a critical ranking factor, and slow-loading pages can significantly impact your SEO performance. Use tools like Google PageSpeed Insights to identify and address performance issues.\n\nFourth, implement a comprehensive keyword strategy. While keyword stuffing is outdated, strategic keyword placement in titles, headings, meta descriptions, and throughout your content remains important. Focus on long-tail keywords and natural language queries, especially with the rise of voice search.\n\nFifth, build high-quality backlinks. Links from reputable websites signal to search engines that your content is valuable and trustworthy. Focus on earning links through great content rather than purchasing or exchanging links.\n\nFinally, leverage structured data markup (schema.org) to help search engines understand your content better and potentially enhance your search results with rich snippets.\n\nBy implementing these SEO strategies consistently, you'll be well-positioned to improve your website's ranking in 2023 and beyond.",
        category: "SEO",
        image: "https://images.unsplash.com/photo-1571721795195-a2d50c1c4b39",
        author: "Sarah Johnson",
        date: "May 15, 2023",
      },
      {
        id: 2,
        title: "The Benefits of Responsive Web Design for Business",
        excerpt: "Discover why responsive design is crucial for providing an optimal user experience across all devices.",
        content: "Responsive web design has become essential for businesses of all sizes in today's digital landscape. With users accessing websites from a variety of devices—from desktop computers to smartphones and tablets—providing a consistent and optimized experience is crucial for success.\n\nA responsive website automatically adjusts its layout, content, and functionality based on the screen size and capabilities of the device being used. This adaptability offers numerous benefits for businesses:\n\n1. Enhanced User Experience: Responsive websites are easier to navigate, read, and interact with, regardless of the device. This improved usability leads to longer visit durations and higher engagement rates.\n\n2. Broader Reach: With mobile internet usage surpassing desktop globally, responsive design ensures your website is accessible to the growing number of mobile users.\n\n3. Cost-Effectiveness: Maintaining a single responsive website is more cost-efficient than developing and managing separate mobile and desktop versions.\n\n4. Improved SEO Performance: Google recommends responsive web design and gives preference to mobile-friendly websites in its search rankings.\n\n5. Faster Loading Times: Properly implemented responsive sites typically load faster, reducing bounce rates and improving conversion rates.\n\n6. Better Analytics and Reporting: A single responsive site allows for unified analytics and reporting, making it easier to track user behavior and optimize accordingly.\n\n7. Future-Proofing: Responsive design adapts to new devices and screen sizes as they enter the market, ensuring your website remains relevant.\n\nImplementing responsive web design requires a strategic approach, focusing on fluid grids, flexible images, and media queries. By prioritizing mobile-first design and progressive enhancement, businesses can create websites that deliver exceptional experiences across all devices, ultimately driving growth and success in an increasingly mobile-centric world.",
        category: "Web Development",
        image: "https://images.unsplash.com/photo-1565106430482-8f6e74349ca1",
        author: "Michael Chen",
        date: "June 2, 2023",
      },
      {
        id: 3,
        title: "5 Key Elements of Effective Logo Design",
        excerpt: "Explore the essential components that make a logo memorable, versatile, and effective for your brand.",
        content: "A well-designed logo is the cornerstone of brand identity, serving as the visual representation of a company's values, personality, and promise. Creating an effective logo requires careful consideration of several key elements that work together to make a lasting impression. Here are the five essential components of effective logo design:\n\n1. Simplicity: The most memorable logos are often the simplest. A clean, uncluttered design ensures that your logo is easily recognizable and works well across various applications and sizes. Think of iconic logos like Apple, Nike, or McDonald's—their strength lies in their simplicity. A simple logo is also more likely to stand the test of time, avoiding trendy elements that may quickly become dated.\n\n2. Relevance: Your logo should reflect your brand's identity and resonate with your target audience. It should communicate what your business does or what it stands for. This doesn't mean literal representation—for example, a car company doesn't need a car in its logo—but the style, colors, and overall feel should align with your industry and brand values.\n\n3. Versatility: An effective logo performs consistently across all media and applications, from large billboards to small mobile icons. It should work in color and black and white, in print and digital formats, and at various sizes without losing its impact or legibility. Consider how your logo will appear on different backgrounds, products, and marketing materials.\n\n4. Memorability: A distinctive logo helps your brand stand out in a crowded marketplace and sticks in the minds of consumers. Unique shapes, thoughtful negative space, or clever visual elements can make your logo more memorable. However, distinctiveness should never compromise clarity or purpose.\n\n5. Timelessness: While it's important to consider current design trends, a truly effective logo transcends fads and remains relevant for many years. Frequent redesigns can confuse customers and dilute brand recognition. Aim for a logo that will still look fresh and appropriate 10 or 20 years from now, with perhaps only minor refinements over time.\n\nWhen these five elements are skillfully combined, the result is a logo that serves as a powerful asset for your brand—building recognition, inspiring trust, and creating a strong foundation for all your marketing efforts.",
        category: "Logo & Branding",
        image: "https://images.unsplash.com/photo-1507809260343-3eba9f83f373",
        author: "David Mitchell",
        date: "June 18, 2023",
      },
      {
        id: 4,
        title: "Mobile App Development Trends to Watch in 2023",
        excerpt: "Stay ahead of the curve with these emerging trends in mobile application development.",
        content: "The mobile app development landscape continues to evolve rapidly, with new technologies and methodologies emerging to meet changing user expectations and business requirements. Here are the key trends shaping mobile app development in 2023:\n\n1. Cross-Platform Development Frameworks: Tools like Flutter and React Native have matured significantly, allowing developers to build high-quality apps for both iOS and Android from a single codebase. This approach reduces development time and costs while maintaining near-native performance.\n\n2. 5G Integration: As 5G networks expand globally, mobile apps are being optimized to leverage the increased speed and reduced latency. This enables more complex functionalities, smoother video streaming, improved AR/VR experiences, and real-time data processing.\n\n3. Artificial Intelligence and Machine Learning: AI and ML are becoming standard components in mobile apps, powering features like personalized recommendations, predictive text, voice assistants, image recognition, and user behavior analysis. These technologies enhance user experience and enable apps to become smarter over time.\n\n4. Augmented Reality and Virtual Reality: AR and VR are moving beyond gaming into practical business applications. From virtual try-ons in retail to immersive training in healthcare and education, these technologies are creating new ways for users to interact with content and services.\n\n5. Super Apps: Following the success of WeChat and Gojek in Asian markets, more companies are developing super apps—platforms that combine multiple services into a single application. This approach improves user retention and creates more comprehensive ecosystems.\n\n6. Internet of Things (IoT) Integration: Mobile apps are increasingly serving as control centers for IoT devices, from smart home systems to wearable technology. This integration requires developers to consider broader ecosystems and implement secure communication protocols.\n\n7. Low-Code/No-Code Development: These platforms are democratizing app development, allowing businesses to create simple applications without extensive coding knowledge. While not replacing traditional development for complex apps, this approach speeds up prototyping and enables faster deployment of basic functionalities.\n\n8. Enhanced Security Measures: With increasing concerns about data privacy, mobile apps are implementing more sophisticated security features, including biometric authentication, end-to-end encryption, and secure payment gateways.\n\n9. Progressive Web Apps (PWAs): Combining the best of web and mobile apps, PWAs continue to gain popularity for their ability to work offline, load quickly, and deliver app-like experiences without requiring installation.\n\n10. Foldable Device Support: As foldable smartphones become more mainstream, developers are optimizing apps to take advantage of multiple screen states and larger display areas.\n\nTo stay competitive in this rapidly evolving landscape, developers and businesses should actively monitor these trends and strategically incorporate relevant technologies into their mobile app development strategies.",
        category: "Application Development",
        image: "https://images.unsplash.com/photo-1603345899880-984d7e9c6a86",
        author: "Olivia Rodriguez",
        date: "July 5, 2023",
      },
      {
        id: 5,
        title: "The Power of Visual Storytelling in Digital Marketing",
        excerpt: "Learn how to leverage graphic design to create compelling visual narratives that engage your audience.",
        content: "Visual storytelling has emerged as one of the most powerful tools in digital marketing, combining the age-old art of narrative with modern design techniques to create compelling content that resonates with audiences. In an era of information overload, where consumers are bombarded with thousands of marketing messages daily, visual storytelling cuts through the noise by engaging multiple senses and triggering emotional responses.\n\nAt its core, visual storytelling in digital marketing is about communicating your brand's message, values, and personality through imagery, videos, infographics, and other visual elements. Rather than simply telling your audience about your product or service, you're showing them through a narrative that they can connect with on a deeper level.\n\nEffective visual storytelling begins with understanding your audience and what resonates with them. What are their pain points? What motivates them? What aesthetic preferences do they have? Once you have these insights, you can craft visual narratives that speak directly to their needs and desires.\n\nColor psychology plays a crucial role in visual storytelling. Different colors evoke different emotions and associations. For example, blue often conveys trust and reliability, while red can signal excitement or urgency. Consistent use of your brand colors within your visual narratives helps reinforce brand recognition and the associated emotions.\n\nComposition and layout guide the viewer's eye through your visual story, emphasizing the most important elements and creating a natural flow. The rule of thirds, leading lines, and strategic use of negative space are all techniques that can enhance the narrative impact of your visuals.\n\nAuthenticity is paramount in visual storytelling. Today's consumers are sophisticated and can easily detect stock photos and generic imagery. Using original photographs, custom illustrations, or even user-generated content creates a more genuine connection with your audience.\n\nConsistency across all platforms and touchpoints ensures that your visual story reinforces your brand identity rather than diluting it. While the format may change—from Instagram Stories to email newsletters to website banners—the visual language should remain cohesive.\n\nFinally, effective visual storytelling must include a clear call to action. After engaging with your visual narrative, what should the audience do next? Whether it's making a purchase, signing up for a newsletter, or sharing content, the next step should feel like a natural continuation of the story you've been telling.\n\nBy mastering the art of visual storytelling in digital marketing, brands can create more memorable, engaging, and effective campaigns that not only capture attention but also build lasting connections with their audiences.",
        category: "Graphic Design",
        image: "https://images.unsplash.com/photo-1508006728353-6ecef00dcbb8",
        author: "James Wilson",
        date: "July 20, 2023",
      },
      {
        id: 6,
        title: "Why User Experience Matters for Your Website",
        excerpt: "Discover the importance of UX design and how it impacts customer satisfaction and conversion rates.",
        content: "User Experience (UX) design has evolved from a nice-to-have feature to a critical component of successful websites. In today's competitive digital landscape, where users have countless options available at their fingertips, providing an exceptional user experience can be the difference between a thriving online presence and an ineffective website that fails to meet business objectives.\n\nAt its essence, UX design focuses on creating websites that are useful, usable, and enjoyable for visitors. This multidisciplinary approach combines elements of psychology, design, technology, and business strategy to ensure that every interaction a user has with your website is intuitive and satisfying.\n\nThe impact of UX design on business outcomes is substantial and measurable. Research consistently shows that user-centered design leads to higher conversion rates, increased customer satisfaction, and improved brand loyalty. In fact, every dollar invested in UX brings $100 in return, representing an impressive ROI of 9,900%.\n\nSpeed and efficiency are fundamental aspects of good UX design. Users expect websites to load quickly and allow them to accomplish their goals with minimal effort. Studies show that 53% of mobile site visitors abandon pages that take longer than three seconds to load, and 88% of online consumers are less likely to return to a site after a poor experience.\n\nNavigation and information architecture are equally critical. Users should be able to find what they're looking for intuitively, without having to think about how the website works. A logical site structure with clear labels, consistent navigation patterns, and well-organized content significantly enhances usability.\n\nMobile responsiveness has become non-negotiable in UX design. With mobile devices accounting for approximately half of all web traffic worldwide, websites must provide a seamless experience across all screen sizes. This doesn't simply mean making a site that fits on a small screen, but rather optimizing the entire user journey for mobile contexts.\n\nAccessibility is another essential component of UX design that is often overlooked. Creating websites that are usable by people of all abilities not only broadens your potential audience but also demonstrates corporate social responsibility and compliance with increasingly stringent accessibility regulations.\n\nPerhaps most importantly, UX design focuses on understanding user needs and behaviors. Through methods like user research, persona development, journey mapping, and usability testing, UX designers gain insights that help create websites that truly resonate with target audiences.\n\nIn conclusion, investing in quality UX design is not merely about aesthetics or following trends—it's a strategic business decision that directly impacts your bottom line. By prioritizing user experience, you create a website that not only attracts and retains visitors but ultimately converts them into satisfied customers and brand advocates.",
        category: "Web Development",
        image: "https://images.unsplash.com/photo-1513128034602-7814ccaddd4e",
        author: "Emma Thompson",
        date: "August 8, 2023",
      },
    ];

    const foundPost = blogPosts.find(p => p.id === Number(id));
    
    if (foundPost) {
      setPost(foundPost);
      
      // Find related posts (same category)
      const related = blogPosts
        .filter(p => p.category === foundPost.category && p.id !== foundPost.id)
        .slice(0, 3);
      
      setRelatedPosts(related);
    }
    
    setLoading(false);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-agency-primary"></div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h1 className="text-2xl font-bold mb-4">Blog Post Not Found</h1>
        <p className="text-gray-600 mb-6">The blog post you're looking for doesn't seem to exist.</p>
        <Link to="/blog">
          <Button>Return to Blog</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Helmet>
        <title>{post.title} | IT Agency Blog</title>
        <meta name="description" content={post.excerpt} />
        <meta name="keywords" content={`${post.category}, IT agency, tech blog, ${post.title.toLowerCase()}`} />
        <link rel="canonical" href={`https://www.itagency.com/blog/${id}`} />
        
        {/* Open Graph tags */}
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:image" content={post.image} />
        <meta property="og:type" content="article" />
        
        {/* Twitter Card tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.title} />
        <meta name="twitter:description" content={post.excerpt} />
        <meta name="twitter:image" content={post.image} />
      </Helmet>
      
      <Navbar />
      <Breadcrumbs 
        items={[
          { label: "Home", path: "/" },
          { label: "Blog", path: "/blog" },
          { label: post.title, path: `/blog/${post.id}` }
        ]}
      />
      
      <div className="bg-agency-dark text-white pt-28 pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <Link to="/blog" className="inline-flex items-center text-gray-300 hover:text-white mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to all posts
            </Link>
            <h1 className="text-3xl md:text-5xl font-bold mb-6">{post.title}</h1>
            <div className="flex items-center gap-6 text-gray-300">
              <div className="flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                {post.date}
              </div>
              <div className="flex items-center">
                <User className="h-5 w-5 mr-2" />
                {post.author}
              </div>
              <div className="inline-block px-3 py-1 text-xs font-medium bg-agency-light text-agency-primary rounded-full">
                {post.category}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div
              className="w-full h-96 mb-8 rounded-xl bg-cover bg-center"
              style={{ backgroundImage: `url(${post.image})` }}
            ></div>
            
            <div className="prose prose-lg max-w-none">
              {post.content.split('\n\n').map((paragraph, index) => (
                <p key={index} className="mb-6 text-gray-700">{paragraph}</p>
              ))}
            </div>
            
            <div className="flex justify-between items-center mt-12 pt-8 border-t border-gray-200">
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center text-gray-500">
                  <User className="h-6 w-6" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-500">Written by</p>
                  <p className="font-medium">{post.author}</p>
                </div>
              </div>
              
              <div>
                <Button variant="outline" className="flex items-center gap-2">
                  <Share2 className="h-4 w-4" />
                  Share
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {relatedPosts.length > 0 && (
        <div className="bg-slate-50 py-16">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-8">Related Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {relatedPosts.map(relPost => (
                  <div key={relPost.id} className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition-shadow">
                    <div
                      className="h-48 bg-cover bg-center"
                      style={{ backgroundImage: `url(${relPost.image})` }}
                    ></div>
                    <div className="p-6">
                      <div className="flex justify-between items-center mb-3">
                        <span className="inline-block px-3 py-1 text-xs font-medium bg-agency-light text-agency-primary rounded-full">
                          {relPost.category}
                        </span>
                        <div className="text-sm text-gray-500">{relPost.date}</div>
                      </div>
                      <h3 className="text-xl font-bold mb-2">{relPost.title}</h3>
                      <p className="text-gray-600 mb-4 line-clamp-2">{relPost.excerpt}</p>
                      <Link to={`/blog/${relPost.id}`} className="text-agency-primary hover:text-agency-secondary font-medium">
                        Read More →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
      
      <Footer />
    </div>
  );
};

export default BlogPost;
