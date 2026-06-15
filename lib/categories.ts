export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
}

export const categories: Category[] = [
  {
    id: "1",
    name: "YouTube",
    slug: "youtube",
    description: "Tools dan automation untuk YouTube",
  },

  {
    id: "2",
    name: "SEO",
    slug: "seo",
    description: "SEO tools dan generator",
  },

  {
    id: "3",
    name: "Instagram",
    slug: "instagram",
    description: "Automation Instagram",
  },

  {
    id: "4",
    name: "Website",
    slug: "website",
    description: "Template dan source code website",
  },
];