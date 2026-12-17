import { useState ,useEffect, useRef} from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
function SleepingPills() {

  return (
    <>
      

      <Navbar />

      {/*Main Page   */}
      <main className="flex-1 relative z-10">
        <div className="min-h-screen bg-gray-50 py-8 sm:py-12 md:py-16 px-4 md:px-10">
          <div className="max-w-7xl mx-auto mb-10">

            <Link to = "/">
            <button className="text-gray-900 font-semibold mb-4 flex items-center gap-1 hover:underline text-sm">
              ← Back
            </button>
            </Link>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900">
              Sleeping Pills
            </h2>
            <p className="text-gray-900 mt-2 text-sm">8 product found</p>
          </div>
          {/* first card  */}
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            <div className=" transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer bg-white shadow-md rounded-xl overflow-hidden ">
              {/* First Image  */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1767163793480_zopisign-7.jpg"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  Zopisign 7.5mg
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>
            {/* second card  */}

            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              {/* second Image  */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1767164273788_hypnite-1-4.jpg"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  Hypnite-1
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>
            {/* Third card */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              {/* third Image  */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1767174318293_zopfres-20-1.jpg"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  Zopiclone 20mg
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>
            {/* Fourth Card  */}
            <div className="bg-white shadow-md rounded-xl overflow-hiddentransition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              {/*Fourth  Image  */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1767163708095_zopisign-10.jpg"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                 Zopisign 10mg
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>
            {/* fifth card */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              {/* fifth  Image  */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1767176189204_zop-1.jpg"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  Zopiclone 7.5mg
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>
            {/* sixth card */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              {/* sith Image  */}
              <img
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1767176408627_hypnite-2-4.jpg"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  Hypnite-2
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
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/SLEEPOSE%2010MG.png"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                SLEEPOSE 20MG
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
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1767176760024_zunestar-3mg-2.jpg"
                className="w-full h-52 object-cover"
                alt="Product "
              />
              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  Zunestar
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
export default SleepingPills;
