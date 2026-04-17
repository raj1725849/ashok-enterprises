/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// DEMO MODE — All data stored in localStorage (browser only)
// To make this production-ready, replace with Firebase Firestore + Google Auth

import AnnouncementBar from "./components/AnnouncementBar";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StatsStrip from "./components/StatsStrip";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Blog from "./components/Blog";
import WhyChooseUs from "./components/WhyChooseUs";
import Reviews from "./components/Reviews";
import Location from "./components/Location";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import AdminToolbar from "./components/AdminToolbar";
import AdminLoginModal from "./components/AdminLoginModal";
import ListingManager from "./components/Admin/ListingManager";
import BlogManager from "./components/Admin/BlogManager";
import BlogPostDetail from "./components/BlogPostDetail";
import { defaultListings, defaultBlogPosts, Listing, BlogPost } from "./data/defaults";
import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { motion, useAnimation } from "motion/react";
import { useInView } from "react-intersection-observer";

function ScrollSection({ children, id }: { children: React.ReactNode; id?: string }) {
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

  return (
    <motion.div
      id={id}
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={{
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
        hidden: { opacity: 0, y: 40 }
      }}
    >
      {children}
    </motion.div>
  );
}

function HomePage({ 
  listings, 
  blogPosts 
}: { 
  listings: Listing[], 
  blogPosts: BlogPost[] 
}) {
  return (
    <>
      <Hero />
      
      <ScrollSection>
        <StatsStrip />
      </ScrollSection>
      
      <ScrollSection id="about">
        <About />
      </ScrollSection>
      
      <ScrollSection id="services">
        <Services />
      </ScrollSection>
      
      <ScrollSection id="projects">
        <Projects listings={listings} />
      </ScrollSection>
      
      <ScrollSection>
        <WhyChooseUs />
      </ScrollSection>
      
      <ScrollSection id="blog">
        <Blog posts={blogPosts} />
      </ScrollSection>
      
      <ScrollSection id="reviews">
        <Reviews />
      </ScrollSection>
      
      <Location />
      
      <ScrollSection id="contact">
        <Contact />
      </ScrollSection>
    </>
  );
}

export default function App() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [listings, setListings] = useState<Listing[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [activeManager, setActiveManager] = useState<"listings" | "blog" | null>(null);

  // Initialize and persist state
  useEffect(() => {
    const adminStatus = localStorage.getItem("isAdmin") === "true";
    setIsAdmin(adminStatus);

    const savedListings = localStorage.getItem("ashok_listings");
    setListings(savedListings ? JSON.parse(savedListings) : defaultListings);

    const savedBlog = localStorage.getItem("ashok_blog");
    setBlogPosts(savedBlog ? JSON.parse(savedBlog) : defaultBlogPosts);
  }, []);

  useEffect(() => {
    if (listings.length > 0) localStorage.setItem("ashok_listings", JSON.stringify(listings));
  }, [listings]);

  useEffect(() => {
    if (blogPosts.length > 0) localStorage.setItem("ashok_blog", JSON.stringify(blogPosts));
  }, [blogPosts]);

  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    setIsAdmin(false);
    setActiveManager(null);
    window.location.reload();
  };

  return (
    <BrowserRouter>
      <main className="font-sans antialiased text-brand-darkest bg-brand-darkest scroll-smooth">
        {isAdmin && (
          <AdminToolbar 
            onLogout={handleLogout}
            onManageListings={() => setActiveManager("listings")}
            onManageBlog={() => setActiveManager("blog")}
          />
        )}
        <AnnouncementBar />
        <Navbar isAdmin={isAdmin} />
        
        <Routes>
          <Route path="/" element={<HomePage listings={listings} blogPosts={blogPosts} />} />
          <Route path="/blog/:slug" element={<BlogPostDetail posts={blogPosts} />} />
        </Routes>
        
        <Footer />
        
        <WhatsAppButton />

        {/* Admin Overlays */}
        <AdminLoginModal onLogin={() => setIsAdmin(true)} />
        
        {activeManager === "listings" && isAdmin && (
          <ListingManager 
            listings={listings} 
            onUpdate={setListings} 
            onClose={() => setActiveManager(null)} 
          />
        )}
        
        {activeManager === "blog" && isAdmin && (
          <BlogManager 
            posts={blogPosts} 
            onUpdate={setBlogPosts} 
            onClose={() => setActiveManager(null)} 
          />
        )}
      </main>
    </BrowserRouter>
  );
}

