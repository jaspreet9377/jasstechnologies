// Structured Data / Schema.org JSON-LD generators

// Geographic targeting for international SEO
const areaServed = [
  { "@type": "Country", "name": "United States" },
  { "@type": "Country", "name": "Australia" },
  { "@type": "Country", "name": "Canada" },
  { "@type": "Country", "name": "United Arab Emirates" },
  { "@type": "Country", "name": "New Zealand" },
  { "@type": "Country", "name": "United Kingdom" },
  { "@type": "Country", "name": "Germany" },
  { "@type": "Country", "name": "France" },
  { "@type": "Country", "name": "India" },
  { "@type": "Country", "name": "Singapore" },
  { "@type": "Country", "name": "Netherlands" }
];

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Jass Technologies",
  "alternateName": "Jass Tech",
  "url": "https://jasstechnologies.com",
  "logo": "https://jasstechnologies.com/logo.png",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+91-94174-91277",
    "contactType": "customer service",
    "email": "info@jasstechnologies.com",
    "availableLanguage": ["English", "Hindi"]
  },
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "IN",
    "addressRegion": "India"
  },
  "sameAs": [
    "https://www.facebook.com/jasstechnologies",
    "https://twitter.com/jasstechnology",
    "https://www.linkedin.com/company/jass-technologies-114a21203/",
    "https://www.instagram.com/jasstechnologies"
  ],
  "foundingDate": "2020",
  "description": "Award-winning IT agency providing professional web development, SEO, mobile app development, and digital transformation services for businesses in USA, UK, Canada, Australia, UAE, Europe & India.",
  "slogan": "Transforming Ideas into Digital Reality",
  "areaServed": areaServed,
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "IT Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Web Development",
          "description": "Custom website development, e-commerce, and web applications"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "SEO Services",
          "description": "Search engine optimization and digital marketing"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Mobile App Development",
          "description": "iOS, Android, and cross-platform mobile applications"
        }
      }
    ]
  }
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Jass Technologies",
  "url": "https://jasstechnologies.com",
  "description": "Professional IT services, web development, SEO, and digital solutions for businesses worldwide",
  "publisher": {
    "@type": "Organization",
    "name": "Jass Technologies"
  },
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://jasstechnologies.com/search?q={search_term_string}",
    "query-input": "required name=search_term_string"
  },
  "inLanguage": ["en-US", "en-GB", "en-AU", "en-CA", "en-IN"]
};

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Jass Technologies",
  "image": "https://jasstechnologies.com/logo.png",
  "telephone": "+91-94174-91277",
  "email": "info@jasstechnologies.com",
  "url": "https://jasstechnologies.com",
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "IN",
    "addressRegion": "India"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "28.6139",
    "longitude": "77.2090"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "09:00",
      "closes": "18:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Saturday",
      "opens": "10:00",
      "closes": "14:00"
    }
  ],
  "priceRange": "$$",
  "areaServed": areaServed,
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "150",
    "bestRating": "5"
  },
  "makesOffer": [
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Web Development",
        "description": "Custom website development services"
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "SEO Services",
        "description": "Search engine optimization services"
      }
    }
  ]
};

export const serviceSchema = (service: {
  name: string;
  description: string;
  url: string;
  price?: string;
  category?: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "name": service.name,
  "description": service.description,
  "url": service.url,
  "provider": {
    "@type": "Organization",
    "name": "Jass Technologies",
    "url": "https://jasstechnologies.com"
  },
  "serviceType": service.category || "Technology Service",
  "areaServed": areaServed,
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": service.name,
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": service.name,
          "description": service.description
        }
      }
    ]
  }
});

export const articleSchema = (article: {
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  author: string;
  image?: string;
  category?: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": article.headline,
  "description": article.description,
  "url": article.url,
  "datePublished": article.datePublished,
  "dateModified": article.dateModified || article.datePublished,
  "author": {
    "@type": "Person",
    "name": article.author
  },
  "publisher": {
    "@type": "Organization",
    "name": "Jass Technologies",
    "logo": {
      "@type": "ImageObject",
      "url": "https://jasstechnologies.com/logo.png"
    }
  },
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": article.url
  },
  "image": article.image ? {
    "@type": "ImageObject",
    "url": article.image,
    "width": 1200,
    "height": 630
  } : undefined,
  "articleSection": article.category || "Technology"
});

export const faqSchema = (faqs: { question: string; answer: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
});

export const breadcrumbSchema = (breadcrumbs: { name: string; url: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": breadcrumbs.map((breadcrumb, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": breadcrumb.name,
    "item": breadcrumb.url
  }))
});

export const reviewSchema = (review: {
  name: string;
  reviewBody: string;
  ratingValue: number;
  author: string;
  datePublished: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Review",
  "name": review.name,
  "reviewBody": review.reviewBody,
  "reviewRating": {
    "@type": "Rating",
    "ratingValue": review.ratingValue,
    "bestRating": "5"
  },
  "author": {
    "@type": "Person",
    "name": review.author
  },
  "datePublished": review.datePublished,
  "publisher": {
    "@type": "Organization",
    "name": "Jass Technologies"
  }
});
