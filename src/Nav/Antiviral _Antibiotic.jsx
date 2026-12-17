import { useState, useEffect, useRef } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

function Antiviral_Antibiotic() {

  return (
    <div>
      

     <Navbar />

      {/* Main all sections are here */}
      <main className="flex-1 relative z-10">
        <div className="min-h-screen bg-gray-50 py-8 sm:py-12 md:py-16 px-4 md:px-10">
          {/* div for heading and sentence */}
          <div className="max-w-7xl mx-auto mb-10">
            <Link to = "/">
            <button className="text-gray-900 font-semibold mb-4 flex items-center gap-1 hover:underline text-sm">
              ← Back
            </button>
            </Link>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900">
              Antiviral & Antibiotic
            </h2>
            <p className="text-gray-900 mt-2 text-sm">21 products found</p>
          </div>

          {/* main div for 'containers' */}
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756793481716-_DWX9978.png"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  Augmine 1000
                </h2>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm cursor-pointer">
                  View Details
                </button>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756727248645-_DWX0077-removebg-preview%20(2).png"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  Zylomox-500
                </h2>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm cursor-pointer">
                  View Details
                </button>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1767423739155_azee-500-1.jpg"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  Azee-500
                </h2>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm cursor-pointer">
                  View Details
                </button>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756793321270-_DWX9960.png"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  Azicip 250
                </h2>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm cursor-pointer">
                  View Details
                </button>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756793867923-1000mg-wormentel-fenbendazole.jpeg"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  Wormentel 1000mg
                </h2>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm cursor-pointer">
                  View Details
                </button>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756730399181-_DWX9829.png"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  Cephadex 500
                </h2>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm cursor-pointer">
                  View Details
                </button>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756793728094-wormentel-222-tab.jpg"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  Wormentel 222mg
                </h2>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm cursor-pointer">
                  View Details
                </button>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756792496163-_DWX9831.png"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  Cephadex 250
                </h2>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm cursor-pointer">
                  View Details
                </button>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756793114884-_DWX9852.png"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  Ciprodac 500
                </h2>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm cursor-pointer">
                  View Details
                </button>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756814087596-_DWX9506.png"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  Ivermectin 12
                </h2>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm cursor-pointer">
                  View Details
                </button>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756728263738-_DWX9512-removebg-preview.png"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  Iverheal 3
                </h2>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm cursor-pointer">
                  View Details
                </button>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756792580798-_DWX9839.png"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  Tetracycline-500
                </h2>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm cursor-pointer">
                  View Details
                </button>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756793384713-_DWX9972.png"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  LQuin 500
                </h2>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm cursor-pointer">
                  View Details
                </button>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1767251055285_zoviclovir-400-1.jpg"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  Zoviclovir-400
                </h2>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm cursor-pointer">
                  View Details
                </button>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756793645116-wormentel-444.jpg"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  Wormentel 444mg
                </h2>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm cursor-pointer">
                  View Details
                </button>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1767251749234_valclovir-500-1.jpg"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  Valclovir-500
                </h2>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm cursor-pointer">
                  View Details
                </button>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756792721439-_DWX9841.png"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  Restlin
                </h2>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm cursor-pointer">
                  View Details
                </button>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756793189482-_DWX9926.png"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  DEE-X-1
                </h2>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm cursor-pointer">
                  View Details
                </button>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756730289193-_DWX9515.png"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  Iverheal 6
                </h2>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm cursor-pointer">
                  View Details
                </button>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756793797084-fenbendazole-500mg.jpeg"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  Wormental 500mg
                </h2>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm cursor-pointer">
                  View Details
                </button>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-xl overflow-hidden opacity-100 transition-transform duration-300 ease-in-out hover:scale-103">
              <img
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756793264172-_DWX9957.png"
                alt=""
              />
              <div className="p-4">
                <h2 className="text-base font-bold text-gray-900 leading-snug">
                  Azicip 500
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
    </div>
  );
}

export default Antiviral_Antibiotic;
