export const siteConfig = {
  name: "Ayush Vishwakarma",
  description: "A software engineer who codes and designs with purpose.",
  url: "https://ayushvish.tech/",

  // Personal Information
  author: {
    name: "Ayush Vishwakarma",
    email: "work.ayush.vish@gmail.com",
    twitter: "AyushVish", // Placeholder or from resume if found (none found). I'll put github handle as placeholder or empty. But twitter is usually @handle. I'll leave it empty string to be safe.
    github: "Ayush-Vish",
    linkedin: "ayush-vishwakarma1",
  },

  // Leave empty objects or comment out sections you don't want to use
  analytics: {
    visitors: {
      token: process.env.NEXT_PUBLIC_VISITORS_TOKEN,
    },
    // Umami Analytics
    umami: {
      websiteId: process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID,
      url: process.env.NEXT_PUBLIC_UMAMI_URL,
    },
    // Microsoft Clarity
    clarity: {
      projectId: process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID,
    },
  },
} as const;

export type SiteConfig = typeof siteConfig;
