/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Listing {
  id: number;
  title: string;
  location: string;
  description: string;
  images: string[];
}

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  publishedAt: string;
  metaDescription: string;
  coverImage: string;
  content: string;
  published: boolean;
}

export const defaultListings: Listing[] = [
  {
    id: 1,
    title: "Luxury Apartments - Electronic City",
    location: "Phase 1, Electronic City",
    description: "Modern 2 & 3 BHK apartments with premium amenities, close to major tech parks.",
    images: ["https://picsum.photos/seed/apt1/800/600", "https://picsum.photos/seed/apt2/800/600"],
  },
  {
    id: 2,
    title: "Commercial Hub - HSR Layout",
    location: "Sector 2, HSR Layout",
    description: "Premium office spaces with high-speed connectivity and modern architecture.",
    images: ["https://picsum.photos/seed/comm1/800/600"],
  },
  {
    id: 3,
    title: "Independent Villas - Sarjapur",
    location: "Sarjapur Road",
    description: "Spacious independent villas in a gated community with lush green surroundings.",
    images: ["https://picsum.photos/seed/villa1/800/600"],
  },
];

export const defaultBlogPosts: BlogPost[] = [
  {
    id: 1,
    slug: "real-estate-trends-2026",
    title: "Real Estate Trends in Bengaluru 2026",
    publishedAt: "2026-04-10",
    metaDescription: "Discover why Electronic City is becoming the prime residential hub in 2026.",
    coverImage: "https://picsum.photos/seed/blog1/1200/600",
    content: "## The Rise of Secondary Markets\n\nElectronic City and Sarjapur are leading the way in residential growth...",
    published: true,
  },
  {
    id: 2,
    slug: "buying-guide-first-home",
    title: "First-Time Home Buyer's Guide in Bengaluru",
    publishedAt: "2026-04-15",
    metaDescription: "Essential tips and legal documentation guide for new home buyers in Karnataka.",
    coverImage: "https://picsum.photos/seed/blog2/1200/600",
    content: "## Understanding Documentation\n\nKhata transfer and RERA compliance are the most critical steps...",
    published: true,
  },
];
