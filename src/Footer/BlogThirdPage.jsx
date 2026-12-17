import { useState, useEffect, useRef } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
function BlogThirdPage() {

  return (
    <>
      

      <Navbar />
      {/* --------------------------------------------------------- */}
      {/* main section  */}
      <main className="flex-1 relative z-10">
        {/* Section */}
        <section className="w-full px-4 sm:px-6 md:px-12 lg:px-20 py-6 md:py-8">
          <div className="max-w-5xl mx-auto px-4 py-8 anim-fade-up">
            {/* button */}
            <Link to="/BlogMainPage">
            <button className="'back-btn flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900 mb-8 transition-colors duration-200">
              <span className="back-arrow text-lg leading-none">←</span>
              Back to Blogs
            </button>
            </Link>
{/* New Div for main container */}
            <div className="flex flex-col md:flex-row gap-10 items-start">
              <div className="w-full md:w-1/2 shrink-0 anim-slide-l">
                <div className=" h-[clamp(288px,40vw,420px)] w-full rounded-2xl overflow-hidden shadow-md">
                  <img
                    src="Doctor3.avif"
                    className="card-img w-full h-full object-cover"
                    alt="Doctor Image"
                  />
                </div>
              </div>
              <div className="w-full md:w-1/2 flex flex-col gap-5 anim-slide-r">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">
                  Ever had a hairy, itchy, irritated eye? Cyclomune 0.05% Eye Drops can help.
                </h1>
                <div className="w-12 h-1 bg-yellow-400 rounded-full"></div>
                <div className="text-gray-600 text-base leading-relaxed space-y-4">
                  <p className="anim-fade-up">
                    Cyclomune 0.05% Eye Drops are a clinically proven solution for chronic dry eye disease caused by inflammation. If you've been suffering from itching, redness, or irritation, this treatment may be exactly what you need.
                  </p>
                  <p className="anim-fade-up">
                   The active ingredient, cyclosporine, works by targeting the underlying immune response that causes dry eye symptoms. Unlike artificial tears that only provide temporary relief, Cyclomune addresses the root cause.
                  </p>
                  <p className="anim-fade-up">
                   Available to order online through MedClickPharma, with fast delivery and easy prescription upload. Consult your ophthalmologist to see if Cyclomune is right for you.
                  </p>
                  
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* --------------------------------------------------------- */}
      <Footer />  </>
  );
}
export default BlogThirdPage;
