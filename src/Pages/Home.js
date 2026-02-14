import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom"; // React Router
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation, Autoplay, EffectFade, Thumbs } from "swiper/modules";
import Tilt from "react-parallax-tilt"; // 3D Tilt effect

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function Home() {
    const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1, // show 1 slide at a time
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    arrows: false,
  };

const projects = [
  {
    title: "Residential House Demolition",
    desc: "Safe and efficient demolition of residential property in Brisbane.",
    image: "https://assets.architectureanddesign.com.au/4_demo_fad4dda37a.jpg", 
  },
  {
    title: "Commercial Building Demolition",
    desc: "High-rise office demolition with precision and safety standards.",
    image: "https://images.squarespace-cdn.com/content/v1/58af97f5440243fe3d552306/67128abd-6627-4c7d-a9c6-63a601db4c14/Building-Demolition-Changed.jpg", 
  },
  {
    title: "Asbestos Removal Project",
    desc: "Certified asbestos removal ensuring maximum safety compliance.",
    image: "https://www.asbestos.co.nz/wp-content/uploads/2024/08/scientist-wear-chemical-protection-suit-check-dang-2023-11-27-04-51-51-utc-min-scaled-1-1024x683.jpg", 
  },
  {
    title: "Industrial Site Clearance",
    desc: "Large-scale industrial clearance project completed on time.",
    image: "https://hirltd.co.uk/wp-content/uploads/2024/11/WhatsApp-Image-2023-11-29-at-17.57.04-2-1170x517.webp",
  },
  {
    title: "Interior Strip-Out",
    desc: "Office interior strip-out for full renovation and redesign.",
    image: "https://t0.gstatic.com/images?q=tbn:ANd9GcQIxtGOhZjzK5bsSeqhzTkpPsTdyRgG_iJPRC98PCoQGTWL9sW10q1yJcHeyDGVdtQOmy8O7U-9",
  },
];


    const testimonials = [
  {
    name: "John Smith",
    role: "Project Manager, BuildCo",
    review:
      "YN Demolition handled our commercial site demolition with professionalism and safety. Their team delivered on time and exceeded expectations.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Emily Johnson",
    role: "Property Developer",
    review:
      "We were impressed by their asbestos removal process. Safety and compliance were top-notch, and the crew was highly skilled.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Michael Lee",
    role: "Civil Engineer, UrbanWorks",
    review:
      "A fantastic team to work with! From start to finish, YN Demolition provided clear communication and high-quality results.",
    image: "https://randomuser.me/api/portraits/men/65.jpg",
  },
];

  const posts = [
  {
    img: "https://abyssdemolition.com.au/wp-content/uploads/2025/02/Progress_photo1.jpg.webp",
    title: "Top 5 Safety Tips for Asbestos Removal",
    desc: "Learn the essential safety measures you should know before starting any asbestos removal project.",
    link: "",
  },
  {
    img: "https://abyssdemolition.com.au/wp-content/uploads/2024/05/DJI_0810-2048x1152.jpg.webp",
    title: "The Future of Demolition in Australia",
    desc: "Explore how innovation and new technology are shaping the future of large-scale demolitions.",
    link: "",
  },
  {
    img: "https://abyssdemolition.com.au/wp-content/uploads/2025/02/AdobeStock_1087923659-2048x2048.jpeg",
    title: "Why Choose Licensed Contractors?",
    desc: "Understand the risks of hiring unlicensed contractors and why certified experts matter.",
    link: "/",
  },
];
  return (
    <div className="font-sans text-gray-800">
<section class="py-16 bg-gray-50 dark:bg-gray-900">
  <div class="container mx-auto px-6">
    <h2 class="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-800 dark:text-gray-100">
      Our Core Expertise
    </h2>
    <p class="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
      We specialize in a wide range of services, from residential and commercial projects to innovative infrastructure development.
    </p>

    <div class="grid md:grid-cols-3 gap-8">

      <div class="relative group bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-6 overflow-hidden">
        <div class="absolute inset-0 bg-blue-600 dark:bg-blue-700 opacity-0 group-hover:opacity-10 transition-opacity duration-300 z-0"></div>
        
        <div class="relative z-10 flex flex-col items-center text-center">
          <div class="w-28 h-28 mb-5 rounded-full overflow-hidden border-4 border-gray-200 dark:border-gray-700 group-hover:border-blue-500 transition-colors duration-300">
            <img
              src="https://i.ibb.co.com/6M5RQJZ/Whats-App-Image-2025-09-06-at-10-47-23-AM.jpg"
              alt="Demolition"
              class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          </div>
          
          <h3 class="text-xl font-semibold mb-3 text-gray-800 dark:text-gray-100">Demolition</h3>
          
          <p class="text-gray-600 dark:text-gray-400 text-sm mb-5 leading-relaxed">
            Safe and efficient demolition services for residential, commercial, and industrial projects. We guarantee compliance and sustainability.
          </p>
          
          <a href="" class="inline-block px-6 py-2 bg-blue-600 text-white text-sm font-medium rounded-full shadow-md hover:bg-blue-700 transition-colors duration-300 transform hover:scale-105">
           <Link to="AboutYN" className="">YN Demolition</Link> 
          </a>
        </div>
      </div>

      <div class="relative group bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-6 overflow-hidden">
        <div class="absolute inset-0 bg-green-600 dark:bg-green-700 opacity-0 group-hover:opacity-10 transition-opacity duration-300 z-0"></div>
        
        <div class="relative z-10 flex flex-col items-center text-center">
          <div class="w-28 h-28 mb-5 rounded-full overflow-hidden border-4 border-gray-200 dark:border-gray-700 group-hover:border-green-500 transition-colors duration-300">
            <img
              src="https://i.ibb.co.com/qMGzB0zD/Whats-App-Image-2025-09-06-at-10-47-13-AM.jpg"
              alt="Civil"
              class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          </div>
          
          <h3 class="text-xl font-semibold mb-3 text-gray-800 dark:text-gray-100">Civil</h3>
          
          <p class="text-gray-600 dark:text-gray-400 text-sm mb-5 leading-relaxed">
            Delivering civil works including site preparation, excavation, and infrastructure development with precision and quality.
          </p>
          
          <a href="#" class="inline-block px-6 py-2 bg-green-600 text-white text-sm font-medium rounded-full shadow-md hover:bg-green-700 transition-colors duration-300 transform hover:scale-105">
                     <Link to="CivilWorks" className="">CivilWorks</Link> 

          </a>
        </div>
      </div>

      <div class="relative group bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-6 overflow-hidden">
        <div class="absolute inset-0 bg-red-600 dark:bg-red-700 opacity-0 group-hover:opacity-10 transition-opacity duration-300 z-0"></div>
        
        <div class="relative z-10 flex flex-col items-center text-center">
          <div class="w-28 h-28 mb-5 rounded-full overflow-hidden border-4 border-gray-200 dark:border-gray-700 group-hover:border-red-500 transition-colors duration-300">
            <img
              src="https://i.ibb.co.com/B2656zKV/Whats-App-Image-2025-09-06-at-10-47-16-AM.jpg"
              alt="Construction"
              class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          </div>
          
          <h3 class="text-xl font-semibold mb-3 text-gray-800 dark:text-gray-100">Construction</h3>
          
          <p class="text-gray-600 dark:text-gray-400 text-sm mb-5 leading-relaxed">
            Modern and innovative construction solutions tailored to meet client needs while maintaining safety and sustainability.
          </p>
          
          <a href="#" class="inline-block px-6 py-2 bg-red-600 text-white text-sm font-medium rounded-full shadow-md hover:bg-red-700 transition-colors duration-300 transform hover:scale-105">
                       <Link to="Construction" className="">Construction</Link> 

          </a>
        </div>
      </div>

    </div>
  </div>
</section>



{/* Services Section */}
<section className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-100">
  <div className="container mx-auto px-6 text-center">
    {/* Heading */}
    <h2 className="text-5xl font-extrabold text-gray-900 mb-6 drop-shadow-md">
      Our Services
    </h2>
    <p className="text-xl text-gray-700 mb-16 max-w-2xl mx-auto leading-relaxed">
      Comprehensive demolition and asbestos removal solutions tailored to your
      unique needs, delivered with precision and care.
    </p>

    {/* Services Grid */}
    <div className="grid gap-12 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {[
  {
    title: "Residential Demolition",
    desc: "Safe and efficient demolition of houses and residential units, ensuring minimal disruption to surrounding areas.",
    image: "https://i.ibb.co.com/JR1tyQ65/Whats-App-Image-2025-09-06-at-10-47-34-AM.jpg",
    slogan: "🏠 Precision in Every Home",
  },
  {
    title: "Commercial Demolition",
    desc: "Expert demolition services for commercial properties, from small offices to large industrial complexes, on time and within budget.",
    image: "https://i.ibb.co.com/S7Bvzc9G/Whats-App-Image-2025-09-05-at-9-38-01-PM-1.jpg",
    slogan: "🏢 Efficiency for Large Projects",
  },
  {
    title: "Asbestos Removal",
    desc: "Certified asbestos removal ensuring the highest standards of safety and full compliance with all regulatory requirements.",
    image: "https://i.ibb.co.com/gLpCbYJ4/Whats-App-Image-2025-09-05-at-9-38-04-PM.jpg",
    slogan: "⚠️ Safety is Our Priority",
  },
].map((service, idx) => (
        <div
          key={idx}
          className="bg-white rounded-3xl shadow-xl hover:shadow-2xl overflow-hidden transform hover:-translate-y-3 hover:scale-[1.02] transition duration-500 ease-in-out border border-gray-200"
        >
          {/* Image Section */}
          <div className="relative h-64 overflow-hidden">
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-full object-cover transform hover:scale-110 transition duration-700 ease-in-out"
            />
            <div className="absolute inset-0 bg-black/40 flex items-end p-6">
              <button className="bg-yellow-400 text-gray-900 px-6 py-2 rounded-full flex items-center gap-2 text-lg font-semibold hover:bg-yellow-500 cursor-pointer transition duration-300 shadow-lg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
                <span>Explore Service</span>
              </button>
            </div>
          </div>

          {/* Content Section */}
          <div className="p-8 text-left bg-white">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              {service.title}
            </h3>
            <p className="text-gray-600 mb-4 leading-relaxed text-sm">
              {service.desc}
            </p>
            <p className="text-yellow-600 font-extrabold text-base tracking-wide">
              {service.slogan}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>




{/* Story Section */} 
<section className="py-20 bg-gray-50 dark:bg-gray-900">
  <div className="container mx-auto px-6 max-w-7xl">
    <div className="flex flex-col lg:flex-row items-center lg:space-x-12">
      
      {/* Image Side */}
      <div className="lg:w-1/2 mb-10 lg:mb-0 relative group">
        <img 
          src="https://i.ibb.co.com/VchScrzt/Whats-App-Image-2025-09-06-at-10-47-17-AM.jpg"
          alt="YN Demolition team at a project site" 
          className="rounded-2xl shadow-2xl transform -rotate-3 group-hover:rotate-0 transition-transform duration-500 w-full h-auto object-cover"
        />
        <img 
          src="https://i.ibb.co.com/B2656zKV/Whats-App-Image-2025-09-06-at-10-47-16-AM.jpg"
          alt="Wide demolition project view" 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full object-cover rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-transparent opacity-30 rounded-2xl"></div>
      </div>

      {/* Text Side */}
      <div className="lg:w-1/2 text-center lg:text-left">
        <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight">
          The <span className="text-blue-600 dark:text-blue-500">YN Demolition</span> Story
        </h2>
        <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
          Established in 2002, YN Demolition has become Queensland’s premier provider of demolition and asbestos removal services. Our expert team has successfully completed countless projects across the residential, commercial, and industrial sectors, earning a reputation for reliability and excellence.
        </p>
        <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
          We believe in a modern approach to every job, focusing on <strong>innovation</strong>, <strong>safety</strong>, and <strong>environmental responsibility</strong>. Our commitment to these core principles ensures every project is completed to the highest standard, delivering peace of mind and exceptional results for our clients.
        </p>
        <div className="mt-8">
          <a 
            href="#"
            className="inline-block px-8 py-3 text-lg font-medium text-white bg-blue-600 rounded-full shadow-lg hover:bg-blue-700 transform hover:-translate-y-1 transition-all duration-300"
          >
            Discover Our Values
          </a>
        </div>
      </div>

    </div>
  </div>
</section>


{/* Why Choose Section */}
<section
  className="py-20 bg-fixed bg-cover bg-center relative"
  style={{
    backgroundImage:
      "url('https://i.ibb.co.com/j9dHZX8N/Whats-App-Image-2025-09-06-at-10-47-11-AM.jpg')",
  }}
>
  {/* Overlay */}
  <div className="absolute inset-0 bg-black/60"></div>

  <div className="relative container mx-auto px-6 text-center max-w-6xl">
    {/* Heading & Description */}
    <h2 className="text-4xl text-white font-bold mb-4 drop-shadow-lg">
      Why Choose <span className="text-yellow-400">YN Demolition?</span>
    </h2>
    <p className="text-white/90 text-lg mb-12 max-w-2xl mx-auto">
      YN Demolition, Queensland’s top demolition leader since 2002, excels in
      large-scale projects with unmatched precision and safety. Here’s why
      we’re #1!
    </p>

    {/* Cards */}
    <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
      {/* Extensive Reach and Mobility */}
      <div className="bg-white/90 backdrop-blur-lg p-6 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition duration-300">
        <div className="flex justify-center mb-4">
          <img
            src="https://img.icons8.com/color/96/worldwide-location.png"
            alt="Reach & Mobility"
            className="w-14 h-14"
          />
        </div>
        <h3 className="text-xl font-semibold mb-2">
          Extensive Reach and Mobility
        </h3>
        <p className="text-gray-600 text-sm">
          With branches in Brisbane and Townsville, we efficiently mobilise our
          fleet to service all of South East Queensland, Northern New South
          Wales, the Northern Territory, and beyond.
        </p>
      </div>

      {/* Comprehensive Licensing and Certification */}
      <div className="bg-white/90 backdrop-blur-lg p-6 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition duration-300">
        <div className="flex justify-center mb-4">
          <img
            src="https://img.icons8.com/color/96/certificate.png"
            alt="Licensing & Certification"
            className="w-14 h-14"
          />
        </div>
        <h3 className="text-xl font-semibold mb-2">
          Comprehensive Licensing & Certification
        </h3>
        <p className="text-gray-600 text-sm">
          Our A Class Asbestos Removal and Demolition licences, along with ISO
          9001, ISO 45001, and ISO 14001 certifications, ensure safety and
          quality every time.
        </p>
      </div>

      {/* Innovative and Safe Practices */}
      <div className="bg-white/90 backdrop-blur-lg p-6 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition duration-300">
        <div className="flex justify-center mb-4">
          <img
            src="https://img.icons8.com/color/96/safety-hat.png"
            alt="Safety Practices"
            className="w-14 h-14"
          />
        </div>
        <h3 className="text-xl font-semibold mb-2">
          Innovative & Safe Practices
        </h3>
        <p className="text-gray-600 text-sm">
          We provide innovative solutions with a focus on safety,
          environmental responsibility, and strict industry compliance.
        </p>
      </div>

      {/* Client-Centric Approach */}
      <div className="bg-white/90 backdrop-blur-lg p-6 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition duration-300">
        <div className="flex justify-center mb-4">
          <img
            src="https://img.icons8.com/color/96/handshake.png"
            alt="Client-Centric"
            className="w-14 h-14"
          />
        </div>
        <h3 className="text-xl font-semibold mb-2">Client-Centric Approach</h3>
        <p className="text-gray-600 text-sm">
          We work closely with clients to tailor solutions that meet their
          unique needs and exceed expectations in safety and performance.
        </p>
      </div>
    </div>
  </div>
</section>

{/* Certifications Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Certifications & Licenses</h2>
          <p className="text-gray-600 text-lg mb-12">
            Committed to quality, safety, and environmental standards.
          </p>

          <div className="flex justify-center flex-wrap gap-12">
            {[
              { src: "https://abyssdemolition.com.au/wp-content/uploads/2024/05/DAIA-Logo-Short.jpg.webp", title: "ISO 9001" },
              { src: "https://abyssdemolition.com.au/wp-content/uploads/2024/07/Compass-ISO-14001-Stacked-Icon-V1.jpg.webp", title: "ISO 45001" },
              { src: "https://abyssdemolition.com.au/wp-content/uploads/2024/07/Compass-ISO-45001-Stacked-Icon-V1.jpg.webp", title: "ISO 14001" },
              { src: "https://abyssdemolition.com.au/wp-content/uploads/2024/07/Compass-ISO-9001-Stacked-Icon-V1.jpg.webp", title: "ISO 14001" },
            ].map((cert, idx) => (
              <div key={idx} className="flex flex-col items-center gap-4">
                <img src={cert.src} alt={cert.title} className="h-20" />
                <span className="text-gray-700 font-medium">{cert.title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
{/* Featured Projects Section */}
 <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-6 text-center">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 drop-shadow-sm">
          Featured Projects
        </h2>
        <p className="text-lg md:text-xl mb-12 text-gray-600 max-w-2xl mx-auto">
          Explore our recent demolition and construction projects completed with
          safety, precision, and care.
        </p>

        {/* Slider */}
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 1 }, // Mobile
            768: { slidesPerView: 2 }, // Tablet
            1024: { slidesPerView: 3 }, // Desktop
          }}
        >
          {projects.map((project, idx) => (
            <SwiperSlide key={idx}>
              <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition transform hover:-translate-y-2 duration-500">
                {/* Image */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-56 object-cover"
                />
                {/* Content */}
                <div className="p-6 text-left">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">{project.desc}</p>
                  <button className="px-4 py-2 bg-yellow-500 text-gray-900 rounded-full font-semibold text-sm shadow hover:bg-yellow-600 transition">
                    View Details
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>

{/* Client Testimonials Section */}
<section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-4">What Our Clients Say</h2>
        <p className="text-lg text-gray-600 mb-12">
          Hear from our satisfied clients who trusted us for demolition, asbestos removal, and civil projects.
        </p>

        <Slider {...settings}>
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-2xl shadow-lg mx-4 text-left"
            >
              <div className="flex items-center mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-yellow-500"
                />
                <div className="ml-4">
                  <h3 className="text-xl font-semibold">{testimonial.name}</h3>
                  <p className="text-gray-500 text-sm">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-gray-700 italic">“{testimonial.review}”</p>
            </div>
          ))}
        </Slider>
      </div>
    </section>

{/* Call-to-Action Section */}
<section className="relative py-24 bg-gradient-to-r from-yellow-500 via-yellow-600 to-yellow-700 text-white overflow-hidden">
  {/* Background Shape / Overlay */}
  <div className="absolute inset-0 opacity-20">
    <img 
      src="https://i.ibb.co.com/chb9kwtB/Whats-App-Image-2025-09-05-at-9-38-01-PM.jpg" 
      alt="CTA Background" 
      className="w-full h-full object-cover"
    />
  </div>

  <div className="relative container mx-auto px-6 text-center">
    {/* Heading */}
    <h2 className="text-4xl md:text-5xl font-extrabold mb-6 drop-shadow-lg">
      Ready to Start Your Next Project?
    </h2>
    <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto text-gray-100">
      Partner with <span className="font-semibold">Abyss Demolition</span> for safe, efficient, and certified demolition & asbestos removal.  
      Get your free quote today and experience industry-leading service.
    </p>

    {/* Buttons */}
    <div className="flex justify-center gap-6 flex-wrap">
      <a
        href="/"
        className="px-8 py-4 bg-white text-yellow-600 font-semibold rounded-xl shadow-lg 
                  hover:bg-gray-100 hover:scale-105 transform transition duration-300"
      >
        Get a Free Quote
      </a>
      <a
        href="/contact"
        className="px-8 py-4 border-2 border-white font-semibold rounded-xl shadow-lg 
                  hover:bg-white hover:text-yellow-700 hover:scale-105 transform transition duration-300"
      >
        Contact Us
      </a>
    </div>
  </div>
</section>
{/* Blog / Resources Section */}   
  <section className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-black relative">
      <div className="container mx-auto px-6 text-center relative z-10">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-white drop-shadow-lg">
          Latest Insights & Resources
        </h2>
        <p className="text-lg text-gray-300 mb-12 max-w-2xl mx-auto">
          Stay updated with demolition trends, safety practices, and expert tips from our team.
        </p>

        {/* Swiper Carousel */}
        <Swiper
          modules={[Pagination, Navigation, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          navigation={true}
          loop={true}
          className="pb-12"
        >
          {posts.map((post, idx) => (
            <SwiperSlide key={idx}>
              <Tilt tiltMaxAngleX={12} tiltMaxAngleY={12} glareEnable={true} glareMaxOpacity={0.2}>
                <div className="relative group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">
                  {/* Blog Image */}
                  <img
                    src={post.img}
                    alt={post.title}
                    className="w-full h-72 object-cover transform group-hover:scale-110 transition duration-500"
                  />

                  {/* Card Content */}
                  <div className="absolute bottom-4 left-4 right-4 p-6 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl">
                    <h3 className="text-lg md:text-xl font-bold text-white mb-2">
                      {post.title}
                    </h3>
                    <p className="text-sm text-gray-200 mb-3 line-clamp-2">
                      {post.desc}
                    </p>
                    <a
                      href={post.link}
                      className="inline-block px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-black font-semibold rounded-lg shadow-md transition"
                    >
                      Read More →
                    </a>
                  </div>
                </div>
              </Tilt>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>

    </div>
  );
}

export default Home;

