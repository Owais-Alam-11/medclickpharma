import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Homepage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/*-----------------------------------------------------------------------------------  */}
      {/* Main first two sections */}
      <main className="flex-1 relative z-10">
        {/* first section */}
        <section className="w-full px-4 md:px-8 py-8">
          <div className="flex flex-col md:flex-row gap-6 max-w-7xl mx-auto ">
            {/* div for heading and cards */}
            <div className="flex-1 rounded-2xl p-5 border-[1.5px] border-[#313851]">
              {/* div for heading */}
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-2xl font-extrabold text-gray-900 font-[Georgia,serif]">
                  BestSeller
                </h2>
                <Link to="/BestSeller"
                  href="#"
                  className="text-sm font-semibold no-underline hover:underline text-[rgb(23,184,197)]"
                >
                  See All
                </Link>
              </div>
              {/* div for cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex flex-col items-center rounded-2xl border-2 border-[#313851] bg-white p-4 gap-3 hover:shadow-lg transition-shadow duration-200 cursor-pointer">
                  {/* 1st card */}
                  <div className="w-full flex items-center justify-center rounded-xl overflow-hidden bg-gray-50 h-35">
                    <img
                      src="Bestseller1.jpg"
                      alt=""
                      className="object-contain w-full h-full"
                    />
                  </div>
                  <p className="text-sm font-semibold text-gray-800 text-center leading-snug mt-1">
                    Cenforce-100
                  </p>
                  <a
                    href="#"
                    className="w-full text-center text-sm font-bold text-gray-200 no-underline rounded-lg py-2 px-4 transition-opacity duration-150 hover:opacity-90 active:scale-95 bg-[rgb(49,56,81)]"
                  >
                    Enquire Now
                  </a>
                </div>
                {/* 2nd Card */}
                <div className="flex flex-col items-center rounded-2xl border-2 border-[#313851] bg-white p-4 gap-3 hover:shadow-lg transition-shadow duration-200 cursor-pointer">
                  <div className="w-full flex items-center justify-center rounded-xl overflow-hidden bg-gray-50 h-35">
                    <img src="Bestsaller2.png" alt="" />{" "}
                  </div>
                  <p className="text-sm font-semibold text-gray-800 text-center leading-snug mt-1">
                    Ivermectin 12
                  </p>
                  <a
                    href="#"
                    className="w-full text-center text-sm font-bold text-gray-200 no-underline rounded-lg py-2 px-4 transition-opacity duration-150 hover:opacity-90 active:scale-95 bg-[rgb(49,56,81)]"
                  >
                    Enquire Now
                  </a>
                </div>
                {/* 3rd card */}
                <div className="flex flex-col items-center rounded-2xl border-2 border-[#313851] bg-white p-4 gap-3 hover:shadow-lg transition-shadow duration-200 cursor-pointer">
                  <div className="w-full flex items-center justify-center rounded-xl overflow-hidden bg-gray-50 h-35">
                    <img src="Bestsaller3.png" alt="" />
                  </div>
                  <p className="text-sm font-semibold text-gray-800 text-center leading-snug mt-1">
                    Nervigesic-300
                  </p>
                  <a
                    href="#"
                    className="w-full text-center text-sm font-bold text-gray-200 no-underline rounded-lg py-2 px-4 transition-opacity duration-150 hover:opacity-90 active:scale-95 bg-[rgb(49,56,81)]"
                  >
                    Enquire Now
                  </a>
                </div>
                {/* 4th Card */}
                <div className="flex flex-col items-center rounded-2xl border-2 border-[#313851] bg-white p-4 gap-3 hover:shadow-lg transition-shadow duration-200 cursor-pointer">
                  <div className="w-full flex items-center justify-center rounded-xl overflow-hidden bg-gray-50 h-35">
                    <img src="Bestsaller4.png" alt="" />
                  </div>
                  <p className="text-sm font-semibold text-gray-800 text-center leading-snug mt-1">
                    Artvigil-150
                  </p>
                  <a
                    href="#"
                    className="w-full text-center text-sm font-bold text-gray-200 no-underline rounded-lg py-2 px-4 transition-opacity duration-150 hover:opacity-90 active:scale-95 bg-[rgb(49,56,81)]"
                  >
                    Enquire Now
                  </a>
                </div>
              </div>
            </div>
            {/* ================================================================================= */}

            {/* side div section */}
            <div className="w-full md:w-72 lg:w-80 shrink-0">
              <div className="rounded-2xl p-6 flex flex-col gap-5 bg-[rgb(254,251,232)] border border-[rgb(232,216,122)]">
                <h2 className="text-xl font-extrabold text-gray-900 leading-snug font-[Georgia,serif]">
                  How to Order Medicines online?
                </h2>
                <div className="flex flex-col gap-4">
                  {/* first div 1 */}
                  <div className="flex items-start gap-3">
                    {/* div for circle and number */}
                    <div className="flex flex-col items-center shrink-0">
                      <div className="w-8 h-8 border-2 justify-center shrink-0 border-[rgb(23_184_197)] font-bold text-sm text-[rgb(23_184_197)] rounded-full flex items-center">
                        1
                      </div>
                      {/* div for dashes */}
                      <div className="w-px mt-1 h-7 border-l-2 border-dashed border-l-[rgb(23,184,197)]"></div>
                    </div>
                    {/* div for text */}
                    <div className="pt-0.5">
                      <p className="text-sm font-bold text-gray-900">
                        Search your meds
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Compare prices & brands.
                      </p>
                    </div>
                  </div>

                  {/* second div 2 */}
                  <div className="flex items-start gap-3">
                    {/* div for circle and number */}
                    <div className="flex flex-col items-center shrink-0">
                      <div className="w-8 h-8 border-2 justify-center shrink-0 border-[rgb(23_184_197)] font-bold text-sm text-[rgb(23_184_197)] rounded-full flex items-center">
                        2
                      </div>
                      {/* div for dashes */}
                      <div className="w-px mt-1 h-7 border-l-2 border-dashed border-l-[rgb(23,184,197)]"></div>
                    </div>
                    {/* div for text */}
                    <div className="pt-0.5">
                      <p className="text-sm font-bold text-gray-900">
                        Place your order
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        We'll get your prescriptions.
                      </p>
                    </div>
                  </div>

                  {/* third div 3 */}
                  <div className="flex items-start gap-3">
                    {/* div for circle and number */}
                    <div className="flex flex-col items-center shrink-0">
                      <div className="w-8 h-8 border-2 justify-center shrink-0 border-[rgb(23_184_197)] font-bold text-sm text-[rgb(23_184_197)] rounded-full flex items-center">
                        3
                      </div>
                      {/* div for dashes */}
                      <div className="w-px mt-1 h-7 border-l-2 border-dashed border-l-[rgb(23,184,197)]"></div>
                    </div>
                    {/* div for text */}
                    <div className="pt-0.5">
                      <p className="text-sm font-bold text-gray-900">
                        Satisfaction Guaranteed
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Meds delivered on your terms.
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-sm font-semibold text-[rgb(23,184,197)]">
                  Please provide a valid prescription at checkout for a seamless
                  experience
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* ================================================================================== */}
        {/* Shop by Health corner  */}
        {/* second section */}
        <section className="w-full py-8 px-4 md:px-8">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 text-center mb-6 font-[Georgia,serif]">
            Shop By Health Concerns
          </h2>

          {/* div for 5 sections */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-7xl mx-auto">
            {/* first Image  */}
            <Link to="/SkinCreame"
              href="#"
              className="block relative rounded-2xl overflow-hidden no-underline group bg-[rgb(200,230,192)] h-50 w-full border border-gray-400"
            >
              <img
                src="Shop1.jpeg"
                alt="Skin Care"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 right-0 p-3 flex flex-col items-start gap-2">
                <p className="text-white font-extrabold text-sm leading-tight">
                  Skin Care
                </p>
                <span className="text-white text-xs font-bold px-3 py-1.5 rounded-full transition-opacity duration-200 group-hover:opacity-90 bg-[#111111] tracking-wider">
                  SHOP NOW
                </span>
              </div>
            </Link>
            {/* Second Image  */}
            <Link
              to="/Avanafil"
              className="block relative rounded-2xl overflow-hidden no-underline group bg-[rgb(200,230,192)] h-50 w-full border border-gray-400"
            >
              <img
                src="Shop2.jpg"
                alt="Problem"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 right-0 p-3 flex flex-col items-start gap-2">
                <p className="text-white font-extrabold text-sm leading-tight">
                  ERECTILE DYSFUNCTION
                </p>
                <span className="text-white text-xs font-bold px-3 py-1.5 rounded-full transition-opacity duration-200 group-hover:opacity-90 bg-[#111111] tracking-wider">
                  SHOP NOW
                </span>
              </div>
            </Link>
            {/* Third Image  */}
            <Link
              to="/Dapoxetine"
              className="block relative rounded-2xl overflow-hidden no-underline group bg-[rgb(200,230,192)] h-50 w-full border border-gray-400"
            >
              <img
                src="Shop3.jpg"
                alt="Problem-2"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 right-0 p-3 flex flex-col items-start gap-2">
                <p className="text-white font-extrabold text-sm leading-tight">
                  PREMATURE EJACUALATION
                </p>
                <span className="text-white text-xs font-bold px-3 py-1.5 rounded-full transition-opacity duration-200 group-hover:opacity-90 bg-[#111111] tracking-wider">
                  SHOP NOW
                </span>
              </div>
            </Link>
            {/* Fourth Image */}
            <Link to ="/EyeEarDrops"
              href="#"
              className="block relative rounded-2xl overflow-hidden no-underline group bg-[rgb(200,230,192)] h-50 w-full border border-gray-400"
            >
              <img
                src="shop4.jpg"
                alt="Eye Care"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 right-0 p-3 flex flex-col items-start gap-2">
                <p className="text-white font-extrabold text-sm leading-tight">
                  EYE CARE
                </p>
                <span className="text-white text-xs font-bold px-3 py-1.5 rounded-full transition-opacity duration-200 group-hover:opacity-90 bg-[#111111] tracking-wider">
                  SHOP NOW
                </span>
              </div>
            </Link>
            {/* fifth Image */}
            <Link to ="/HairLossTreatment"
              href="#"
              className="block relative rounded-2xl overflow-hidden no-underline group bg-[rgb(200,230,192)] h-50 w-full border border-gray-400"
            >
              <img
                src="Shop5.jpg"
                alt="Hair issue"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 right-0 p-3 flex flex-col items-start gap-2">
                <p className="text-white font-extrabold text-sm leading-tight">
                  HAIR PROBLEM
                </p>
                <span className="text-white text-xs font-bold px-3 py-1.5 rounded-full transition-opacity duration-200 group-hover:opacity-90 bg-[#111111] tracking-wider">
                  SHOP NOW
                </span>
              </div>
            </Link>
          </div>
        </section>
        {/* ------------------------------------------------------------------------ */}
        {/* Skin Care */}
        <section className="w-full px-4 md:px-8 py-8 ">
          <div className="max-w-7xl mx-auto">
            {/* div for link and heading */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 font-[Georgia,serif]">
                Skin Care
              </h2>
              <Link to="/SkinCreame"
                href="#"
                className="text-sm font-semibold no-underline hover:underline text-[rgb(23,184,197)]"
              >
                See All
              </Link>
            </div>

            {/* div for images */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              <div className="flex flex-col items-center rounded-2xl border-2 border-[#313851] bg-white p-4 gap-3 hover:shadow-lg transition-shadow duration-200 h-full w-full justify-center overflow-hidden opacity-100 relative z-10">
                {/* 1st image */}
                <div class="w-full flex items-center justify-center rounded-xl overflow-hidden bg-gray-50 h-40 ">
                  <img
                    src="Skin1.jpg"
                    alt="GLYCO 6.jpg"
                    className="object-contain w-full h-full transition-transform duration-500 hover:scale-110 hover:-translate-y-1 cursor-pointer  "
                  />
                </div>
                <p className="text-sm font-semibold text-gray-800 text-center leading-snug mt-1 flex-1">
                  GLYCO 6%
                </p>
                <a
                  href=""
                  className="w-full text-center text-sm font-bold text-gray-200 no-underline rounded-lg py-2 px-4 transition-opacity duration-150 hover:opacity-90 active:scale-95 block bg-[rgb(49,56,81)]"
                >
                  Enquire Now
                </a>
              </div>
              {/* Second img  */}
              <div className="flex flex-col items-center rounded-2xl border-2 border-[#313851] bg-white p-4 gap-3 hover:shadow-lg transition-shadow duration-200 h-full w-full justify-center overflow-hidden opacity-100 relative z-10">
                <div class="w-full flex items-center justify-center rounded-xl overflow-hidden bg-gray-50 h-40">
                  <img
                    src="Skin2.jpg"
                    alt="Tretiheal 0.05 cream"
                    className="object-contain w-full h-full transition-transform duration-500 hover:scale-110 hover:-translate-y-1 cursor-pointer "
                  />
                </div>
                <p className="text-sm font-semibold text-gray-800 text-center leading-snug mt-1 flex-1">
                  Tretiheal 0.05% cream
                </p>
                <a
                  href=""
                  className="w-full text-center text-sm font-bold text-gray-200 no-underline rounded-lg py-2 px-4 transition-opacity duration-150 hover:opacity-90 active:scale-95 block bg-[rgb(49,56,81)]"
                >
                  Enquire Now
                </a>
              </div>
              {/* 3rd Img */}
              <div className="flex flex-col items-center rounded-2xl border-2 border-[#313851] bg-white p-4 gap-3 hover:shadow-lg transition-shadow duration-200 h-full w-full justify-center overflow-hidden opacity-100 relative z-10">
                <div class="w-full flex items-center justify-center rounded-xl overflow-hidden bg-gray-50 h-40">
                  <img
                    src="Skin3.jpg"
                    alt="Tretiheal 0.1 cream"
                    className="object-contain w-full h-full transition-transform duration-500 hover:scale-110 hover:-translate-y-1 cursor-pointer "
                  />
                </div>
                <p className="text-sm font-semibold text-gray-800 text-center leading-snug mt-1 flex-1">
                  Tretiheal 0.1% cream
                </p>
                <a
                  href=""
                  className="w-full text-center text-sm font-bold text-gray-200 no-underline rounded-lg py-2 px-4 transition-opacity duration-150 hover:opacity-90 active:scale-95 block bg-[rgb(49,56,81)]"
                >
                  Enquire Now
                </a>
              </div>
              {/* 4th Img */}
              <div className="flex flex-col items-center rounded-2xl border-2 border-[#313851] bg-white p-4 gap-3 hover:shadow-lg transition-shadow duration-200 h-full w-full justify-center overflow-hidden opacity-100 relative z-10">
                <div class="w-full flex items-center justify-center rounded-xl overflow-hidden bg-gray-50 h-40">
                  <img
                    src="Skin4.jpg"
                    alt="Skinlite"
                    className="object-contain w-full h-full transition-transform duration-500 hover:scale-110 hover:-translate-y-1 cursor-pointer "
                  />
                </div>
                <p className="text-sm font-semibold text-gray-800 text-center leading-snug mt-1 flex-1">
                  Skinlite
                </p>
                <a
                  href=""
                  className="w-full text-center text-sm font-bold text-gray-200 no-underline rounded-lg py-2 px-4 transition-opacity duration-150 hover:opacity-90 active:scale-95 block bg-[rgb(49,56,81)]"
                >
                  Enquire Now
                </a>
              </div>
              {/* 5th Img */}
              <div className="flex flex-col items-center rounded-2xl border-2 border-[#313851] bg-white p-4 gap-3 hover:shadow-lg transition-shadow duration-200 h-full w-full justify-center overflow-hidden opacity-100 relative z-10">
                <div class="w-full flex items-center justify-center rounded-xl overflow-hidden bg-gray-50 h-40">
                  <img
                    src="Skin5.jpg"
                    alt="Tretiheal 0.025 cream"
                    className="object-contain w-full h-full transition-transform duration-500 hover:scale-110 hover:-translate-y-1cursor-pointer "
                  />
                </div>
                <p className="text-sm font-semibold text-gray-800 text-center leading-snug mt-1 flex-1">
                  Tretiheal 0.025% cream
                </p>
                <a
                  href=""
                  className="w-full text-center text-sm font-bold text-gray-200 no-underline rounded-lg py-2 px-4 transition-opacity duration-150 hover:opacity-90 active:scale-95 block bg-[rgb(49,56,81)]"
                >
                  Enquire Now
                </a>
              </div>
            </div>
          </div>
        </section>
        {/*-----------------------------------------------------------------------------------  */}
        {/* Ed */}
        {/* Head Div  */}
        <div className="px-4 md:px-8 py-8 max-w-7xl mx-auto">
          {/* h2 Ed */}
          <h2 className="font-serif text-[44px] font-bold text-[#101828]">
            What is ED?
          </h2>
          {/* first paragraph  */}
          <p className="text-sm md:text-base text-gray-800 leading-relaxed mb-4">
            Erectile dysfunction is the persistent inability to achieve or
            maintain an erection sufficient to permit satisfactory sexual
            performance. An erection requires a smooth muscle relaxation cascade
            triggered by nitric oxide, raising cyclic GMP, which lets
            <a href="#" className="text-blue-600 hover:underline">
              blood flood the corpora cavernosa
            </a>
            . Vascular blockage, nerve damage,
            <a href="#" className="text-blue-600 hover:underline">
              hormonal imbalance
            </a>
            . or psychological stress may interrupt this pathway leading to
            Erectile Dysfunction.
          </p>
          {/* Second paragraph  */}
          <p className="text-sm md:text-base text-gray-800 leading-relaxed mb-6">
            It's not just a normal part of aging, though prevalence does rise
            with age.
            <span className="font-bold">
              Affects approx. 30% of men aged 40-70, and up to 70% › 70.
            </span>
          </p>
          {/* Third Paragraph */}
          <p className="text-sm md:text-base font-bold text-gray-900 mb-4">
            What leads to Erectile issue in men?
          </p>
          {/* fourth paragraph  */}
          <p className="text-sm md:text-base font-semibold text-gray-900 mb-2">
            Causes
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-sm md:text-base text-gray-800 mb-6">
            {/* first li */}
            <li>Vascular: Atherosclerosis, Hypertension, Diabetes, Smoking</li>
            {/* Second li */}
            <li>
              Neurogenic: Spinal Injury, Multiple Sclerosis,
              <a href="#" className="text-blue-600 hover:underline">
                {" "}
                Pelvic surgery
              </a>
              , Peripheral neuropathy
            </li>
            {/* Thidr Li */}
            <li>
              Hormonal:
              <a
                href="
                "
                className="text-blue-600 hover:underline"
              >
                Low testosterone
              </a>
              , Hyperprolactinemia, Thyroid disease
            </li>
            {/* 4th Li */}
            <li>
              Medication induced: Beta-blockers, thiazides, antidepressants,
              anti-psychotics, 5-alpha reductase inhibitor
            </li>
            {/* 5th Li */}
            <li>
              Psychogenic:
              <a href="#">Anxiety</a>, Depression,
              <a href="3" className="text-blue-600 hover:underline">
                {" "}
                Performance stress
              </a>
              ,
              <a href="#" className="text-blue-600 hover:underline">
                {" "}
                Relationship issues
              </a>
              .
            </li>
            {/* 6th li */}
            <li>Mixed: Combination of organic and Psychogenic factors.</li>
          </ul>
          {/* 2nd statement p */}
          <p className="text-sm md:text-base font-semibold text-gray-900 mb-2">
            Treatment
          </p>
          {/* UL */}
          <ul className="list-disc list-inside space-y-1.5 text-sm md:text-base text-gray-800">
            <li>
              PDE5 Inhibitor Medications:
              <a href="#" className="text-blue-600 hover:underline">
                {" "}
                Sildenafil
              </a>
              ,
              <a href="#" className="text-blue-600 hover:underline">
                {" "}
                Tadalafil
              </a>
              ,
              <a href="#" className="text-blue-600 hover:underline">
                {" "}
                Vardenafil
              </a>
              , and
              <a href="#" className="text-blue-600 hover:underline">
                {" "}
                Avanafil
              </a>
              .
            </li>
            {/* 2nd Li */}
            <li>
              <span className="font-bold">Topical anesthetics:</span>
              Lidocaine -prilocaine cream or spray to reduce glance sensitivity.
            </li>
            {/* 3rd Li */}
            <li>
              <span className="font-bold">
                SSRIs, Selective serotonin reuptake inhibitors:
              </span>{" "}
              Paroxetine, Sertraline e.g., Dapoxetine
            </li>
            {/* 4th li */}
            <li>
              <span className="font-bold">Intra-urethral suppositories:</span>{" "}
              Alprostadil
            </li>
            {/* 5th Li */}
            <li>
              <span className="font-bold">Surgical implants:</span> Penile
              Dorsal-nerve neurolysis
            </li>
            {/* 6th li */}
            <li>
              <span className="font-bold">Psychosexual therapy:</span> Cognitive
              behavioural therapy,
              <a href="#" className="text-blue-600 hover:underline">
                Sex therapy
              </a>
            </li>
          </ul>
        </div>
        {/*--------------------------------------------------------------------------------------  */}
        {/* Mens Health */}
        <section className="w-full px-4 md:px-8 py-8 ">
          <div className="max-w-7xl mx-auto ">
            {/* div for link and heading */}
            <div className="flex items-center justify-between mb-6 ">
              <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 font-[Georgia,serif]">
                Mens Health
              </h2>

              <Link
                to="/Sildenafil"
                href="#"
                className="text-sm font-semibold no-underline hover:underline text-[rgb(23,184,197)]"
              >
                See All
              </Link>
            </div>

            {/* div for images */}
            {/* 1st Img */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              <div className="flex flex-col items-center rounded-2xl border-2 border-[#313851] bg-white p-4 gap-3 hover:shadow-lg transition-shadow duration-200 h-full w-full justify-center overflow-hidden opacity-100 relative z-10">
                <div class="w-full flex items-center justify-center rounded-xl overflow-hidden bg-gray-50 h-40 ">
                  <img
                    src="Mens1.jpg"
                    alt="img"
                    className="object-contain w-full h-full transition-transform duration-300 cursor-pointerduration-500 hover:scale-110 hover:-translate-y-1 "
                  />
                </div>
                <p className="text-sm font-semibold text-gray-800 text-center leading-snug mt-1 flex-1">
                  Cenforce-50
                </p>
                <a
                  href=""
                  className="w-full text-center text-sm font-bold text-gray-200 no-underline rounded-lg py-2 px-4 transition-opacity duration-150 hover:opacity-90 active:scale-95 block bg-[rgb(49,56,81)]"
                >
                  Enquire Now
                </a>
              </div>
              {/* 2nd Img  */}
              <div className="flex flex-col items-center rounded-2xl border-2 border-[#313851] bg-white p-4 gap-3 hover:shadow-lg transition-shadow duration-200 h-full w-full justify-center overflow-hidden opacity-100 relative z-10">
                <div class="w-full flex items-center justify-center rounded-xl overflow-hidden bg-gray-50 h-40">
                  <img
                    src="Mens2.jpg"
                    alt="Tretiheal 0.05 cream"
                    className=" object-contain w-full h-full transition-transform cursor-pointer duration-500 hover:scale-110 hover:-translate-y-1"
                  />
                </div>
                <p className="text-sm font-semibold text-gray-800 text-center leading-snug mt-1 flex-1">
                  Cenforce-D
                </p>
                <a
                  href=""
                  className="w-full text-center text-sm font-bold text-gray-200 no-underline rounded-lg py-2 px-4 transition-opacity duration-150 hover:opacity-90 active:scale-95 block bg-[rgb(49,56,81)]"
                >
                  Enquire Now
                </a>
              </div>
              {/* 3rd Img */}
              <div className="flex flex-col items-center rounded-2xl border-2 border-[#313851] bg-white p-4 gap-3 hover:shadow-lg transition-shadow duration-200 h-full w-full justify-center overflow-hidden opacity-100 relative z-10">
                <div class="w-full flex items-center justify-center rounded-xl overflow-hidden bg-gray-50 h-40">
                  <img
                    src="Mens3.jpg"
                    alt="Tretiheal 0.1 cream"
                    className="object-contain w-full h-full transition-transform duration-500 hover:scale-110 hover:-translate-y-1 cursor-pointer  "
                  />
                </div>
                <p className="text-sm font-semibold text-gray-800 text-center leading-snug mt-1 flex-1">
                  Fildena Double-200
                </p>
                <a
                  href=""
                  className="w-full text-center text-sm font-bold text-gray-200 no-underline rounded-lg py-2 px-4 transition-opacity duration-150 hover:opacity-90 active:scale-95 block bg-[rgb(49,56,81)]"
                >
                  Enquire Now
                </a>
              </div>
              {/* 4th Img */}
              <div className="flex flex-col items-center rounded-2xl border-2 border-[#313851] bg-white p-4 gap-3 hover:shadow-lg transition-shadow duration-200 h-full w-full justify-center overflow-hidden opacity-100 relative z-10">
                <div class="w-full flex items-center justify-center rounded-xl overflow-hidden bg-gray-50 h-40">
                  <img
                    src="Mens4.jpg"
                    alt="Skinlite"
                    className="object-contain w-full h-full transition-transform duration-500 hover:scale-110 hover:-translate-y-1 cursor-pointer "
                  />
                </div>
                <p className="text-sm font-semibold text-gray-800 text-center leading-snug mt-1 flex-1">
                  Fildena-150
                </p>
                <a
                  href=""
                  className="w-full text-center text-sm font-bold text-gray-200 no-underline rounded-lg py-2 px-4 transition-opacity duration-150 hover:opacity-90 active:scale-95 block bg-[rgb(49,56,81)]"
                >
                  Enquire Now
                </a>
              </div>
              {/* 5th Img */}
              <div className="flex flex-col items-center rounded-2xl border-2 border-[#313851] bg-white p-4 gap-3 hover:shadow-lg transition-shadow duration-200 h-full w-full justify-center overflow-hidden opacity-100 relative z-10">
                <div class="w-full flex items-center justify-center rounded-xl overflow-hidden bg-gray-50 h-40">
                  <img
                    src="Mens5.jpg"
                    alt="Tretiheal 0.025 cream"
                    className="object-contain w-full h-full transition-transform duration-500 hover:scale-110 hover:-translate-y-1 cursor-pointer "
                  />
                </div>
                <p className="text-sm font-semibold text-gray-800 text-center leading-snug mt-1 flex-1">
                  Cenforce Soft-100
                </p>
                <a
                  href=""
                  className="w-full text-center text-sm font-bold text-gray-200 no-underline rounded-lg py-2 px-4 transition-opacity duration-150 hover:opacity-90 active:scale-95 block bg-[rgb(49,56,81)]"
                >
                  Enquire Now
                </a>
              </div>
            </div>
          </div>
        </section>
        {/*------------------------------------------------------------------  */}
        {/* Pe */}
        <section className="px-4 md:px-8 py-8 max-w-7xl mx-auto font-sans text-gray-800">
          {/* Primary Heading */}
          <h1 className="text-3xl sm:text-4xl font-bold mb-5 text-gray-900">
            What is PE?
          </h1>

          {/* first para */}
          <p className="text-sm sm:text-base leading-relaxed mb-6 text-gray-700">
            Premature ejaculation (PE) is one of the most prevalent sexual
            disorders that afflict countless men across the globe. Premature
            ejaculation is a condition in which a man ejaculates earlier during
            sexual intercourse than he or his partner desires. Premature
            ejaculation can be divided into two forms: lifelong (primary) and
            acquired (secondary). Lifelong PE is when the man has constantly had
            PE, whereas acquired PE occurs after some period of normal sexual
            functioning.
          </p>

          {/* Second heading */}
          <h2 className="text-base sm:text-lg font-semibold mb-4 text-gray-900">
            What leads to Premature ejaculation in Mens
          </h2>

          {/* Third heading */}
          <h3 className="text-sm sm:text-base font-semibold mb-2 text-gray-900">
            Causes
          </h3>

          {/* Unordered lists of items */}
          <ul className="list-disc list-outside pl-5 space-y-2 mb-6">
            <li className="text-sm sm:text-base text-gray-700 leading-relaxed">
              <span className="font-medium text-gray-900">Biological : </span>
              Hypersensitivity, Serotonin Imbalance, Thyroid problems, and
              inflammation (Prostatitis).
            </li>
            <li className="text-sm sm:text-base text-gray-700 leading-relaxed">
              <span className="font-medium text-gray-900">
                Psychological :{" "}
              </span>
              Anxiety, Stress, Depression, Performance Pressure.
            </li>
            <li className="text-sm sm:text-base text-gray-700 leading-relaxed">
              <span className="font-medium text-gray-900">Behavioural : </span>
              Infrequent Sex, Learned Pattern, Lack of awareness.
            </li>
            <li className="text-sm sm:text-base text-gray-700 leading-relaxed">
              <span className="font-medium text-gray-900">Medical : </span>
              Erectile Dysfunction, Certain medications, SSRIs.
            </li>
          </ul>

          {/* Paragraph */}
          <p className="text-sm sm:text-base font-bold mb-3 text-gray-900">
            Affects approximately 20–30% of men at any time in their lives.
          </p>
          <p className="text-sm sm:text-base font-bold mb-3 text-gray-900">
            SSRIs (Selective serotonin reuptake inhibitors) have effects on
            ejaculation because they increase serotonin levels within the brain.
            Daily or on-demand SSRIs — that is paroxetine, sertraline,
            {/* link */}
            <a
              href="#"
              className="text-blue-600 underline hover:text-blue-800 transition-colors"
            >
              — are frequently used to delay ejaculation and for treating
              premature ejaculation.
            </a>
          </p>

          {/* Third Heading */}
          <h3 className="text-sm sm:text-base font-semibold mb-3 text-gray-900">
            Treatment
          </h3>

          {/* unordered list */}
          <ul className="list-disc list-outside pl-5 space-y-2">
            <li className="text-sm sm:text-base text-gray-700 leading-relaxed">
              <span className="font-medium text-gray-900">Medications : </span>
              <span>
                <span>
                  <a
                    href="#"
                    className="text-blue-600 underline hover:text-blue-800 transition-colors"
                  >
                    Priligy 30 mg
                  </a>
                  ,
                </span>
                <span>
                  <a
                    href="#"
                    className="text-blue-600 underline hover:text-blue-800 transition-colors"
                  >
                    Dapoforce 30 mg
                  </a>
                  ,
                </span>
                <span>
                  <a
                    href="#"
                    className="text-blue-600 underline hover:text-blue-800 transition-colors"
                  >
                    Vidalista 80 mg
                  </a>
                  ,
                </span>
                <span>
                  <a
                    href="#"
                    className="text-blue-600 underline hover:text-blue-800 transition-colors"
                  >
                    Poxet 60 mg
                  </a>
                  ,
                </span>
                <span>
                  <a
                    href="#"
                    className="text-blue-600 underline hover:text-blue-800 transition-colors"
                  >
                    Super Krrista
                  </a>
                </span>
              </span>
            </li>
            <li className="text-sm sm:text-base text-gray-700 leading-relaxed">
              <span className="font-medium text-gray-900">Daily SSRIs :</span>
              Selective serotonin reuptake inhibitors that increase serotonin
              and leads to delay ejaculation.
            </li>
            <li className="text-sm sm:text-base text-gray-700 leading-relaxed">
              <span className="font-medium text-gray-900">
                PDE-5 Inhibitor :
              </span>
              Useful when Premature ejaculation co-exists along with erectile
              dysfunction.
            </li>
            <li className="text-sm sm:text-base text-gray-700 leading-relaxed">
              <span className="font-medium text-gray-900">
                Psychosexual therapy :
              </span>
              Cognitive-behavioural therapy, couples' therapy, or sex therapy
              focused on anxiety and relationship dynamics.
            </li>
          </ul>
        </section>
        {/* ---------------------------------------------------------*/}
        {/* Hair Loss */}
        {/* div section for hairloss */}
        <div className="bg-[radial-gradient(rgb(49,56,81)_0%,rgb(194,203,211)_60%,rgb(246,243,237)_100%)]">
          <section className="w-full px-4 md:px-8 py-8 ">
            <div className="max-w-7xl mx-auto">
              {/* div for heading */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 font-[Georgia,serif]">
                  Hair Loss
                </h2>
                <Link
                to="/HairLossTreatment"

                className="text-sm font-semibold no-underline hover:underline text-[rgb(23,184,197)]"
              >
                See All
              </Link>
              </div>

              {/* div for sections */}

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                <div className="flex flex-col items-center rounded-2xl border-2 border-[#313851] bg-white p-4 gap-3 hover:shadow-lg transition-shadow duration-200 h-full w-full justify-center overflow-hidden opacity-100 relative z-10">
                  
                  {/* 1st imag */}
                  <div class="w-full flex items-center justify-center rounded-xl overflow-hidden bg-gray-50 h-40 ">
                    <img
                      src="Minoxiboon 2.5mg.jpg"
                      alt="GLYCO 6.jpg"
                      className="object-contain w-full h-full transition-transform duration-500 hover:scale-110 hover:-translate-y-1 cursor-pointer "
                    />
                  </div>
                  <p className="text-sm font-semibold text-gray-800 text-center leading-snug mt-1 flex-1">
                    Minoxiboon 2.5mg
                  </p>
                  <a
                    href=""
                    className="w-full text-center text-sm font-bold text-gray-200 no-underline rounded-lg py-2 px-4 transition-opacity duration-150 hover:opacity-90 active:scale-95 block bg-[rgb(49,56,81)]"
                  >
                    Enquire Now
                  </a>
                </div>
                {/* 2nd Img  */}
                <div className="flex flex-col items-center rounded-2xl border-2 border-[#313851] bg-white p-4 gap-3 hover:shadow-lg transition-shadow duration-200 h-full w-full justify-center overflow-hidden opacity-100 relative z-10">
                  <div class="w-full flex items-center justify-center rounded-xl overflow-hidden bg-gray-50 h-40">
                    <img
                      src="Minoxiboon 5mg.jpg"
                      alt="Tretiheal 0.05 cream"
                      className="object-contain w-full h-full transition-transform duration-500 hover:scale-110 hover:-translate-y-1 cursor-pointer "
                    />
                  </div>
                  <p className="text-sm font-semibold text-gray-800 text-center leading-snug mt-1 flex-1">
                    Minoxiboon 5mg
                  </p>
                  <a
                    href=""
                    className="w-full text-center text-sm font-bold text-gray-200 no-underline rounded-lg py-2 px-4 transition-opacity duration-150 hover:opacity-90 active:scale-95 block bg-[rgb(49,56,81)]"
                  >
                    Enquire Now
                  </a>
                </div>
                {/* 3rd img  */}
                <div className="flex flex-col items-center rounded-2xl border-2 border-[#313851] bg-white p-4 gap-3 hover:shadow-lg transition-shadow duration-200 h-full w-full justify-center overflow-hidden opacity-100 relative z-10">
                  <div class="w-full flex items-center justify-center rounded-xl overflow-hidden bg-gray-50 h-40">
                    <img
                      src="Finalo.jpg"
                      alt="Tretiheal 0.1 cream"
                      className="object-contain w-full h-full transition-transform duration-500 hover:scale-110 hover:-translate-y-1 cursor-pointer "
                    />
                  </div>
                  <p className="text-sm font-semibold text-gray-800 text-center leading-snug mt-1 flex-1">
                    Finalo
                  </p>
                  <a
                    href=""
                    className="w-full text-center text-sm font-bold text-gray-200 no-underline rounded-lg py-2 px-4 transition-opacity duration-150 hover:opacity-90 active:scale-95 block bg-[rgb(49,56,81)]"
                  >
                    Enquire Now
                  </a>
                </div>
                {/* 4th img */}
                <div className="flex flex-col items-center rounded-2xl border-2 border-[#313851] bg-white p-4 gap-3 hover:shadow-lg transition-shadow duration-200 h-full w-full justify-center overflow-hidden opacity-100 relative z-10">
                  <div class="w-full flex items-center justify-center rounded-xl overflow-hidden bg-gray-50 h-40">
                    <img
                      src="MorrF 10.png"
                      alt="Skinlite"
                      className="object-contain w-full h-full transition-transform duration-500 hover:scale-110 hover:-translate-y-1 cursor-pointer "
                    />
                  </div>
                  <p className="text-sm font-semibold text-gray-800 text-center leading-snug mt-1 flex-1">
                    MorrF 10%
                  </p>
                  <a
                    href=""
                    className="w-full text-center text-sm font-bold text-gray-200 no-underline rounded-lg py-2 px-4 transition-opacity duration-150 hover:opacity-90 active:scale-95 block bg-[rgb(49,56,81)]"
                  >
                    Enquire Now
                  </a>
                </div>
                {/* 5th img  */}
                <div className="flex flex-col items-center rounded-2xl border-2 border-[#313851] bg-white p-4 gap-3 hover:shadow-lg transition-shadow duration-200 h-full w-full justify-center overflow-hidden opacity-100 relative z-10">
                  <div class="w-full flex items-center justify-center rounded-xl overflow-hidden bg-gray-50 h-40">
                    <img
                      src="Finpecia 1mg.jpg"
                      alt="Tretiheal 0.025 cream"
                      className="object-contain w-full h-full transition-transform duration-500 hover:scale-110 hover:-translate-y-1 cursor-pointer "
                    />
                  </div>
                  <p className="text-sm font-semibold text-gray-800 text-center leading-snug mt-1 flex-1">
                    Finpecia 1mg
                  </p>
                  <a
                    href=""
                    className="w-full text-center text-sm font-bold text-gray-200 no-underline rounded-lg py-2 px-4 transition-opacity duration-150 hover:opacity-90 active:scale-95 block bg-[rgb(49,56,81)]"
                  >
                    Enquire Now
                  </a>
                </div>
              </div>
            </div>
          </section>
        </div>
        {/* --------------------------------------------------------------*/}
        {/* Latest Vlog  */}
        {/* Docotor Section  */}
        <section className="w-full px-4 sm:px-6 md:px-12 lg:px-24 py-8 max-w-7xl mx-auto">
          {/* Latest Blogs And See All Div  */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Latest Blogs
            </h2>
            <a
              href="#"
              className="text-teal-600 text-sm font-semibold hover:underline"
            >
              See All
            </a>
          </div>
          {/* Docotor Image head Div */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* 1st image card */}
            <div className="bg-white rounded-2xl border border-[#313851] overflow-hidden flex flex-col h-full z-10 ">
              {/* Image */}
              <div className="relative w-full h-52 overflow-hidden">
                <img
                  src="Doctor1.avif"
                  alt="Doctor Image"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              {/* Discription */}
              <div className="flex flex-col flex-1 p-4 gap-3">
                <h3 className="text-base font-bold text-gray-900">
                  What Doctors have to tell you about MedClickPharma's Medicines
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed flex-1">
                  MedclickPharma is truly delivering what it promises.
                </p>
                <Link
                  to="/BlogFirstPage"
                  className="mt-2 block text-center border border-[#313851] rounded-full py-2.5 px-4 text-sm font-medium text-gray-800 hover:bg-[#313851] hover:text-white transition-colors duration-200"
                >
                  Continue Reading
                </Link>
              </div>
            </div>
            {/* 2nd image card */}
            <div className="bg-white rounded-2xl border border-[#313851] overflow-hidden flex flex-col h-full z-10 ">
              {/* Image */}
              <div className="relative w-full h-52 overflow-hidden">
                <img
                  src="Doctor2.avif"
                  alt="Docotr Image"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              {/* Discription */}
              <div className="flex flex-col flex-1 p-4 gap-3">
                <h3 className="text-base font-bold text-gray-900">
                  MedClickPharma have a wide range of products for men's health.
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed flex-1">
                  Explore the products of MedClickPharma and find the best
                  solution for your health needs.
                </p>
                <Link
                  to="/BlogSecondPage"
                  className="mt-2 block text-center border border-[#313851] rounded-full py-2.5 px-4 text-sm font-medium text-gray-800 hover:bg-[#313851] hover:text-white transition-colors duration-200"
                >
                  Continue Reading
                </Link>
              </div>
            </div>
            {/* 3rd image card */}
            <div className="bg-white rounded-2xl border border-[#313851] overflow-hidden flex flex-col h-full z-10 ">
              {/* Image */}
              <div className="relative w-full h-52 overflow-hidden">
                <img
                  src="Doctor3.avif"
                  alt="Docotor Image"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              {/* Discription */}
              <div className="flex flex-col flex-1 p-4 gap-3">
                <h3 className="text-base font-bold text-gray-900">
                  Ever had a hairy, itchy, irritated eye? Cyclomune 0.05% Eye
                  Drops can help.
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed flex-1">
                  Hair loss can be treated well with medclickpharma's products.
                </p>
                <Link
                  to="/BlogThirdPage"
                  className="mt-2 block text-center border border-[#313851] rounded-full py-2.5 px-4 text-sm font-medium text-gray-800 hover:bg-[#313851] hover:text-white transition-colors duration-200"
                >
                  Continue Reading
                </Link>
              </div>
            </div>
            {/* 4th Image card */}
            <div className="bg-white rounded-2xl border border-[#313851] overflow-hidden flex flex-col h-full z-10 ">
              {/* Image */}
              <div className="relative w-full h-52 overflow-hidden">
                <img
                  src="Doctor4.avif"
                  alt="Docotor Image"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              {/* Discription */}
              <div className="flex flex-col flex-1 p-4 gap-3">
                <h3 className="text-base font-bold text-gray-900">
                  Tired of Dry, Irritated Eyes? Order Cyclomune 0.05% Eye Drops
                  Online Today
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed flex-1">
                  It often starts as something small, something you can dismiss
                  at first. You've been scrolling
                </p>
                <Link
                  to="/BlogFourthPage"
                  className="mt-2 block text-center border border-[#313851] rounded-full py-2.5 px-4 text-sm font-medium text-gray-800 hover:bg-[#313851] hover:text-white transition-colors duration-200"
                >
                  Continue Reading
                </Link>
              </div>
            </div>
          </div>
        </section>
        {/*-----------------------------------------------------------  */}
        {/* Customer Review */}
        <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-24 py-10">
          {/* Customer Review  */}
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-8">
            Customer Reviews
          </h2>
          {/* Head Div Start */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 z-10">
            {/* First Card */}
            <div className="bg-gray-100 z-10 rounded-2xl p-6 flex flex-col items-center text-center gap-3 h-full">
              {/* Image */}
              <img
                src="Review1.jpg"
                className="w-20 h-20 rounded-full object-cover border-2 border-white shadow"
                alt="John Deo"
              />
              {/* text */}
              <h3 className="text-base font-bold text-gray-900">John Deo</h3>
              <div className="flex items-center gap-0.5">
                {/* Paragraph */}
                <p className="text-sm text-gray-600 leading-relaxed">
                  After using Silditop, there is a significant improvement in
                  erectile function and sexual performance, which also helped me
                  boost up confidence.
                </p>
              </div>
            </div>
            {/* 2nd card */}
            <div className="bg-gray-100 z-10 rounded-2xl p-6 flex flex-col items-center text-center gap-3 h-full">
              {/* Image */}
              <img
                src="Review2.jpg"
                className="w-20 h-20 rounded-full object-cover border-2 border-white shadow"
                alt="John Deo"
              />
              {/* text */}
              <h3 className="text-base font-bold text-gray-900">Maria Mak</h3>
              <div className="flex items-center gap-0.5">
                {/* Paragraph */}
                <p className="text-sm text-gray-600 leading-relaxed">
                  Sildigra 25 mg was a great starting dose, worked smoothly
                  without any harsh effects. Felt more relaxed and confident, as
                  it worked pretty fast.
                </p>
              </div>
            </div>
            {/* 3rd Card */}
            <div className="bg-gray-100 z-10 rounded-2xl p-6 flex flex-col items-center text-center gap-3 h-full">
              {/* Image */}
              <img
                src="Review3.jpg"
                className="w-20 h-20 rounded-full object-cover border-2 border-white shadow"
                alt="John Deo"
              />
              {/* text */}
              <h3 className="text-base font-bold text-gray-900">
                Mark Milligan
              </h3>
              <div className="flex items-center gap-0.5">
                {/* Paragraph */}
                <p className="text-sm text-gray-600 leading-relaxed">
                  Tried Fildena 100 mg, honestly, it worked better than I
                  expected. Within 40 minutes, I felt more confident, as it
                  really helped bring back my spark.
                </p>
              </div>
            </div>
            {/* 4th card */}
            <div className="bg-gray-100 z-10 rounded-2xl p-6 flex flex-col items-center text-center gap-3 h-full">
              {/* Image */}
              <img
                src="Review4.jpg"
                className="w-20 h-20 rounded-full object-cover border-2 border-white shadow"
                alt="John Deo"
              />
              {/* text */}
              <h3 className="text-base font-bold text-gray-900">Lucas</h3>
              <div className="flex items-center gap-0.5">
                {/* Paragraph */}
                <p className="text-sm text-gray-600 leading-relaxed">
                  I'm Lucas, about to reach my 40s, suffering from ED. I've got
                  to know about Vidalista, amazed by the results, all of my ED
                  problems being solved.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
export default Homepage;