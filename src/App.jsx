import Home from "./pages/Home";
import React, { useState, useEffect } from "react";
import Blog from "./pages/Blog";
import Products from "./pages/Products";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProductDetails from "./pages/ProductDetails";
import BlogDetails from "./pages/BlogDetails";
import { Route, Routes } from "react-router-dom";


export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  
  useEffect(() => {
    if (localStorage.getItem("theme") === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);


  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
    if (!darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  return (
    <div className="min-h-screen bg-gray-200 dark:bg-gray-900 dark:text-white transition-colors">

        <Navbar />
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/blog' element={<Blog/>}/>
          <Route path='/products/:id' element={<ProductDetails/>}/>
          <Route path="/blogs/:id" element={<BlogDetails />} />
          <Route path='/products' element={<Products/>}/>
        </Routes>

        <Footer />
  

      <button
        onClick={toggleDarkMode}
        className="fixed bottom-5 right-5 bg-gray-800 dark:bg-gray-200
        text-white dark:text-black px-4 py-2 rounded-full shadow-lg hover:scale-105 transition"
      >
        {darkMode ? "☀️ Light" : "🌙 Dark"}
      </button>
    </div>
  );
}
