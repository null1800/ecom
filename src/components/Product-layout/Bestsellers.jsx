// src/components/Body/Body.jsx
import React from "react";
import ProductCarousel from "./ProductCarouselFeatured";

const products = [
  {
    id: 1,
    title: "Nike Air Max 90",
    category: "Kicks",
    price: 129.99,
    description: "Classic running shoe with timeless design.",
    img: "https://images.unsplash.com/photo-1603036050855-0d77c10e1eb2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8TmlrZSUyMEFpciUyME1heCUyMDkwfGVufDB8fDB8fHww",
    bestselling: true
  },
  {
    id: 2,
    title: "iPhone 14 Pro",
    category: "Phones & Accessories",
    price: 999.99,
    description: "The latest Apple smartphone with A16 chip.",
    img: "https://images.unsplash.com/photo-1661961112953-d84d10a6e6a5",
    bestselling: true
  },
  {
    id: 3,
    title: 'MacBook Pro 16"',
    category: "Laptops",
    price: 2399.99,
    description: "High performance laptop for professionals.",
    img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
    bestselling: true
  },
  {
    id: 4,
    title: "Denim Jacket",
    category: "Fashion",
    price: 79.99,
    description: "Stylish and comfortable denim jacket.",
    img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f",
    bestselling: false
  },
  {
    id: 5,
    title: "Galaxy Buds",
    category: "Phones & Accessories",
    price: 149.99,
    description: "Wireless earbuds with high-quality audio.",
    img: "https://images.unsplash.com/photo-1585386959984-a415522b831c",
    bestselling: false
  },
  {
    id: 6,
    title: "Sony PlayStation 5",
    category: "Gaming",
    price: 499.99,
    description: "Next-gen gaming console with ultra-fast SSD.",
    img: "https://images.unsplash.com/photo-1630006187451-76c4b7a54d68",
    bestselling: true
  },
  {
    id: 7,
    title: "GoPro Hero 10",
    category: "Electronics",
    price: 399.99,
    description: "Action camera with stunning 5.3K video quality.",
    img: "https://images.unsplash.com/photo-1631345059494-97e94e6c9c35",
    bestselling: false
  },
  {
    id: 8,
    title: "AirPods Pro",
    category: "Phones & Accessories",
    price: 249.99,
    description: "Active noise cancellation and immersive sound.",
    img: "https://images.unsplash.com/photo-1603110962445-85046a6117d7",
    bestselling: true
  },
  {
    id: 9,
    title: "Dell XPS 13",
    category: "Laptops",
    price: 1499.99,
    description: "Lightweight, ultra-portable laptop with high performance.",
    img: "https://images.unsplash.com/photo-1610536063944-bf3c9871b0f7",
    bestselling: false
  },
  {
    id: 10,
    title: "Canon EOS R5",
    category: "Cameras",
    price: 3899.99,
    description: "Mirrorless camera with 8K video recording.",
    img: "https://images.unsplash.com/photo-1581119271697-87e99f25cb89",
    bestselling: false
  },
  {
    id: 11,
    title: "Blender 5000X",
    category: "Home Appliances",
    price: 149.99,
    description: "High-speed blender for all your smoothie needs.",
    img: "https://images.unsplash.com/photo-1562143139-b3d7b989d5b0",
    bestselling: false
  },
  {
    id: 12,
    title: "Yoga Mat",
    category: "Sports",
    price: 39.99,
    description: "Non-slip yoga mat for comfortable workouts.",
    img: "https://images.unsplash.com/photo-1567436898-0fa6270c1c35",
    bestselling: false
  },
  {
    id: 13,
    title: "The Great Gatsby",
    category: "Books",
    price: 14.99,
    description: "Classic novel by F. Scott Fitzgerald.",
    img: "https://images.unsplash.com/photo-1571822046157-42b3a20b2d35",
    bestselling: false
  },
  {
    id: 14,
    title: "Dumbbells Set",
    category: "Sports",
    price: 99.99,
    description: "Adjustable dumbbells for home workouts.",
    img: "https://images.unsplash.com/photo-1612445098227-b2541578adf5",
    bestselling: true
  },
  {
    id: 15,
    title: "Smart Thermostat",
    category: "Home Appliances",
    price: 129.99,
    description: "Programmable thermostat with Wi-Fi connectivity.",
    img: "https://images.unsplash.com/photo-1612897812985-d14a5a9eeb29",
    bestselling: false
  }
];

// Filter bestselling products
const bestsellingProducts = products.filter((product) => product.bestselling);

const Bestsellers = () => {
  return (
    <div className="bg-gray-100 py-10">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold mb-4">Bestselling</h2>
        <ProductCarousel products={bestsellingProducts} />
      </div>
    </div>
  );
};

export default Bestsellers;
