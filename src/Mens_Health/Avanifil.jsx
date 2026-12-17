import { useState ,useEffect, useRef} from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
function Avanifil() {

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
              Avanafil
            </h2>
            <p className="text-gray-900 mt-2 text-sm">2 product found</p>
          </div>
          {/* first card  */}
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
            {/* First Image  */}
            <img src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756801692037-_DWX9206.png" className="w-full h-52 object-cover" alt="Product " />
            <div className="p-4">
              <h4 className="text-base font-bold text-gray-900 leading-snug">
                Avana-200
              </h4>
              <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                View Details
              </button>
            </div>
          </div>
          {/* second card  */}
           
            <div className="bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 hover:-translate-y-1 cursor-pointer">
            {/*  Image  */}
            <img src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756801761704-_DWX9208.png" className="w-full h-52 object-cover" alt="Product " />
            <div className="p-4">
              <h4 className="text-base font-bold text-gray-900 leading-snug">
                Avana-100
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
export default Avanifil;
