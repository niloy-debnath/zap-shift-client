import React, { useState } from "react";
import service from "../../assets/service.png";

// OurServicesComponent.jsx
// React + Tailwind + DaisyUI component that reproduces the "Our Services" section
// Notes:
// - Place the provided screenshot or icon at: /mnt/data/Screenshot (26).png
// - This component expects Tailwind CSS + DaisyUI to be installed and configured.

export default function OurServices() {
  const [hoverIndex, setHoverIndex] = useState(null); // highlight the center top card by default

  const services = [
    {
      title: "Express & Standard Delivery",
      desc: "We deliver parcels within 24–72 hours in Dhaka, Chittagong, Sylhet, Khulna, and Rajshahi. Express delivery available in Dhaka within 4–6 hours from pick-up to drop-off.",
    },
    {
      title: "Nationwide Delivery",
      desc: "We deliver parcels nationwide with home delivery in every district, ensuring your products reach customers within 48–72 hours.",
    },
    {
      title: "Fulfillment Solution",
      desc: "We also offer customized service with inventory management support, online order processing, packaging, and after-sales support.",
    },
    {
      title: "Cash on Home Delivery",
      desc: "100% cash on delivery anywhere in Bangladesh with guaranteed safety of your product.",
    },
    {
      title: "Corporate Service / Contract In Logistics",
      desc: "Customized corporate services which includes warehouse and inventory management support.",
    },
    {
      title: "Parcel Return",
      desc: "Through our reverse logistics facility we allow end customers to return or exchange their products.",
    },
  ];

  return (
    <section className="py-16 bg-gray-100 flex justify-center">
      <div className="w-[90%] max-w-6xl">
        {/* Card-like container with big rounded corners and dark teal background */}
        <div
          className="rounded-2xl overflow-hidden shadow-2xl"
          style={{ backgroundColor: "#04393b" }}
        >
          <div className="px-10 py-12 text-center">
            {/* small separator */}
            <div className="mx-auto w-10 h-1 bg-white rounded mb-6 opacity-40" />

            <h2 className="text-3xl font-semibold text-white">Our Services</h2>
            <p className="max-w-2xl mx-auto mt-4 text-sm text-slate-200">
              Enjoy fast, reliable parcel delivery with real-time tracking and
              zero hassle. From personal packages to business shipments — we
              deliver on time, every time.
            </p>

            {/* small colored indicator under header (like screenshot) */}
            <div className="flex justify-center mt-6"></div>

            {/* Grid of cards */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((s, idx) => {
                const isHovered = idx === hoverIndex;
                return (
                  <div
                    key={idx}
                    onMouseEnter={() => setHoverIndex(idx)}
                    onMouseLeave={() => setHoverIndex(null)}
                    className={`relative p-6 rounded-xl cursor-pointer transform transition-shadow duration-200 ease-in-out ${
                      isHovered
                        ? "shadow-[0_10px_30px_rgba(0,0,0,0.25)] scale-100"
                        : "shadow-sm hover:shadow-lg hover:-translate-y-1"
                    }`}
                    style={{
                      backgroundColor: isHovered ? "#d6f06a" : "#ffffff",
                    }}
                  >
                    {/* Icon circle - using the uploaded screenshot as placeholder */}
                    <div className="w-16 h-16 rounded-full mx-auto -mt-12 flex items-center justify-center bg-white shadow-md">
                      <img
                        src={service}
                        alt="icon"
                        className="w-10 h-10 object-cover rounded-full"
                      />
                    </div>

                    <h3
                      className={`text-center mt-4 font-semibold ${
                        isHovered ? "text-teal-900" : "text-slate-800"
                      }`}
                    >
                      {s.title}
                    </h3>
                    <p className="mt-3 text-xs text-slate-600 leading-5 text-justify">
                      {s.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
