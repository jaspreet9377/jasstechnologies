
import React from "react";
import { Quote } from "lucide-react";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface TestimonialProps {
  text: string;
  author: string;
  position: string;
  company: string;
}

const Testimonial: React.FC<TestimonialProps> = ({ text, author, position, company }) => {
  return (
    <div className="bg-card p-8 rounded-lg shadow-md border border-border">
      <Quote className="text-primary opacity-30 h-10 w-10 mb-4" />
      <p className="text-foreground mb-6 italic">{text}</p>
      <div className="flex items-center">
        <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
          {author.split(" ").map(name => name[0]).join("")}
        </div>
        <div className="ml-4">
          <p className="font-semibold text-foreground">{author}</p>
          <p className="text-sm text-muted-foreground">{position}, {company}</p>
        </div>
      </div>
    </div>
  );
};

const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      text: "Jass Technologies is a Professional Website Design Company that has designed several of my Company Websites. I intend to work with them on a very long term basis. I highly recommend them to anyone wanting to create a new website, improve an existing website or improve the ranking of a website in search engine listings.",
      author: "Lucian Nicholas",
      position: "Customer",
      company: "Canada",
    },
    {
      text: "Great support and understanding from the beginning, great attention to detail and understanding our goal and marketing strategy was key to our success. Look no further. Laurence Wilson – Founder Maggies Mats",
      author: "Laurence Wilson",
      position: "Customer",
      company: "United Kingdom",
    },
    {
      text: "Very good developer. Gives full support. Have been working with them over 5 years now and have completed 15 projects. Will defo recommend.",
      author: "Arthihasan Chandramohan",
      position: "Customer",
      company: "Sri Lanka",
    },
    {
      text: "I had a fantastic time interacting with JassTechnologies. I hired these guys to design an interactive website for my company, which he did flawlessly, or should I say, above and beyond my expectations.",
      author: "Iqbal Hussain",
      position: "Customer",
      company: "Canada",
    },
    {
      text: "In dealing with you from last many years, i can say that i found no other company better than you in SEO. Highly recommend with 5 Star ratting",
      author: "Mark P.",
      position: "Customer",
      company: "USA",
    },
    {
      text: "Great team, all of us here rely on prompt responses and fast creativity, time now days is key to any business and their turnaround and swift understanding of our products and projects are key to our business model.",
      author: "Michael Van Dyke",
      position: "Customer",
      company: "USA",
    },
  ];

  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <span className="inline-block py-1 px-3 text-sm font-medium text-primary bg-card rounded-full mb-4 border border-border">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">What Our Clients Say</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our clients have to say about working with us.
          </p>
        </div>

        <Carousel
          opts={{
            align: "center",
            loop: true,
          }}
          plugins={[
            Autoplay({
              delay: 4000,
            }),
          ]}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent className="-ml-4">
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="pl-4">
                <Testimonial
                  text={testimonial.text}
                  author={testimonial.author}
                  position={testimonial.position}
                  company={testimonial.company}
                />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </div>
    </section>
  );
};

export default TestimonialsSection;
