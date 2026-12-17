import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useState, useEffect, useRef } from "react";

function KamagraAllRange() {

  return (
    <>
      

      <Navbar />

      {/* Main all sections are here */}
      <main className="flex-1 relative z-10">
        <div class="min-h-screen bg-gray-50 py-8 sm:py-12 md:py-16 px-4 md:px-10">
          <div class="max-w-7xl mx-auto mb-10">
            <Link to = "/">
            <button className="text-gray-900 font-semibold mb-4 flex items-center gap-1 hover:underline text-sm">
              ← Back
            </button>
            </Link>
            <h2 class="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900">
              Kamagra All Range
            </h2>
            <p class="text-gray-900 mt-2 text-sm">6 products found</p>
          </div>

          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756794011979-_DWX0012.png"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  Sildenafil Citrate Tablet- Kamagra-100
                </h2>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm cursor-pointer">
                  View Details
                </button>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756794160929-_DWX0024.png"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  Sildenafil Citrate Chewable Tablet (Strawberry with lemon)
                </h2>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm cursor-pointer">
                  View Details
                </button>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756794084702-_DWX0021.png"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  Sildenafil Citrate Chewable Tablet (Pineapple with mint)
                </h2>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm cursor-pointer">
                  View Details
                </button>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1767162790925_kamagra-oral-jelly-2.jpg"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  Sildenafil Oral Jelly 100
                </h2>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm cursor-pointer">
                  View Details
                </button>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756794320957-_DWX9675.png"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  Kamagra
                </h2>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm cursor-pointer">
                  View Details
                </button>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756794218481-_DWX0027.png"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  Sildenafil Citrate Tablet (4 Flavours)
                </h2>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm cursor-pointer">
                  View Details
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* --------------------------------------------------------- */}
      <Footer />
    </>
  );
}

export default KamagraAllRange;
