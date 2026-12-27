/**
 * Central site configuration for Skill Dem Edu.
 * Update contact details and external platform URLs here or via Vite environment variables.
 * Do not invent placeholder emails, phone numbers, or URLs as verified production data.
 */

export const siteConfig = {
  brandName: 'Skill Dem',
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://edu.skilldem.com',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '',
  tagline: 'One Door. One Decision. A Whole New Future.',
  supportingStatement:
    'The right course and the right college can take you from a student with a backpack to a professional with a purpose.',
  description:
    'Domestic education consultancy in India guiding students and parents toward suitable courses, colleges, and educational pathways.',

  // Configurable contact fields — set via VITE_* env vars when ready
  contact: {
    email: (import.meta.env.VITE_CONTACT_EMAIL as string | undefined)?.trim() || '',
    phone: (import.meta.env.VITE_CONTACT_PHONE as string | undefined)?.trim() || '',
    whatsappUrl: (import.meta.env.VITE_WHATSAPP_URL as string | undefined)?.trim() || '',
    instagramUrl: (import.meta.env.VITE_INSTAGRAM_URL as string | undefined)?.trim() || '',
    address: (import.meta.env.VITE_BUSINESS_ADDRESS as string | undefined)?.trim() || '',
  },

  // Configurable platform URLs — never invent destination URLs
  platformUrls: {
    edu: (import.meta.env.VITE_PLATFORM_EDU_URL as string | undefined)?.trim() || 'https://edu.skilldem.com',
    learning: (import.meta.env.VITE_PLATFORM_LEARNING_URL as string | undefined)?.trim() || '',
    onlineStudy: (import.meta.env.VITE_PLATFORM_ONLINE_STUDY_URL as string | undefined)?.trim() || '',
  },
} as const;

export const isSafeExternalUrl = (url: string): boolean => {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
};
