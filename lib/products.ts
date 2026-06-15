export interface Product {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  category: string;
  price: number;
  image: string;
  demoUrl: string;
  features: string[];
}

export const products: Product[] = [
  {
    id: "1",
    slug: "youtube-automation-pack",
    title: "YouTube Automation Pack",

    shortDescription:
      "Template + Prompt + Workflow",

    description:
      "Paket lengkap automation YouTube untuk content creator dan agency.",

    category: "youtube",

    price: 29,

    image: "/products/youtube.jpg",

    demoUrl: "#",

    features: [
      "Auto SEO",
      "AI Thumbnail",
      "Excel Integration",
      "Unlimited Project",
    ],
  },

  {
    id: "2",
    slug: "seo-generator-pro",
    title: "SEO Generator Pro",

    shortDescription:
      "Generator SEO otomatis",

    description:
      "Generate title, description dan hashtag SEO dalam hitungan detik.",

    category: "seo",

    price: 19,

    image: "/products/seo.jpg",

    demoUrl: "#",

    features: [
      "SEO Title",
      "SEO Description",
      "SEO Hashtag",
      "Bulk Generate",
    ],
  },

  {
    id: "3",
    slug: "ai-thumbnail-creator",
    title: "AI Thumbnail Creator",

    shortDescription:
      "Thumbnail viral generator",

    description:
      "Membuat thumbnail YouTube menggunakan AI.",

    category: "youtube",

    price: 15,

    image: "/products/thumb.jpg",

    demoUrl: "#",

    features: [
      "AI Prompt",
      "Bulk Generate",
      "Cloudflare AI",
      "Excel Support",
    ],
  },
];