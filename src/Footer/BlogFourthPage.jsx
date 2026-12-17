import { useState, useEffect, useRef } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
function BlogFourthPage() {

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
                    src="Doctor4.avif"
                    className="card-img w-full h-full object-cover"
                    alt="Doctor Image"
                  />
                </div>
              </div>
              <div className="w-full md:w-1/2 flex flex-col gap-5 anim-slide-r">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">
                  Tired of Dry, Irritated Eyes? Order Cyclomune 0.05% Eye Drops Online Today
                </h1>
                <div className="w-12 h-1 bg-yellow-400 rounded-full"></div>
                <div className="text-gray-600 text-base leading-relaxed space-y-4">
                  <p className="anim-fade-up">
                    It often starts as something small — something you can dismiss at first. You've been scrolling through your phone for hours, your eyes feel gritty, a little tired. You blink a few times and it passes. But then it doesn't pass anymore.
                  </p>
                  <p className="anim-fade-up">
                   Dry eye disease affects millions of people worldwide, and the number is growing with increased screen time. Cyclomune 0.05% Eye Drops offer long-term relief by reducing eye surface inflammation.
                  </p>
                  <p className="anim-fade-up">
                   Order online today through MedClickPharma's secure platform. With a valid prescription, you can have your drops delivered within 2–3 business days. Stop letting dry eyes hold you back.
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
export default BlogFourthPage;
