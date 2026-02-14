import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

function Service() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const services = [
    {
      title: "Residential Demolition",
      desc: "Safe and efficient demolition of houses and residential units.",
      image: "https://i.ibb.co.com/B2RhSPfq/Whats-App-Image-2025-09-05-at-9-38-12-PM.jpg",
      // link: "/",
    },
    {
      title: "Commercial Demolition",
      desc: "Expert demolition services for commercial properties.",
      image: "https://i.ibb.co.com/8nJrNbRL/Whats-App-Image-2025-09-05-at-9-38-10-PM.jpg",
      // link: "/",
    },
    {
      title: "Industrial Demolition",
      desc: "Safe removal of large industrial structures.",
      image: "https://i.ibb.co.com/9mHFcwZK/Whats-App-Image-2025-09-05-at-9-38-08-PM-1.jpg",
      // link: "",
    },
    {
      title: "Bridge Demolition",
      desc: "Demolition of old bridge structures for new construction.",
      image: "https://i.ibb.co.com/Hf7rxqVP/Whats-App-Image-2025-09-05-at-9-38-08-PM.jpg",
      // link: "",
    },
    {
      title: "Asbestos Removal",
      desc: "Certified asbestos removal ensuring safety and compliance.",
      image: "https://i.ibb.co.com/S4YhBTxD/Whats-App-Image-2025-09-05-at-9-38-07-PM.jpg",
      link: "",
    },
    {
      title: "High-Rise Demolition",
      desc: "Demolition of multi-storey buildings in urban areas.",
      image: "https://i.ibb.co.com/7dJ7zTwy/Whats-App-Image-2025-09-05-at-9-38-05-PM.jpg",
      // link: "",
    },
  ];

  return (
    <div className="font-sans text-gray-800 scroll-smooth">
      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center h-[400px] flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://i.ibb.co.com/VchScrzt/Whats-App-Image-2025-09-06-at-10-47-17-AM.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <h1 className="text-white text-4xl md:text-5xl font-bold z-10" data-aos="fade-down">
          Our Services
        </h1>
      </section>

      {/* Services Cards */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-4" data-aos="fade-up">
            What We Offer
          </h2>
          <p className="text-lg text-gray-600 mb-12" data-aos="fade-up" data-aos-delay="100">
            We provide a wide range of demolition and asbestos removal services across Queensland.
          </p>

          <div className="grid gap-10 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="relative group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition duration-500"
                data-aos="fade-up"
                data-aos-delay={idx * 150}
              >
                <img
                  loading="lazy"
                  src={service.image}
                  alt={service.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-70 group-hover:opacity-100 transition duration-500"></div>
                <div className="absolute bottom-6 left-6 right-6 text-left text-white opacity-0 group-hover:opacity-100 transition duration-500">
                  <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                  <p className="text-sm text-gray-200 mb-4">{service.desc}</p>
                  <a
                    href={service.link}
                    className="px-4 py-2 bg-yellow-500 text-black font-semibold rounded-lg shadow hover:bg-yellow-600 transition inline-block"
                  >
                    Learn More
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section
        className="py-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://i.ibb.co.com/S7Bvzc9G/Whats-App-Image-2025-09-05-at-9-38-01-PM-1.jpg')",
        }}
      >
        <div className="bg-black/60 py-20">
          <div className="container mx-auto px-6 text-center text-white">
            <h2 className="text-4xl font-bold mb-4" data-aos="fade-up">
              Why Choose Us?
            </h2>
            <p className="text-lg mb-12" data-aos="fade-up" data-aos-delay="100">
              We deliver safe, efficient, and certified demolition and asbestos removal services with unmatched expertise.
            </p>
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
              {[ 
                { title: "Safety First", icon: "⚡" },
                { title: "Certified Experts", icon: "🏆" },
                { title: "Fast & Efficient", icon: "⏱️" },
                { title: "Customer Focused", icon: "🤝" },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white/10 p-6 rounded-2xl"
                  data-aos="fade-up"
                  data-aos-delay={idx * 150}
                >
                  <div className="text-4xl mb-2">{item.icon}</div>
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-yellow-500 text-black text-center">
        <h2 className="text-4xl font-bold mb-4" data-aos="fade-up">
          Ready to Start Your Project?
        </h2>
        <p className="mb-6" data-aos="fade-up" data-aos-delay="100">
          Contact us today to get a quote or consultation.
        </p>
        <a
          href="/contact"
          className="px-6 py-3 bg-black text-yellow-500 font-semibold rounded-lg shadow hover:bg-gray-900 transition"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          Contact Us
        </a>
      </section>
    </div>
  );
}

export default Service;
