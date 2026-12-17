import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function OtherProducts() {

  return (
    <>
      

      <Navbar />

      {/* cards section  */}

      <main className="flex-1 relative z-10">
        <div className="min-h-screen bg-gray-50 py-8 sm:py-12 md:py-16 px-4 md:px-10">
          <div className="max-w-7xl mx-auto mb-10">
            <Link to="/">
              <button className="text-gray-900 font-semibold mb-4 flex items-center gap-1 hover:underline text-sm">
                ← Back
              </button>
            </Link>

            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900">
              {" "}
              Others{" "}
            </h2>
            <p className="text-gray-900 mt-2 text-sm">41 products found</p>
          </div>

          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {/* First Row  */}

            {/* card 1 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1  ">
              <img
                alt="Atarise 10"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756815136338-_DWX9921.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  Atarise 10{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* card 2 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1">
              <img
                alt="Fertogard-50"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756814719523-_DWX9324.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  Fertogard-50{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* card 3 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1 ">
              <img
                alt="ISOJUV-20"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756796151708-_DWX9543.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  ISOJUV-20{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* card 4 */}
            <div className="bg-white shadow-md rounded-xl overflow-hiddencursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1 ">
              <img
                alt="Lipvas 10"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756814522882-_DWX0221.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  Lipvas 10{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* Second Row  */}

            {/* card 1 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1 ">
              <img
                alt="Melorise-7.5"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756814618979-_DWX0243.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  Melorise-7.5{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* card 2 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1">
              <img
                alt="Cozartan-25"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756815479939-_DWX9946.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  Cozartan-25{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* card 3 */}
            <div className="bg-white shadow-md rounded-xl overflow-hiddencursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1 ">
              <img
                alt="Fertogard-25"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756815211590-_DWX9928.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  Fertogard-25{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* card 4 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1 ">
              <img
                alt="Tamoxifen Citrate"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756814884316-_DWX9607.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  Tamoxifen Citrate{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* Third Row  */}

            {/* card 1 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1 ">
              <img
                alt="Buproban-150"
                className="w-full h-52 object-cover"
                src=" https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756814919233-_DWX9796.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  Buproban-150{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* card 2 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1 ">
              <img
                alt="Melorise-15"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756814565836-_DWX0229.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  Melorise-15{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* card 3 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1 ">
              <img
                alt="Silectone-25"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756815602620-_DWX9952.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  Silectone-25{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* card 4 */}
            <div className="bg-white shadow-md rounded-xl overflow-hiddencursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1 ">
              <img
                alt="Telmaheal-80"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756815043654-_DWX9911.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  Telmaheal-80{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* Fourth Row  */}

            {/* card 1 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1 ">
              <img
                alt="Conjugated Estrogens 0.625"
                className="w-full h-52 object-cover"
                src=" https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756814850787-_DWX9564.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  Conjugated Estrogens 0.625{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* card 2 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1 ">
              <img
                alt="Hctzide-12.5mg"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756815166085-_DWX9924.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  Hctzide-12.5mg{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* card 3 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1 ">
              <img
                alt="LIMCEE 500"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/LIMCEE 500.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  LIMCEE 500{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* card 4 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1">
              <img
                alt="Dapasmart 10mg"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/Dapasmart 10mg.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  Dapasmart 10mg{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* Fivth Row  */}

            {/* card 1 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1 ">
              <img
                alt="Atarise 25"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756815089179-_DWX9920.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  Atarise 25{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* card 2 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1">
              <img
                alt="Testomaxx 400 Mg injection"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/Testomaxx 400 Mg injection.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  Testomaxx 400 Mg injection{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* card 3 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1 ">
              <img
                alt="LIPIDATOR 20 MGTAB"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/LIPIDATOR 20 MGTAB (2).png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  LIPIDATOR 20 MGTAB{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* card 4 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1 ">
              <img
                alt="Siroboon 2 mg"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/Siroboon 2 mg (2).png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  Siroboon 2 mg{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* Sixth Row  */}

            {/* card 1 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1 ">
              <img
                alt="LIPIDATOR 40MG"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/LIPIDATOR 20 MGTAB.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  LIPIDATOR 40MG{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* card 2 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1 ">
              <img
                alt="Hctzide-25Hctzide-25"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756815513347-_DWX9948.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  Hctzide-25Hctzide-25{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* card 3 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1">
              <img
                alt="Sumitop-100"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756814812937-_DWX9391.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  Sumitop-100{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* card 4 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1 ">
              <img
                alt="Telmaheal 40"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756814949364-_DWX9845.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  Telmaheal 40{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* Seventh Row  */}

            {/* card 1 */}
            <div className="bg-white shadow-md rounded-xl overflow-hiddencursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1">
              <img
                alt="Trazocan 25"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756815399877-_DWX9940.png "
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  Trazocan 25{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* card 2 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1">
              <img
                alt="Rosufree 5"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756815296361-_DWX9934.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  Rosufree 5{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* card 3 */}
            <div className="bg-white shadow-md rounded-xl overflow-hiddencursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1 ">
              <img
                alt="Unidep SR-300"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756815007021-_DWX9847.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  Unidep SR-300{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* card 4 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1 ">
              <img
                alt="P-Nolol-40mg"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756815544829-_DWX9950.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  P-Nolol-40mg{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* Eigth Row  */}

            {/* card 1 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1 ">
              <img
                alt="P-Nolol-80mg SR"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756815684195-_DWX9954.png "
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  P-Nolol-80mg SR{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* card 2 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1 ">
              <img
                alt="ISOJUV-40"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756796085048-_DWX9539.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  ISOJUV-40{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* card 3 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1">
              <img
                alt="EN-Clofert 50c"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756814288109-_DWX0073.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  EN-Clofert 50c{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* card 4 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1">
              <img
                alt="Hyloric 300mg"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756815247122-_DWX9930.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  Hyloric 300mg{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* nineth Row  */}

            {/* card 1 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1">
              <img
                alt="BUDECORT RESPULES 0.5"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1765956234089_BUDECORT%20RESPULES%200.5.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  BUDECORT RESPULES 0.5{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* card 2 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1">
              <img
                alt="Esoheal 20"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756814339710-_DWX0213.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  Esoheal 20{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* card 3 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1">
              <img
                alt="Fertogard-100"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756814670419-_DWX9323.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  Fertogard-100{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* card 4 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1">
              <img
                alt="Lipvas 20"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756814474350-_DWX0217.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  Lipvas 20{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* Tenth Row  */}

            {/* card 1 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1 ">
              <img
                alt="J GLUT 600MG"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/J GLUT 600MG.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  J GLUT 600MG{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* card 2 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1">
              <img
                alt="Cozartan-50"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756815367104-_DWX9938.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  Cozartan-50{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* card 3 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1 ">
              <img
                alt="Nalsign"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756814420924-_DWX0215.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  Nalsign{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* card 4 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1 ">
              <img
                alt="P-Nolol 20"
                className="w-full h-52 object-cover"
                src="https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756815439910-_DWX9942.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  P-Nolol 20{" "}
                </h4>
                <button className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>

            {/* Eleventh Row  */}

            {/* card 1 */}
            <div className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105 hover:-translate-y-1 ">
              <img
                alt="Silectone-50"
                className="w-full h-52 object-cover"
                src=" https://gqniwicdcpddltqkrphq.supabase.co/storage/v1/object/public/product-images/1756815331067-_DWX9936.png"
              />

              <div className="p-4">
                <h4 className="text-base font-bold text-gray-900 leading-snug">
                  {" "}
                  Silectone-50{" "}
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
export default OtherProducts;
