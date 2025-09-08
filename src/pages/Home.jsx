import HeroSection from "../components/HeroSection";
import FeatureSection from "../components/FeatureSection";
import Workflow from "../components/Workflow";
import Pricing from "../components/Pricing";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";
import Contact from "../components/Contact";
import React from "react";

const Home = () => {
  return (
    <div className="min-h-screen bg-zinc-200 dark:bg-gray-900 dark:text-white transition-colors">

      <div className="max-w-7xl mx-auto pt-20 px-6">
        <HeroSection />
        <FeatureSection />
        <Workflow />
        <Contact />
      </div>
  </div>
  )
}

export default Home
