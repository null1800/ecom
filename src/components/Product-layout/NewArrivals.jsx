import React from "react";
import ProductCarousel from "./ProductCarouselFeatured";

const products = [
  {
    id: 1,
    title: "Nike Air Max 90",
    category: "Kicks",
    price: 129.99,
    description: "Classic running shoe with timeless design.",
    img: "https://images.unsplash.com/photo-1603036050855-0d77c10e1eb2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8TmlrZSUyMEFpciUyME1heCUyMDkwfGVufDB8fDB8fHww"
  },
  {
    id: 2,
    title: "iPhone 14 Pro",
    category: "Phones & Accessories",
    price: 999.99,
    description: "The latest Apple smartphone with A16 chip.",
    img: "https://images.unsplash.com/photo-1664478711535-fd3cc5d1a99a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D"
  },
  {
    id: 3,
    title: 'MacBook Pro 16"',
    category: "Laptops",
    price: 2399.99,
    description: "High performance laptop for professionals.",
    img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
  },
  {
    id: 4,
    title: "Denim Jacket",
    category: "Fashion",
    price: 79.99,
    description: "Stylish and comfortable denim jacket.",
    img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f"
  },
  {
    id: 5,
    title: "Galaxy Buds",
    category: "Phones & Accessories",
    price: 149.99,
    description: "Wireless earbuds with high-quality audio.",
    img: "https://images.unsplash.com/photo-1600374917838-1df876d745c7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8R2FsYXh5JTIwQnVkc3xlbnwwfHwwfHx8MA%3D%3D"
  },
 
  {
    id: 6,
    title: "AirPods Pro",
    category: "Phones & Accessories",
    price: 249.99,
    description: "Active noise cancellation and immersive sound.",
    img: "https://images.unsplash.com/photo-1588156979435-379b9d365296?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8QWlyUG9kcyUyMFByb3xlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 7,
    title: "Dell XPS 13",
    category: "Laptops",
    price: 1499.99,
    description: "Lightweight, ultra-portable laptop with high performance.",
    img: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8RGVsbCUyMFhQUyUyMDEzfGVufDB8fDB8fHww"
  },
  {
    id: 8,
    title: "T shirt",
    category: "Fashion",
    price: 39.99,
    description: "Exclusive T shirts",
    img: "https://images.unsplash.com/photo-1523381294911-8d3cead13475?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8dCUyMHNoaXJ0fGVufDB8fDB8fHww"
  },
  {
    id: 13,
    title: "Jordans",
    category: "Kicks",
    price: 14.99,
    description: "Classic and Fancy",
    img: "https://images.unsplash.com/photo-1633464130613-0a9154299ac2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8am9yZGFuc3xlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 14,
    title: "Jordans",
    category: "Kicks",
    price: 99.99,
    description: "Classic and Fancy",
    img: "https://images.unsplash.com/photo-1656335362192-2bc9051b1824?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Sm9yZGFuc3xlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 15,
    title: "Air Force 1",
    category: "Kicks",
    price: 129.99,
    description: "Classic and Fancy",
    img: "https://images.unsplash.com/photo-1617659512089-6fdec6c54406?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8QWlyJTIwZm9yY2UlMjAxfGVufDB8fDB8fHww"
  }
];
// New Arrivals: last 5 products in the array
const newArrivals = products.slice(-5);

const NewArrivals = () => {
  return (
    <div className="bg-gray-100 py-10">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold mb-4">New Arrivals</h2>
        <ProductCarousel products={newArrivals} />
      </div>
    </div>
  );
};

export default NewArrivals;
