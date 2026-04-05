// src/components/TestimonialSection.jsx
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const testimonials = [
  {
    id: 1,
    name: "Jane Doe",
    title: "CEO at TechCorp",
    quote:
      "This platform completely transformed how we do business. It's intuitive, efficient, and simply amazing.",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 2,
    name: "John Smith",
    title: "Product Designer",
    quote:
      "I was blown away by the design and usability. The customer support is also top-notch.",
    img: "https://randomuser.me/api/portraits/men/45.jpg",
  },
  {
    id: 3,
    name: "Emily Johnson",
    title: "Freelancer",
    quote:
      "My clients love it! The interface is clean, and the experience is smooth from start to finish.",
    img: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    id: 4,
    name: "Michael Lee",
    title: "Startup Founder",
    quote:
      "I can’t imagine managing our platform without this tool. A game-changer for sure!",
    img: "https://randomuser.me/api/portraits/men/60.jpg",
  },
  {
    id: 5,
    name: "Sara Kim",
    title: "UX Researcher",
    quote:
      "It’s exactly what I needed. The feedback from our team has been overwhelmingly positive.",
    img: "https://randomuser.me/api/portraits/women/68.jpg",
  },
];

const TestimonialSection = () => {
  return (
    <section className="bg-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
          What Our Customers Say
        </h2>
        <p className="mt-4 text-xl text-gray-600">
          Real feedback from real users who trust and love our service.
        </p>
      </div>

      <div className="mt-16 max-w-7xl mx-auto">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={30}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          loop={true}
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.id}>
              <div className="bg-gray-200 rounded-2xl shadow-lg p-8 text-center border border-white h-full">
                <img
                  src={testimonial.img}
                  alt={testimonial.name}
                  className="mx-auto w-24 h-24 rounded-full object-cover border-4 border-gray-400 shadow-md mb-6"
                />
                <p className="text-gray-700 italic mb-4">
                  "{testimonial.quote}"
                </p>
                <h4 className="font-semibold text-lg text-gray-900">
                  {testimonial.name}
                </h4>
                <p className="text-sm text-gray-500">{testimonial.title}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default TestimonialSection;
