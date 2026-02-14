
// const images = [
//   "https://i.ibb.co.com/j9dHZX8N/Whats-App-Image-2025-09-06-at-10-47-11-AM.jpg",
//   "https://i.ibb.co.com/CKMPF4Wy/Whats-App-Image-2025-09-06-at-10-47-10-AM.jpg",
//   "https://i.ibb.co.com/tpHj62r0/Whats-App-Image-2025-09-06-at-10-47-09-AM.jpg",
//   "https://i.ibb.co.com/S7753VX8/Whats-App-Image-2025-09-06-at-10-47-08-AM-1.jpg",
//   "https://i.ibb.co.com/GQXsHgjM/Whats-App-Image-2025-09-06-at-10-47-08-AM.jpg",
// ];

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Autoplay } from "swiper/modules";
import { Pagination } from "swiper/modules";
import { Navigation } from "swiper/modules";

// const images = [
//   "https://mag-engineering.b-cdn.net/wp-content/uploads/2023/04/Building-Demolition-Contractors-Banner-Images-1024x446.png",
//   "https://i.ibb.co/HTmdYf6g/Whats-App-Image-2025-09-06-at-10-47-22-AM.jpg",
//   "https://i.ibb.co/fdC4jRML/Whats-App-Image-2025-09-06-at-10-47-28-AM.jpg",
//   "https://i.ibb.co/6M5RQJZ/Whats-App-Image-2025-09-06-at-10-47-23-AM.jpg"
// ];

const images = [
  "https://mag-engineering.b-cdn.net/wp-content/uploads/2023/04/Building-Demolition-Contractors-Banner-Images-1024x446.png",
  "https://i.ibb.co.com/RpmhV3Ys/Whats-App-Image-2025-09-05-at-9-38-01-PM.jpg", // Excavator / demolition scene
  "https://abyssdemolition.com.au/wp-content/uploads/2024/11/10-e1733441566828.jpg.webp", // Civil construction site
  "https://i.ibb.co.com/zT7PVDS8/Whats-App-Image-2025-09-06-at-10-47-12-AM.jpg", // Industrial demolition machinery
  "https://i.ibb.co.com/Dgvmt4F2/Whats-App-Image-2025-09-06-at-10-47-20-AM-1.jpg", // Workers + site
  "https://abyssdemolition.com.au/wp-content/uploads/2024/04/DSC02856-gnmfBwxT.jpeg.webp", // Crane + structure
];

function HeroCarousel() {
  return (
    <Swiper
      modules={[Autoplay, Pagination, Navigation]}
      spaceBetween={0}
      slidesPerView={1}
      loop={true}
      autoplay={{ delay: 5000, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      navigation={true}
      className="h-[80vh]"
    >
      {images.map((img, idx) => (
        <SwiperSlide key={idx}>
          <section
            className="relative bg-cover bg-center bg-no-repeat h-[80vh] flex items-center"
            style={{ backgroundImage: `url(${img})` }}
          >
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="relative z-10 container mx-auto px-6 text-center text-white">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Professional Demolition & Civil Construction
              </h1>
              <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">
                YN Demolition provides safe, sustainable, and innovative demolition solutions across residential, commercial, and industrial sectors.
              </p>
              <div className="mt-6 space-x-4">
                <a
                  href="/services"
                  className="px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold rounded-lg shadow-md transition"
                >
                  Our Services
                </a>
                <a
                  href="/contact"
                  className="px-6 py-3 bg-white/20 hover:bg-white/40 text-white font-semibold rounded-lg shadow-md transition"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </section>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default HeroCarousel;
