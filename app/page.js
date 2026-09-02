"use client";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import RecentWork from "@/components/RecentWork";
import WorkGallery from "@/components/WorkGallery";
import Footer from "@/components/Footer";
import PageReveal from "@/components/PageReveal";

export default function Home() {
  return (
    <main className="relative bg-[#1C1D20]">
      <PageReveal className="relative z-10 bg-white">
        <Navbar />
        <Hero />
        <About />
        <RecentWork />
        <WorkGallery />
      </PageReveal>
      <Footer />
    </main>
  );
}