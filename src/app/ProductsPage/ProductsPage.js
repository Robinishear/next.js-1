"use client";

import { useState } from "react";

// Sample products data
const products = [
  { id: 1, name: "iPhone 15", description: "Latest Apple smartphone with A17 chip", price: 1200, category: "mobile" },
  { id: 2, name: "Samsung Galaxy S23", description: "Flagship Android phone with AMOLED display", price: 950, category: "mobile" },
  { id: 3, name: "Dell XPS 13", description: "Ultra-thin laptop with Intel i7 processor", price: 1300, category: "laptop" },
  { id: 4, name: "MacBook Pro 16", description: "Apple M2 Pro Laptop", price: 2500, category: "laptop" },
  { id: 5, name: "iPad Air", description: "Apple tablet with M1 chip", price: 600, category: "tablet" },
  { id: 6, name: "Google Pixel 8", description: "Google smartphone with latest Android", price: 900, category: "mobile" },
  { id: 7, name: "OnePlus 12", description: "Fast charging Android phone", price: 750, category: "mobile" },
  { id: 8, name: "Sony WH-1000XM5", description: "Noise-cancelling headphones", price: 350, category: "accessory" },
  { id: 9, name: "Apple Watch Series 9", description: "Smartwatch with fitness tracking", price: 500, category: "accessory" },
  { id: 10, name: "Lenovo ThinkPad X1", description: "Business laptop with i7 processor", price: 1400, category: "laptop" },
  { id: 11, name: "Samsung Galaxy Tab S9", description: "Android tablet with AMOLED screen", price: 650, category: "tablet" },
  { id: 12, name: "AirPods Pro 2", description: "Wireless earbuds with noise cancellation", price: 250, category: "accessory" },
  { id: 13, name: "HP Spectre x360", description: "Convertible laptop with touchscreen", price: 1350, category: "laptop" },
  { id: 14, name: "Xiaomi 13 Pro", description: "Flagship Android phone", price: 800, category: "mobile" },
  { id: 15, name: "Asus ROG Zephyrus", description: "Gaming laptop with RTX GPU", price: 2000, category: "laptop" },
  { id: 16, name: "iMac 24", description: "Apple desktop with M1 chip", price: 1800, category: "desktop" },
  { id: 17, name: "Microsoft Surface Pro 9", description: "2-in-1 Windows tablet", price: 1200, category: "tablet" },
  { id: 18, name: "Bose QuietComfort 45", description: "Noise-cancelling headphones", price: 330, category: "accessory" },
  { id: 19, name: "Samsung Galaxy Watch 6", description: "Smartwatch with fitness tracking", price: 400, category: "accessory" },
  { id: 20, name: "Google Nest Hub", description: "Smart home display with Google Assistant", price: 130, category: "accessory" }
];

export const metadata = { title: "Products | My Shop" };

export default function ProductsPage() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Our Products</h1>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-gray-100 p-4 rounded-md shadow-md flex flex-col justify-between">
            <div>
              <h2 className="text-xl font-semibold">{product.name}</h2>
              <p className="text-gray-700">{product.description}</p>
              <p className="font-bold mt-2">${product.price}</p>
            </div>
            <button
              onClick={() => setSelectedProduct(product)}
              className="mt-4 bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition"
            >
              Details
            </button>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-md p-6 max-w-md w-full relative shadow-lg animate-fade-in">
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 font-bold text-xl"
            >
              ×
            </button>
            <h2 className="text-2xl font-bold mb-2">{selectedProduct.name}</h2>
            <p className="text-gray-700 mb-2">{selectedProduct.description}</p>
            <p className="font-bold mb-2">${selectedProduct.price}</p>
            <p className="text-gray-500">Category: {selectedProduct.category}</p>
          </div>
        </div>
      )}
    </div>
  );
}
