import { useMemo } from 'react';
import rawContent from '../content/site-content.json';

// Project values - these are replaced by the AI agent during personalization
// For preview purposes, we provide default values here
const PROJECT_VALUES: Record<string, string> = {
  PROJECT_NAME: 'Alex Design',
  PROJECT_DESCRIPTION: 'Senior Product Designer & Developer',
  TARGET_USERS: 'startups and enterprises',
  BUSINESS_GOALS: 'create impactful user experiences',
  USP: 'Minimalist & Functional',
  PROJECT_NAME_SLUG: 'alex-design',
  PRIMARY_COLOR: 'blue',
  SECONDARY_COLOR: 'purple',
  YEAR: new Date().getFullYear().toString(),
};

/**
 * Replace {{ PLACEHOLDER }} patterns in a string with actual values
 */
function replacePlaceholders(text: string, values: Record<string, string>): string {
  return text.replace(/\{\{\s*(\w+)\s*\}\}/g, (match, key) => {
    return values[key] ?? match;
  });
}

/**
 * Recursively process an object/array and replace all string placeholders
 */
function processContent<T>(data: T, values: Record<string, string>): T {
  if (typeof data === 'string') {
    return replacePlaceholders(data, values) as T;
  }
  
  if (Array.isArray(data)) {
    return data.map(item => processContent(item, values)) as T;
  }
  
  if (data !== null && typeof data === 'object') {
    const result: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(data)) {
      result[key] = processContent(value, values);
    }
    return result as T;
  }
  
  return data;
}

// Type definitions for the content structure
export interface SiteContent {
  navigation: {
    brand: string;
    links: Array<{ label: string; href: string }>;
    cta: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    stats: Array<{ value: string; label: string }>;
  };
  statsCards: Array<{
    icon: string;
    value: string;
    label: string;
    color: string;
  }>;
  trustLogos: {
    title: string;
  };
  about: {
    badge: string;
    title: string;
    paragraphs: string[];
    certifications: string[];
    metrics: Array<{ value: string; label: string }>;
  };
  services: {
    badge: string;
    title: string;
    subtitle: string;
    items: Array<{
      icon: string;
      title: string;
      description: string;
    }>;
    cta: string;
  };
  results: {
    badge: string;
    title: string;
    testimonials: Array<{
      quote: string;
      name: string;
      title: string;
    }>;
  };
  pricing: {
    badge: string;
    title: string;
    subtitle: string;
    billingToggle: {
      monthly: string;
      annual: string;
      saveLabel: string;
    };
    plans: Array<{
      name: string;
      monthlyPrice: number;
      annualPrice: number;
      description: string;
      features: string[];
      cta: string;
      popular: boolean;
    }>;
  };
  newsletter: {
    title: string;
    subtitle: string;
    placeholder: string;
    cta: string;
    disclaimer: string;
  };
  faq: {
    badge: string;
    title: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
  contact: {
    title: string;
    subtitle: string;
    info: {
      email: { label: string; value: string };
      phone: { label: string; value: string };
      location: { label: string; value: string };
    };
    form: {
      name: { label: string; placeholder: string };
      email: { label: string; placeholder: string };
      subject: { label: string; placeholder: string };
      message: { label: string; placeholder: string };
      cta: string;
    };
  };
  footer: {
    description: string;
    sections: Array<{
      title: string;
      links: Array<{ label: string; href: string }>;
    }>;
    copyright: string;
  };
}

// Process content once at module load
const processedContent = processContent<SiteContent>(rawContent as SiteContent, PROJECT_VALUES);

/**
 * Hook to access site content
 * All placeholders are automatically replaced with project values
 */
export function useContent(): SiteContent {
  return useMemo(() => processedContent, []);
}

/**
 * Direct access to content (for use outside React components)
 */
export const content: SiteContent = processedContent;

/**
 * Get project values
 */
export const projectValues = PROJECT_VALUES;
