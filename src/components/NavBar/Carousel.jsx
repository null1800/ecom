import React, { useState, useEffect } from 'react';
import img1 from '../../assets/carouselImg/Carousel 1.jpg';
import img2 from '../../assets/carouselImg/Carousel 2.jpg';
import img3 from '../../assets/carouselImg/Carousel 3.jpg';

const Carousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: img1,
      title: "Fashion Trends",
      description: "Update your wardrobe with new styles.",
    },
    {
      image: img2,
      title: "Latest Electronics",
      description: "Shop the latest tech gadgets!",
    },
    {
      image: img3,
      title: "Beauty Products",
      description: "Discover top beauty brands.",
    },
  ];

  const goToNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  useEffect(() => {
    const slideInterval = setInterval(goToNextSlide, 5000);
    return () => clearInterval(slideInterval);
  }, []);

  return (
    <div className="relative w-full">
      <div className="relative overflow-hidden">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div key={index} className="w-full flex-shrink-0 relative h-screen"> {/* 🔥 Full height */}
              <img
                src={slide.image}
                alt={slide.title}
                className="absolute top-0 left-0 w-full h-full object-cover" // 🔥 Image fills container
              />

              {/* Dark Overlay */}
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-black/60 via-black/40 to-transparent z-10"></div>

              {/* Slide Content */}
              <div
                className={`absolute top-1/2 left-10 transform -translate-y-1/2 text-white z-20 max-w-xl transition-opacity duration-500 ${
                  currentSlide === index ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">{slide.title}</h2>
                <p className="text-md sm:text-lg md:text-xl">{slide.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Carousel;
