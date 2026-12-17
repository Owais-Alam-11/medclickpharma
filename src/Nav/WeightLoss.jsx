import { useState ,useEffect, useRef} from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
function Weightloss() {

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
              Weight Loss
            </h2>
            <p className="text-gray-900 mt-2 text-sm">18 product found</p>
          </div>
          {/* first card  */}
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              {/*  Image  */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756797847696-Semaglutide-7.jpg"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  Rybelsus 7mg
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>
            {/* second card  */}

            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              {/* Image  */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/TRULICITY%201.5MG.png"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  TRULICITY 1.5MG
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>
            {/* 3rd card  */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              {/*  Image  */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756798149493-Tirzepatide-5.jpg"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  Mounjaro Kwik Pen 5mg
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>
            {/* 4th Card */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              {/*  Image  */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756798287674-Tirzepatide-Injection-2.5-0.5.jpg"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  Mounjaro 2.5mg Vial
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>
            {/* 5th Card */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              {/*  Image  */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/WEGOVY%20FLEXTOUCH%200.25MG%204%20DOSE.png"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  WEGOVY FLEXTOUCH 0.25 MG 4 DOSE
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>
            {/* 6th card */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              {/*  Image  */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/WEGOVY%20FLEXTOUCH%200.5%20MG%204%20DOSE.png"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  
WEGOVY FLEXTOUCH 0.5 MG 4 DOSE
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>
            {/* 7th card */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              {/*  Image  */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/WEGOVY%20FLEXTOUCH%201.7%20MG%204%20DOSE.png"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                 
WEGOVY FLEXTOUCH 1.7 MG 4 DOSE
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>
            {/* 8th card */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              {/*  Image  */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/Victoza.png"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  Victoza
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>
            {/* 9th card */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              {/*  Image  */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/WEGOVY%20FLEXTOUCH2.4%20MG%204%20DOSE.png"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  WEGOVY FLEXTOUCH 2.4 MG 4 DOSE
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>
            {/* 10th card*/}
            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              {/*  Image  */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756798025011-Tirzepatide-12.5.jpg"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  Mounjaro Kwik Pen 12.5mg
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>
            {/* 11th card */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              {/*  Image  */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756797591327-Orligal-120.jpg"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  Orligal 120mg Capsules
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>
            {/* 12th card */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              {/*  Image  */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/WEGOVY%20FLEXTOUCH%201%20MG%204%20DOSE.png"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  WEGOVY FLEXTOUCH 1 MG 4 DOSE
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>
            {/* 13th card */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              {/*  Image  */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756798225833-Tirzepatide-7.5.jpg"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  Mounjaro kwik Pen 7.5mg
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>
            {/* 14th card */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              {/*  Image  */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756797792592-Semaglutide-3.jpg"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                 Rybelsus 3mg
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>
            {/* 15th card */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              {/*  Image  */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/TRULICITTY%200.75MG.png"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  TRULICITTY 0.75MG
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>
            {/* 16th card */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              {/*  Image  */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756797727403-Semaglutide-14.jpg"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  Rybelsus 14mg
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>
            {/* 17th card */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              {/*  Image  */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756797953793-Tirzepatide-10.jpg"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                 Mounjaro Kwik Pen 10mg
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>
            {/* 18th card */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              {/*  Image  */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756798337570-Tirzepatide-Injection-5-0.5.jpg"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  Maounjaro 5mg Vial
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
export default Weightloss;
