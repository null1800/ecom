import React, { useState, useEffect } from "react";
import SearchBarWithCategory from "../components/NavBar/Search";
import Header from "../components/NavBar/Header";
import ProductGrid from '../components/Product-layout/ProductGrid';
import Body from '../components/Product-layout/Featured';
import NewArrivals from "../components/Product-layout/NewArrivals";
import Bestsellers from "../components/Product-layout/Bestsellers";
import Trending from "../components/Product-layout/Trending";
import TestimonialSection from "../components/Product-layout/Testimonial";

function Home() {
  const [products, setProducts] = useState([]);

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
    <>
      <Header />
      <SearchBarWithCategory />
      <Body />
      <ProductGrid products={products} />
      <NewArrivals />
      <Bestsellers />
      <Trending />
      <TestimonialSection />
    </>
  );
}

export default Home;
