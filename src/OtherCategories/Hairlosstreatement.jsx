import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useState, useEffect, useRef } from "react";

function HairLossTreatment() {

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
              Hair Loss Treatment
            </h2>
            <p class="text-gray-900 mt-2 text-sm">8 products found</p>
          </div>

          {/* div for containers */}
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1767702109868_minoxiboon-2.5-1.jpg"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  Minoxiboon 2.5mg
                </h2>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm cursor-pointer">
                  View Details
                </button>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1767702015836_minoxiboon-5-4.jpg"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  Minoxiboon 5mg
                </h2>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm cursor-pointer">
                  View Details
                </button>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1767701576326_finalo-1.jpg"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  Finalo
                </h2>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm cursor-pointer">
                  View Details
                </button>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756813539893-_DWX0130.png"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  MorrF 10%
                </h2>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm cursor-pointer">
                  View Details
                </button>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756813763280-Finpecia.jpg"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  Finpecia 1mg
                </h2>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm cursor-pointer">
                  View Details
                </button>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1767701728280_minjuv-10-1.jpg"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  SILVEREX OINTMENT
                </h2>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm cursor-pointer">
                  Minjuv-10
                </button>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756813879485-proscalpin.jpg"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  Proscalpin 1mg
                </h2>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm cursor-pointer">
                  Betnovate Cream
                </button>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756813825813-Dutanol.jpg"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  Dutanol 0.5mg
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

export default HairLossTreatment;
