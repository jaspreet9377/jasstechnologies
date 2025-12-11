// SEO Helper Functions

export const generateTitle = (pageTitle: string, includeCompany = true): string => {
  if (includeCompany && !pageTitle.includes('Jass Technologies')) {
    return `${pageTitle} | Jass Technologies`;
  }
  return pageTitle;
};

export const generateDescription = (content: string, maxLength = 160): string => {
  if (content.length <= maxLength) {
    return content;
  }
  
  // Find the last complete sentence within the limit
  const truncated = content.substring(0, maxLength);
  const lastSentenceEnd = Math.max(
    truncated.lastIndexOf('.'),
    truncated.lastIndexOf('!'),
    truncated.lastIndexOf('?')
  );
  
  if (lastSentenceEnd > maxLength * 0.7) {
    return content.substring(0, lastSentenceEnd + 1);
  }
  
  // If no good sentence break, truncate at last space and add ellipsis
  const lastSpace = truncated.lastIndexOf(' ');
  return content.substring(0, lastSpace) + '...';
};

export const generateKeywords = (primary: string[], secondary: string[] = []): string => {
  const allKeywords = [...primary, ...secondary];
  return allKeywords.join(', ');
};

export const generateCanonicalUrl = (path: string): string => {
  const baseUrl = 'https://jasstechnologies.com';
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${baseUrl}${cleanPath}`;
};

export const generateOGImage = (title: string, description?: string): string => {
  // In a real implementation, this could generate dynamic OG images
  // For now, return the default image
  return 'https://jasstechnologies.com/og-image.jpg';
};

export const formatDate = (date: Date): string => {
  return date.toISOString();
};

export const generateBreadcrumbs = (path: string): Array<{name: string, url: string}> => {
  const segments = path.split('/').filter(Boolean);
  const breadcrumbs = [{ name: 'Home', url: '/' }];
  
  let currentPath = '';
  segments.forEach(segment => {
    currentPath += `/${segment}`;
    const name = segment.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
    breadcrumbs.push({ name, url: currentPath });
  });
  
  return breadcrumbs;
};

export const validateSEOData = (data: {
  title: string;
  description: string;
  keywords?: string;
}): { isValid: boolean; warnings: string[] } => {
  const warnings: string[] = [];
  
  // Title validation
  if (data.title.length > 60) {
    warnings.push('Title exceeds 60 characters and may be truncated in search results');
  }
  if (data.title.length < 30) {
    warnings.push('Title is shorter than 30 characters and may not be descriptive enough');
  }
  
  // Description validation
  if (data.description.length > 160) {
    warnings.push('Description exceeds 160 characters and may be truncated');
  }
  if (data.description.length < 120) {
    warnings.push('Description is shorter than 120 characters and may not be descriptive enough');
  }
  
  // Keywords validation
  if (data.keywords) {
    const keywordCount = data.keywords.split(',').length;
    if (keywordCount > 10) {
      warnings.push('Consider reducing the number of keywords (current: ' + keywordCount + ')');
    }
  }
  
  return {
    isValid: warnings.length === 0,
    warnings
  };
};

export const extractTextFromHtml = (html: string): string => {
  // Simple HTML tag removal (in a real app, use a proper HTML parser)
  return html.replace(/<[^>]*>/g, '').trim();
};

export const slugify = (text: string): string => {
  return text
    .toLowerCase()
    .replace(/[^\w ]+/g, '')
    .replace(/ +/g, '-');
};

export const calculateReadingTime = (text: string): number => {
  const wordsPerMinute = 200;
  const wordCount = text.split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
};