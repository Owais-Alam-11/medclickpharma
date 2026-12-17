import { useState,useEffect,useRef } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

function DropShipping(){

  return (
    <>
      

      <Navbar />
      
      {/* cards section  */}

      <main className="flex-1 relative z-10">

        <div className="min-h-screen bg-gray-50 py-8 sm:py-12 md:py-16 px-4 md:px-10">

            <div className="max-w-7xl mx-auto mb-10">

               <Link to = "/">
            <button className="text-gray-900 font-semibold mb-4 flex items-center gap-1 hover:underline text-sm">
              ← Back
            </button>
            </Link>

                <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900"> Drop Shipping </h2>
                <p className="text-gray-900 mt-2 text-sm"> 
                    7 products found
                </p>

            </div>

            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">

              {/* First Row  */}
                 
                  {/* card 1 */}
                  <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1">
                       <img alt="UK to UK Medicine Dropshipping" className="w-full h-52 object-cover" 
                       src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1766211628275_6.jpeg"/>

                  <div className="p-4">
                       <h4 className="text-base font-bold text-gray-900 leading-snug"> UK to UK Medicine Dropshipping </h4>
                       <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                            Inquire via Email
                       </button>
                  </div>
                  </div>

                  {/* card 2 */}
                  <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1">
                       <img alt="Online pharmacy Dropshipping" className="w-full h-52 object-cover" 
                       src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1766211516623_2.jpeg"/>

                  <div className="p-4">
                       <h4 className="text-base font-bold text-gray-900 leading-snug"> Online pharmacy Dropshipping </h4>
                       <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                           Inquire via Email
                       </button>
                  </div>
                  </div>

                  {/* card 3 */}
                  <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1">
                       <img alt="Glolbal Medicine Dropshipping" className="w-full h-52 object-cover" 
                       src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1766211573159_4.jpeg"/>

                  <div className="p-4">
                       <h4 className="text-base font-bold text-gray-900 leading-snug"> Glolbal Medicine Dropshipping </h4>
                       <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                            Inquire via Email
                       </button>
                  </div>
                  </div>

                  {/* card 4 */}
                  <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1">
                       <img alt="US to US Medicine Dropshipping" className="w-full h-52 object-cover" 
                       src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1766211604739_5.jpeg"/>

                  <div className="p-4">
                       <h4 className="text-base font-bold text-gray-900 leading-snug"> US to US Medicine Dropshipping </h4>
                       <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                            Inquire via Email
                       </button>
                  </div>
                  </div>

                {/* Second Row  */}
                 
                  {/* card 1 */}
                  <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1">
                       <img alt="Mail Order Pharmacy Shipping" className="w-full h-52 object-cover" 
                       src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1766211542126_3.jpeg"/>

                  <div className="p-4">
                       <h4 className="text-base font-bold text-gray-900 leading-snug"> Mail Order Pharmacy Shipping </h4>
                       <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                            Inquire via Email
                       </button>
                  </div>
                  </div>

                  {/* card 2 */}
                  <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1">
                       <img alt="Medicine Dropshippers" className="w-full h-52 object-cover" 
                       src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1766211477850_1.jpeg"/>

                  <div className="p-4">
                       <h4 className="text-base font-bold text-gray-900 leading-snug"> Medicine Dropshippers </h4>
                       <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                           Inquire via Email
                       </button>
                  </div>
                  </div>

                  {/* card 3 */}
                  <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1">
                       <img alt="Europe to Europe Medicine Dropshipping" className="w-full h-52 object-cover" 
                       src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1766211657184_7.jpeg"/>

                  <div className="p-4">
                       <h4 className="text-base font-bold text-gray-900 leading-snug"> Europe to Europe Medicine Dropshipping </h4>
                       <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                           Inquire via Email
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
export default DropShipping;