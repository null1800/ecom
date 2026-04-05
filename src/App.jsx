import React, { useState, useEffect } from "react";
import SearchBarWithCategory from "./components/NavBar/Search";
import Header from "./components/NavBar/Header";
import ProductGrid from './components/Product-layout/ProductGrid';

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Body from './components/Product-layout/Featured';
import NewArrivals from "./components/Product-layout/NewArrivals";
import Bestsellers from "./components/Product-layout/Bestsellers";
import Trending from "./components/Product-layout/Trending";

import Footer from "./components/Footer/Footer";
import TestimonialSection from "./components/Product-layout/Testimonial";
import Login from "./components/Log/Login";
import NavBar from "./components/NavBar/NavBar";

function App() {
  const [products, setProducts] = useState([]);
  const [showLogin, setShowLogin] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const mockProducts = []; // mock data
        setProducts(mockProducts);
      } catch (error) {
        console.error('Error fetching products:', error);
        setProducts([]);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div>
      <NavBar onLoginClick={() => setShowLogin(!showLogin)} /> {/* 👈 Pass toggle function */}
      <Header />
      <SearchBarWithCategory />
      <Body />
      {showLogin && <Login />}
      <ProductGrid products={products} />
      <NewArrivals />
      <Bestsellers />
      <Trending />
      <TestimonialSection />
      <Footer />
    </div>
  );
}

export default App;
