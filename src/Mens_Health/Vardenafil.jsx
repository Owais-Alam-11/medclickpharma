import { useState ,useEffect, useRef} from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
function Vardenafil() {
  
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
              Vardenafil
            </h2>
            <p className="text-gray-900 mt-2 text-sm">7 product found</p>
          </div>
          {/* first card  */}
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
            {/*  Image  */}
            <img src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1767424683658_super-vilitra-3-Photoroom.png" className="w-full h-52 object-cover" alt="Product " />
            <div className="p-4">
              <h4 className="text-base font-bold text-gray-900 leading-snug">
                Super Vilitra
              </h4>
              <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                View Details
              </button>
            </div>
          </div>
          {/* second card  */}
           
            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
            {/*  Image  */}
            <img src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1767425993080_filitra-professional-1-Photoroom.png" className="w-full h-52 object-cover" alt="Product " />
            <div className="p-4">
              <h4 className="text-base font-bold text-gray-900 leading-snug">
                Filitra Professional
              </h4>
              <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                View Details
              </button>
            </div>
          </div>
          {/* 3rd img  */}
          <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
            {/*  Image  */}
            <img src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1767425188465_vilitra-60-1-Photoroom.png" className="w-full h-52 object-cover" alt="Product " />
            <div className="p-4">
              <h4 className="text-base font-bold text-gray-900 leading-snug">
                Vilitra-60
              </h4>
              <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                View Details
              </button>
            </div>
          </div>
          {/* 4th img  */}
          <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
            {/*  Image  */}
            <img src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1767425217841_vilitra-10-1-Photoroom.png" className="w-full h-52 object-cover" alt="Product " />
            <div className="p-4">
              <h4 className="text-base font-bold text-gray-900 leading-snug">
                Vilitra-10
              </h4>
              <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                View Details
              </button>
            </div>
          </div>
          {/* 5th img */}
          <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
            {/*  Image  */}
            <img src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1767425259631_vilitra-40-1-Photoroom.png" className="w-full h-52 object-cover" alt="Product " />
            <div className="p-4">
              <h4 className="text-base font-bold text-gray-900 leading-snug">
                Vilitra-40
              </h4>
              <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                View Details
              </button>
            </div>
          </div>
          {/* 6th img */}
          <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
            {/*  Image  */}
            <img src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1767425313630_vilitra-20-1-Photoroom.png" className="w-full h-52 object-cover" alt="Product " />
            <div className="p-4">
              <h4 className="text-base font-bold text-gray-900 leading-snug">
                Vilitra-20
              </h4>
              <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                View Details
              </button>
            </div>
          </div>
          {/* 7th img */}
          <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
            {/*  Image  */}
            <img src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1767426031662_zhevitra-20-1-Photoroom.png" className="w-full h-52 object-cover" alt="Product " />
            <div className="p-4">
              <h4 className="text-base font-bold text-gray-900 leading-snug">
                Zhewitra-20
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
export default Vardenafil;
