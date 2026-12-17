import { useState, useEffect, useRef } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
function ContactUs() {

  return (
    <>
      

      <Navbar />

      {/* Main Section */}
      <main className="relative z-10 min-h-162.5 px-6 py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[380px_1fr] xl:grid-cols-[420px_1fr] gap-8 lg:gap-14 items-start">
          {/* LEFT - REACH US */}
          <div className="bg-white rounded-[28px] shadow-2xl p-6 sm:p-8 md:p-10">
            <h3 className="text-2xl sm:text-[32px] font-bold text-black mb-7">Reach Us</h3>

            {/* Phone */}
            <div className="flex items-center gap-6 mb-8">
              <div className="w-15 h-15 rounded-full bg-[#e9edf2] flex items-center justify-center shrink-0">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="#4d5b6e">
                  <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                </svg>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-1">Phone</p>

                <p className="text-base sm:text-xl font-semibold text-black">
                  +91 98765 43210
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-6 mb-8">
              <div className="w-15 h-15 rounded-full bg-[#e9edf2] flex items-center justify-center shrink-0">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#4d5b6e"
                  strokeWidth="2"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 7l9 6 9-6" />
                </svg>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-1">Email</p>

                <p className="text-base sm:text-xl font-semibold text-black leading-7 break-all">
                  paramhanstrade
                  <br />
                  @gmail.com
                </p>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-6">
              <div className="w-15 h-15 rounded-full bg-[#e9edf2] flex items-center justify-center shrink-0">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="#4d5b6e">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1112 6a2.5 2.5 0 010 5.5z" />
                </svg>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-1">Location</p>

                <p className="text-base sm:text-xl font-semibold text-black leading-7 break-all">
                  Mumbai, Maharashtra,
                  <br />
                  India
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT - SEND MESSAGE */}
          <div className="relative bg-white rounded-[28px] shadow-2xl p-6 sm:p-8 md:p-10 overflow-hidden">
            {/* Faint background logo */}
            <img
              src="/BG-LOGO.png"
              alt=""
              className="absolute w-64 h-64 sm:w-80 sm:h-80 md:w-105 md:h-105 object-contain opacity-[0.035] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            />

            <div className="relative z-10">
              <h2 className="text-2xl sm:text-3xl md:text-[40px] font-extrabold text-black mb-6 sm:mb-10">
                Send Us a Message
              </h2>

              {/* Form */}
              <form>
                {/* First Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="w-full h-15.5 px-4 rounded-xl border border-[#d4d9df] bg-white text-gray-700 placeholder-gray-400 outline-none focus:border-[#4d5b6e]"
                  />

                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full h-15.5 px-4 rounded-xl border border-[#d4d9df] bg-white text-gray-700 placeholder-gray-400 outline-none focus:border-[#4d5b6e]"
                  />
                </div>

                {/* Second Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  {/* Phone */}
                  <div className="flex h-15.5 rounded-xl border border-[#d4d9df] overflow-hidden">
                    <div className="w-15 flex items-center justify-center border-r border-[#d4d9df] bg-white text-xl">
                      🇮🇳
                    </div>

                    <input
                      type="text"
                      value="+91"
                      readOnly
                      className="w-full px-4 outline-none text-gray-700 bg-white"
                    />
                  </div>

                  <input
                    type="text"
                    placeholder="Location"
                    className="w-full h-15.5 px-4 rounded-xl border border-[#d4d9df] bg-white text-gray-700 placeholder-gray-400 outline-none focus:border-[#4d5b6e]"
                  />
                </div>

                {/* Message */}
                <textarea
                  rows="5"
                  placeholder="Write your message..."
                  className="w-full h-48 resize-none px-4 py-5 rounded-xl border border-[#d4d9df] bg-white text-gray-700 placeholder-gray-400 outline-none focus:border-[#4d5b6e] mb-8"
                ></textarea>

                {/* Button */}
                <button
                  type="submit"
                  className="w-full h-12 sm:h-16 rounded-xl bg-[#4d5b6e] text-white text-lg sm:text-xl font-bold hover:bg-[#3f4b5c] transition-colors duration-200 cursor-pointer"
                >
                  Send Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>

      {/* --------------------------------------------------------- */}
      <Footer />
    </>
  );
}
export default ContactUs;
