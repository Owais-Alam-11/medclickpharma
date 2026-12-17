import { useState, useEffect, useRef } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
function BlogFirstPage() {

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
            <Link to ="/BlogMainPage">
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
                    src="newImage.avif"
                    className="card-img w-full h-full object-cover"
                    alt="Doctor Image"
                  />
                </div>
              </div>
              <div className="w-full md:w-1/2 flex flex-col gap-5 anim-slide-r">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">
                  MedClickPharma have a wide range of products for men's health.
                </h1>
                <div className="w-12 h-1 bg-yellow-400 rounded-full"></div>
                <div className="text-gray-600 text-base leading-relaxed space-y-4">
                  <p className="anim-fade-up">
                    Explore the products of MedClickPharma and find the best solution for your health needs. Men's health is often overlooked, but MedClickPharma is committed to changing that with a comprehensive lineup of products.
                  </p>
                  <p className="anim-fade-up">
                   From testosterone support to cardiovascular health, hair loss treatments to urological care — the range is designed with men's unique physiological needs in mind.
                  </p>
                  <p className="anim-fade-up">
                    Each product is formulated by specialists and backed by clinical research, ensuring you get safe, effective solutions delivered discreetly to your door.
                  </p>
                  
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

     {/* --------------------------------------------------------- */}
      <Footer />
    </>
  );
}
export default BlogFirstPage;
