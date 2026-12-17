import { useState ,useEffect, useRef} from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
function Painkiller() {

  return (
    <>
      

      <Navbar />

      {/*Main Page   */}
      <main className="flex-1 relative z-10">
        <div className="min-h-screen bg-gray-50 py-8 sm:py-12 md:py-16 px-4 md:px-10">
          <div className="max-w-7xl mx-auto mb-10">
            <Link to="/">
              <button className="text-gray-900 font-semibold mb-4 flex items-center gap-1 hover:underline text-sm">
                ← Back
              </button>
            </Link>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900">
             Pain Killer
            </h2>
            <p className="text-gray-900 mt-2 text-sm">11 product found</p>
          </div>
          {/* first card  */}
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              {/*Image  */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756795119717-_DWX9550.png"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  Gabasign-300
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>
            {/* second card  */}

            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              {/* image */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1767702203226_gabasign-tablet-800-1.jpg"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  Gabasign-800
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>
            {/* Third card  */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              {/* image */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756794639422-_DWX0116.png"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  Brufen 200
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>
            {/* 4th img  */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              {/* image */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756794706517-_DWX0125.png"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  Brufen 600
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>
            {/* 5th img  */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              {/* image */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1758016618583-baclosign-25-1.jpg"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  Baclosign Tablets
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>
            {/* 6th img  */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              {/* image */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756795277106-_DWX9710.png"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                 Nervigesic-300
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>
            {/* 7th img  */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              {/* image */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1767702359058_pain-o-soma-500.jpg"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                 Pain-O-Soma
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>
            {/* 8th img  */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              {/*  Image  */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756795341692-150mg-Nervigesic.jpg"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  Nervigesic-150
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>
            {/* 9th img  */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              {/* Image  */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1767163520067_pregabalin-450-3.jpg"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  Preagabalin 450mg Capsules
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>
            {/* 10th img  */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              {/* Image  */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1767702483474_gabasign-tablet-600-3.jpg"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  abasign-600
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>
            {/* 11th img  */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              {/* Image  */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1767702434362_pregarica-75-3.jpg"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  Pregarica 75
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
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
export default Painkiller;
