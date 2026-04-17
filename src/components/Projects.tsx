/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { motion, AnimatePresence, useAnimation } from "motion/react";
import { useInView } from "react-intersection-observer";

interface Project {
  id: number;
  title: string;
  location: string;
  description: string;
  images: string[];
}

const projects: Project[] = [
  {
    id: 1,
    title: "Luxury Apartments - Electronic City",
    location: "Phase 1, Electronic City",
    description: "Modern 2 & 3 BHK apartments with premium amenities, close to major tech parks.",
    images: [
      "https://picsum.photos/seed/apt1/800/600",
      "https://picsum.photos/seed/apt2/800/600",
      "https://picsum.photos/seed/apt3/800/600",
    ],
  },
  {
    id: 2,
    title: "Commercial Hub - HSR Layout",
    location: "Sector 2, HSR Layout",
    description: "Premium office spaces with high-speed connectivity and modern architecture.",
    images: [
      "https://picsum.photos/seed/comm1/800/600",
      "https://picsum.photos/seed/comm2/800/600",
      "https://picsum.photos/seed/comm3/800/600",
    ],
  },
  {
    id: 3,
    title: "Independent Villas - Sarjapur",
    location: "Sarjapur Road",
    description: "Spacious independent villas in a gated community with lush green surroundings.",
    images: [
      "https://picsum.photos/seed/villa1/800/600",
      "https://picsum.photos/seed/villa2/800/600",
      "https://picsum.photos/seed/villa3/800/600",
    ],
  },
];

const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
  const [currentImage, setCurrentImage] = useState(0);
  const controls = useAnimation();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentImage((prev) => (prev + 1) % project.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentImage((prev) => (prev - 1 + project.images.length) % project.images.length);
  };

  return (
    <motion.div 
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={{
        visible: { 
          opacity: 1, 
          y: 0, 
          transition: { 
            duration: 0.8, 
            ease: "easeOut",
            delay: index * 0.15 // Subtle stagger effect
          } 
        },
        hidden: { opacity: 0, y: 30 }
      }}
      className="bg-brand-mid-dark border border-brand-medium/30 rounded-brand overflow-hidden group hover:border-brand-light-green/50 transition-all duration-300"
    >
      {/* Image Carousel */}
      <div className="relative h-64 overflow-hidden bg-brand-darkest">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentImage}
            src={project.images[currentImage]}
            alt={`${project.title} - View ${currentImage + 1}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>

        {/* Carousel Controls */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 px-4 flex justify-between opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={prevImage}
            className="w-10 h-10 rounded-full bg-brand-darkest/60 backdrop-blur-sm text-white flex items-center justify-center hover:bg-brand-light-green hover:text-brand-darkest transition-all"
          >
            <ChevronLeft size={20} />
          </button>
          <button 
            onClick={nextImage}
            className="w-10 h-10 rounded-full bg-brand-darkest/60 backdrop-blur-sm text-white flex items-center justify-center hover:bg-brand-light-green hover:text-brand-darkest transition-all"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 focus:outline-hidden">
          {project.images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentImage(i)}
              className={`w-1.5 h-1.5 rounded-full transition-all ${
                i === currentImage ? "bg-brand-light-green w-4" : "bg-white/40 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center gap-2 text-brand-light-green text-[10px] uppercase tracking-[2px] font-bold mb-2">
          <MapPin size={12} />
          {project.location}
        </div>
        <h3 className="font-serif text-xl text-brand-off-white mb-3 group-hover:text-brand-light-green transition-colors">
          {project.title}
        </h3>
        <p className="text-brand-light-green/70 text-sm leading-relaxed mb-6">
          {project.description}
        </p>
        <a 
          href="#contact" 
          className="inline-flex items-center gap-2 text-brand-off-white text-xs font-bold uppercase tracking-widest border-b border-brand-medium pb-1 hover:text-brand-light-green hover:border-brand-light-green transition-all"
        >
          Enquire Now
        </a>
      </div>
    </motion.div>
  );
};

interface ProjectsProps {
  listings: Project[];
}

export default function Projects({ listings }: ProjectsProps) {
  return (
    <section id="projects" className="bg-brand-darkest py-20 md:py-32 border-b border-brand-medium">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 md:mb-24">
          <span className="text-brand-light-green text-[11px] font-bold uppercase tracking-[2px] mb-4 block">
            OUR PORTFOLIO
          </span>
          <h2 className="font-serif text-3xl md:text-[38px] leading-tight text-brand-off-white">
            Our Projects
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {listings.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
