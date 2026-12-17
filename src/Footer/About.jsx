import { useState, useEffect, useRef } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

function About() {
  return (
    <>
      

      <Navbar />
      {/*------------------------------------------------------------------------------------------------------------------- */}
      {/* Main Class */}
      <main className="flex-1 relative z-10">
        {/* Sections  */}
        <div className="pb-20 mt-10">
          {/* Section-1  */}
          <div className=" text-black py-10 md:py-20 px-4 sm:px-6 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 "> About Us</h1>
            <p className="max-w-3xl mx-auto text-lg text-gray-700">
              We are a trusted medical exporter delivering high-quality
              medicines worldwide with commitment, reliability, and
              transparency.
            </p>
          </div>

          {/* Section-2  */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-16 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <img
              alt="about"
              className=" relative z-10 rounded-2xl shadow-xl object-cover w-full h-64 sm:h-80 md:h-[420px] "
              src="About.jpg"
            />

            <div>
              <h1 className="text-3xl font-bold text-grau-700 mb-5">
                Who We Are
              </h1>

              <p className="text-gray-700 leading-relaxed mb-4">
                We are a global pharmaceutical sourcing and distribution company
                supplying high-quality generic medicines, specialty drugs,
                wellness products, and healthcare solutions.
              </p>

              <p className="text-gray-700 leading-relaxed mb-4">
                Our team ensures verified sourcing, fast dispatch, secure
                packaging, and reliable worldwide delivery.
              </p>

              <p className="text-gray-700 leading-relaxed mb-4">
                Trusted by thousands of customers, we focus on affordability,
                authenticity, and superior service.
              </p>
            </div>
          </div>

          {/* Section-3  */}
          <div className="py-10 md:py-16 px-4 sm:px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 text-center gap-4 sm:gap-6 md:gap-10">
              <div className="p-6 bg-gray-100 rounded-xl shadow-lg hover:shadow-xl transition z-10">
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-700 mt-3">
                  12+{" "}
                </h3>

                <p className="text-gray-600 font-medium mt-1">
                  Years Experience{" "}
                </p>
              </div>

              <div className="p-6 bg-gray-100 rounded-xl shadow-lg hover:shadow-xl transition z-10 ">
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-700 mt-3">
                  500+{" "}
                </h3>

                <p className="text-gray-600 font-medium mt-1">
                  Products Available
                </p>
              </div>

              <div className="p-6 bg-gray-100 rounded-xl shadow-lg hover:shadow-xl transition z-10 ">
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-700 mt-3">
                  10k+{" "}
                </h3>

                <p className="text-gray-600 font-medium mt-1">Happy Clients </p>
              </div>

              <div className="p-6 bg-gray-100 rounded-xl shadow-lg hover:shadow-xl transition z-10 ">
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-700 mt-3">
                  50k+{" "}
                </h3>

                <p className="text-gray-600 font-medium mt-1">
                  Worldwide Deliveries{" "}
                </p>
              </div>
            </div>
          </div>

          {/* Section-4  */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-16 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div className="bg-white rounded-2xl shadow-xl border-l-4 border-gray-600 z-10 p-6 sm:p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                Our Mission
              </h3>
              <p className="text-gray-600 leading-relaxed">
                The mission at MedClickPharma is crystal clear to provide
                healthy living with quality generic drugs delivered right to
                one's doorstep. We feel that each human being has the right to
                have access to safe & affordable medicines. We believe in
                continuously upgrading our systems, technology & knowledge to
                enhance our productivity so that we may turn out quality
                products. We're not just about delivering medicines we deliver
                the health and well-being of our customers. We strive to improve
                the quality of your life with every step we take through
                innovative products or rapid and dependable shipping.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-xl border-l-4 border-gray-600 z-10 p-6 sm:p-8 ">
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                Our Vision
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Our vision at MedClickPharma is to serve ailing human beings
                with quality medicines at very affordable prices. We are
                committed to human welfare and relentlessly seek improvement
                avenues in products and services. Constantly upgrading systems
                and staying updated in the field of pharmaceutical innovation,
                we contribute to actively making a difference in the world. We
                envision a future where everybody would have access to the right
                medicines for the enjoyment of a healthy and enriching life. And
                we are trying every bit each day to let this vision turn into
                reality.
              </p>
            </div>
          </div>

          {/* Section-5  */}
          <div className="bg-gray-500/75 text-white py-16 px-6  z-10 ">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 ">
              Why Choose Us?
            </h2>

            <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-10 ">
              <div className="bg-white/70 text-black p-6 rounded-xl shadow-lg flex backdrop-blur-md items-start gap-4">
                <p className="text-gray-800 font-medium">
                  100% authentic and verified products
                </p>
              </div>

              <div className="bg-white/70 text-black p-6 rounded-xl shadow-lg flex backdrop-blur-md items-start gap-4">
                <p className="text-gray-800 font-medium">
                  Fast & secure worldwide shipping
                </p>
              </div>

              <div className="bg-white/70 text-black p-6 rounded-xl shadow-lg flex backdrop-blur-md items-start gap-4">
                <p className="text-gray-800 font-medium">
                  Affordable pricing & bulk deals
                </p>
              </div>

              <div className="bg-white/70 text-black p-6 rounded-xl shadow-lg flex backdrop-blur-md items-start gap-4">
                <p className="text-gray-800 font-medium">
                  24/7 customer support assistance
                </p>
              </div>

              <div className="bg-white/70 text-black p-6 rounded-xl shadow-lg flex backdrop-blur-md items-start gap-4">
                <p className="text-gray-800 font-medium">
                  Secure packaging for all medicines
                </p>
              </div>

              <div className="bg-white/70 text-black p-6 rounded-xl shadow-lg flex backdrop-blur-md items-start gap-4">
                <p className="text-gray-800 font-medium">
                  Trusted by global customers
                </p>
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
export default About;
