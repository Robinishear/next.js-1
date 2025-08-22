"use client";

import { useState } from "react";
import Image from "next/image";
import { FaTruck, FaLock, FaHeadset, FaFire } from "react-icons/fa";

export default function HomePage() {
  const [openModal, setOpenModal] = useState(null);

  const products = [
    {
      src: "https://storage.googleapis.com/a1aa/image/a3e62c2a-b239-457d-a10f-fe7681c477a1.jpg",
      title: "Smart Watch",
      desc: "Stay connected and track your health with our latest smart watch.",
      details:
        "This Smart Watch has heart rate monitoring, GPS tracking, sleep tracking, and supports notifications from your phone.",
    },
    {
      src: "https://storage.googleapis.com/a1aa/image/4cc962d8-4795-44b8-8d28-7524577f96d5.jpg",
      title: "Wireless Earbuds",
      desc: "Experience crystal clear sound with our noise-cancelling earbuds.",
      details:
        "Wireless Earbuds feature 20 hours of battery life, touch controls, IPX5 water resistance, and premium noise cancellation.",
    },
    {
      src: "https://storage.googleapis.com/a1aa/image/45ba913b-fe48-47fa-f3ba-75263b4aa5da.jpg",
      title: "Smart Home Hub",
      desc: "Control all your smart devices seamlessly from one hub.",
      details:
        "Smart Home Hub connects to multiple smart devices, supports voice control, scheduling, and automation for home convenience.",
    },
    {
      src: "https://storage.googleapis.com/a1aa/image/5b7591fd-b7d3-450b-2f2e-c95797d63d29.jpg",
      title: "Portable Charger",
      desc: "Keep your devices powered on the go with our fast portable charger.",
      details:
        "Portable Charger has 20000mAh capacity, fast charging for multiple devices, and compact design for travel convenience.",
    },
  ];

  return (
    <main className="flex flex-col min-h-screen bg-[#121212] text-white font-sans">

      {/* Hero Section */}
      <section className="flex-grow">
        <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col-reverse md:flex-row items-center md:items-start md:space-x-12">
          
          <div className="w-full md:w-1/2 text-center md:text-left">
            <h1 className="text-5xl font-extrabold leading-tight mb-4">
              Discover the Future of Innovation
            </h1>
            <p className="text-lg text-gray-300 mb-8">
              Explore our cutting-edge products designed to simplify your life and boost your productivity.
            </p>
            <div className="flex justify-center md:justify-start gap-4">
              <a
                className="px-6 py-3 bg-gradient-to-br from-indigo-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:scale-105 transition-transform"
                href="/products"
              >
                View Products
              </a>
              <a
                className="px-6 py-3 border border-indigo-600 text-indigo-600 font-semibold rounded-xl hover:bg-indigo-600 hover:text-white transition"
                href="/login"
              >
                Login
              </a>
            </div>
          </div>

          <div className="w-full md:w-1/2 mb-12 md:mb-0">
            <Image
              src="https://storage.googleapis.com/a1aa/image/b9b1972d-af92-427c-1fb3-27211a54aa28.jpg"
              alt="Futuristic technology illustration"
              width={600}
              height={400}
              className="mx-auto max-w-full rounded-2xl shadow-2xl"
              priority
            />
          </div>

        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-16 bg-[#1a1a1a]">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Why Choose Next Product Hub?</h2>
          <p className="text-gray-400 max-w-xl mx-auto">Providing top-quality products and services for your best shopping experience.</p>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-6 max-w-5xl mx-auto">
          {[
            { icon: <FaTruck />, title: "Fast Delivery", desc: "Quick and safe delivery for all orders." },
            { icon: <FaLock />, title: "Secure Payment", desc: "All transactions are encrypted and safe." },
            { icon: <FaHeadset />, title: "24/7 Support", desc: "Always here to help with your queries." },
          ].map((item, i) => (
            <div key={i} className="bg-[#222222] p-6 rounded-2xl flex-1 text-center hover:scale-105 transition-transform shadow-lg">
              <div className="text-indigo-500 text-3xl mb-3">{item.icon}</div>
              <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
              <p className="text-gray-400 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Daily Deals */}
      <section className="py-16 max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-8">
        <div className="md:w-1/2">
          <span className="inline-flex items-center gap-1 bg-[#6b4a0a] text-[10px] rounded-full px-3 py-1 mb-3">
            <FaFire className="text-[#ff6a00]" />
            Today Only
          </span>
          <h2 className="text-3xl font-bold mb-2">Daily Deals</h2>
          <p className="text-gray-400 mb-4">Fresh deals updated every day</p>
          <div className="flex items-center gap-3 mb-6">
            <span className="text-indigo-500 font-bold text-2xl">$79</span>
            <span className="line-through text-gray-500">$129</span>
            <span className="bg-green-800 text-green-400 text-xs rounded-full px-2 py-0.5">-39%</span>
          </div>
          <div className="flex gap-3">
            <button className="px-5 py-2 bg-indigo-600 rounded-xl text-white font-semibold hover:bg-indigo-700 transition">Shop Now</button>
            <button className="px-5 py-2 border border-gray-600 rounded-xl text-gray-300 hover:text-white hover:border-gray-400 transition">See All</button>
          </div>
        </div>

        <div className="md:w-1/2">
          <Image
            src="https://storage.googleapis.com/a1aa/image/c0c3068d-c4a5-4443-4849-3983cf721e6a.jpg"
            alt="Daily Deals product showcase image"
            width={400}
            height={300}
            className="w-full rounded-2xl shadow-lg"
          />
        </div>
      </section>

      {/* Product Highlights */}
      <section className="py-16 bg-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-extrabold text-center mb-4">Product Highlights</h2>
          <p className="text-gray-400 text-center mb-12">Our top products designed to meet your needs and exceed expectations.</p>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product, i) => (
              <div key={i} className="flex flex-col items-center text-center p-6 rounded-2xl shadow-xl bg-gradient-to-br from-gray-900 to-gray-800 hover:scale-105 transition-transform">
                <Image src={product.src} alt={product.title} width={160} height={160} className="mb-4 w-40 h-40 object-contain" />
                <h3 className="text-xl font-semibold mb-2">{product.title}</h3>
                <p className="text-gray-300 text-sm mb-4">{product.desc}</p>
                <button
                  onClick={() => setOpenModal(i)}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                >
                  View Details
                </button>

                {openModal === i && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
                    <div className="bg-gray-950 p-6 rounded-2xl max-w-md w-full shadow-2xl relative">
                      <button
                        onClick={() => setOpenModal(null)}
                        className="absolute top-3 right-3 text-gray-400 hover:text-white text-xl font-bold"
                        aria-label="Close modal"
                      >
                        ✕
                      </button>
                      <Image src={product.src} alt={product.title} width={400} height={400} className="rounded-2xl mb-4" />
                      <h3 className="text-xl font-bold mb-2">{product.title}</h3>
                      <p className="text-gray-300">{product.details}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
