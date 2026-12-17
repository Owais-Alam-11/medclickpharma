import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState(null);
  const menuRef = useRef(null);

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  const toggleMobileSubmenu = (menu) => {
    setMobileSubmenu(mobileSubmenu === menu ? null : menu);
  };

  const closeAllMenus = () => {
    setOpenMenu(null);
    setMobileMenuOpen(false);
    setMobileSubmenu(null);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpenMenu(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
      {/* Fixed Watermark */}
      <div className="fixed inset-0 flex items-center justify-center pointer-events-none select-none z-0">
        <img
          src="/BG-LOGO.png"
          alt="Logo"
          className="w-56 h-56 sm:w-80 sm:h-80 md:w-125 md:h-125 object-cover rounded-full opacity-[0.3]"
        />
      </div>

      {/* Navbar */}
      <nav className="w-full font-sans relative z-50">
        {/* Top Header Section */}
        <div className="font-bold flex flex-wrap items-center justify-between gap-2 px-3 sm:px-4 md:px-8 py-1.5 text-white text-[11px] sm:text-xs bg-[rgb(49_56_81)]">
          <a
            href="mailto:medclickpharma@gmail.com"
            className="flex items-center gap-1.5 no-underline hover:underline truncate"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="white" className="shrink-0">
              <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"></path>
            </svg>
            <span className="truncate">medclickpharma@gmail.com</span>
          </a>
          <a
            href="tel:+917559300419"
            className="flex items-center gap-1.5 no-underline hover:underline shrink-0"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="white" className="shrink-0">
              <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"></path>
            </svg>
            +91 75593 00419
          </a>
        </div>

        {/* Search & Logo Section */}
        <div className="px-3 sm:px-4 md:px-8 py-2 sm:py-3 bg-white">
          <div className="flex items-center justify-between gap-3">
            {/* Logo */}
            <Link to="/" className="shrink-0">
              <img
                alt="Logo"
                className="w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36 object-contain"
                src="/BG-LOGO.png"
              />
            </Link>

            {/* Center Search Bar (Desktop & Tablet) */}
            <div className="hidden md:flex flex-1 max-w-xl mx-auto">
              <div className="flex w-full mx-auto">
                <input
                  placeholder="Search medicines..."
                  className="flex-1 min-w-0 px-4 py-3 text-sm outline-none rounded-l-md bg-white text-gray-700 placeholder-gray-400 border-2 border-[#b6c7d6] focus:border-[#313851] transition-colors"
                  type="text"
                />
                <button className="px-6 py-3 text-sm font-semibold text-white rounded-r-md cursor-pointer hover:opacity-90 transition-opacity bg-[rgb(49_56_81)] shrink-0">
                  Search
                </button>
              </div>
            </div>

            {/* Right Actions: WhatsApp + Mobile Menu Toggle */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <a
                href="https://wa.me/917559300419"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-white rounded-full py-1.5 px-2.5 sm:py-2 sm:px-3 md:px-4 hover:shadow-md transition-shadow shrink-0 border-2 border-[#313851]"
              >
                <svg width="24" height="24" viewBox="0 0 32 32" fill="none" className="sm:w-[26px] sm:h-[26px]">
                  <circle cx="16" cy="16" r="16" fill="#25D366" />
                  <path
                    d="M22.5 9.5C20.8 7.8 18.5 6.9 16 6.9C10.7 6.9 6.4 11.2 6.4 16.5C6.4 18.2 6.9 19.9 7.7 21.3L6.3 25.7L10.8 24.3C12.2 25.1 13.8 25.5 15.5 25.5H16C21.3 25.5 25.6 21.2 25.6 15.9C25.6 13.5 24.2 11.2 22.5 9.5ZM16 23.9C14.5 23.9 13 23.5 11.8 22.8L11.4 22.6L8.4 23.5L9.3 20.6L9.1 20.2C8.3 18.9 7.9 17.4 7.9 15.9C7.9 11.8 11.2 8.5 15.5 8.5C17.6 8.5 19.5 9.3 21 10.8C22.5 12.3 23.3 14.3 23.3 16.4C23.7 20.6 20.3 23.9 16 23.9ZM20.3 18.1C20.1 18 19 17.4 18.8 17.4C18.6 17.3 18.5 17.3 18.3 17.5C18.2 17.7 17.7 18.3 17.5 18.5C17.4 18.7 17.2 18.7 17.1 18.6C16 18.1 15.2 17.6 14.4 16.5C14.2 16.2 14.7 16.2 15.1 15.5C15.2 15.3 15.1 15.2 15 15.1C14.9 15 14.3 13.9 14.1 13.4C13.9 13 13.7 13 13.5 13H13.1C12.9 13 12.6 13.1 12.4 13.3C12.2 13.5 11.5 14.1 11.5 15.2C11.5 16.3 12.4 17.4 12.5 17.5C12.6 17.6 14.3 20.2 16.9 21.1C18.6 21.7 19.3 21.8 20.2 21.6C20.7 21.5 21.8 20.9 22 20.3C22.2 19.6 22.2 19.1 22.1 19C22 18.9 21.9 18.8 20.3 18.1Z"
                    fill="white"
                  />
                </svg>
                <span className="hidden md:inline text-sm font-semibold text-[#313851]">
                  WhatsApp Us
                </span>
              </a>

              {/* Hamburger Button (Mobile & Tablet) */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
                className="lg:hidden p-2 rounded-md border-2 border-[#313851] text-[#313851] hover:bg-gray-100 cursor-pointer"
              >
                {mobileMenuOpen ? (
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Search Bar */}
          <div className="mt-2 md:hidden">
            <div className="flex w-full">
              <input
                placeholder="Search medicines..."
                className="flex-1 min-w-0 px-3 py-2 text-sm outline-none rounded-l-md bg-white text-gray-700 placeholder-gray-400 border-2 border-[#b6c7d6] focus:border-[#313851] transition-colors"
                type="text"
              />
              <button className="px-4 py-2 text-sm font-semibold text-white rounded-r-md cursor-pointer hover:opacity-90 transition-opacity bg-[rgb(49_56_81)] shrink-0">
                Search
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Category Menu Bar */}
        <div className="hidden lg:block mx-auto bg-[rgb(49_56_81)] max-w-full text-white">
          <ul
            ref={menuRef}
            className="flex flex-wrap items-center justify-center gap-x-5 xl:gap-x-8 gap-y-2 py-3 px-4"
          >
            {/* Men's Health */}
            <li className="relative">
              <button
                onClick={() => toggleMenu("men")}
                className="flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap cursor-pointer hover:text-[#D4F0E0]"
              >
                Men's Health
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${
                    openMenu === "men" ? "rotate-180" : ""
                  }`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>

              {openMenu === "men" && (
                <div className="absolute left-0 top-full mt-3 w-52 bg-white divide-y divide-gray-100 text-gray-700 rounded-lg shadow-xl border border-gray-200 z-50 overflow-hidden">
                  <Link
                    to="/Avanafil"
                    className="hover:text-amber-600 block px-5 py-3 text-sm hover:bg-gray-100"
                    onClick={closeAllMenus}
                  >
                    Avanafil
                  </Link>
                  <Link
                    to="/Dapoxetine"
                    className="hover:text-amber-600 block px-5 py-3 text-sm hover:bg-gray-100"
                    onClick={closeAllMenus}
                  >
                    Dapoxetine
                  </Link>
                  <Link
                    to="/Sildenafil"
                    className="hover:text-amber-600 block px-5 py-3 text-sm hover:bg-gray-100"
                    onClick={closeAllMenus}
                  >
                    Sildenafil
                  </Link>
                  <Link
                    to="/Tadalafil"
                    className="hover:text-amber-600 block px-5 py-3 text-sm hover:bg-gray-100"
                    onClick={closeAllMenus}
                  >
                    Tadalafil
                  </Link>
                  <Link
                    to="/Vardenafil"
                    className="hover:text-amber-600 block px-5 py-3 text-sm hover:bg-gray-100"
                    onClick={closeAllMenus}
                  >
                    Vardenafil
                  </Link>
                </div>
              )}
            </li>

            {/* Women's Health */}
            <li className="relative">
              <button
                onClick={() => toggleMenu("women")}
                className="flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap cursor-pointer hover:text-[#D4F0E0]"
              >
                Women's Health
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${
                    openMenu === "women" ? "rotate-180" : ""
                  }`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>

              {openMenu === "women" && (
                <div className="absolute left-0 top-full mt-3 w-52 bg-white text-gray-700 rounded-lg shadow-xl border border-gray-200 z-50 overflow-hidden">
                  <Link
                    to="/Contraceptives"
                    className="hover:text-amber-600 block px-5 py-3 text-sm hover:bg-gray-100"
                    onClick={closeAllMenus}
                  >
                    Contraceptives
                  </Link>
                </div>
              )}
            </li>

            <li>
              <Link
                to="/Pain Killer"
                className="text-sm font-semibold whitespace-nowrap hover:text-[#D4F0E0]"
              >
                Pain Killer
              </Link>
            </li>
            <li>
              <Link
                to="/Weightloss"
                className="text-sm font-semibold whitespace-nowrap hover:text-[#D4F0E0]"
              >
                Weight Loss
              </Link>
            </li>
            <li>
              <Link
                to="/Steroid"
                className="text-sm font-semibold whitespace-nowrap hover:text-[#D4F0E0]"
              >
                Steroid
              </Link>
            </li>
            <li>
              <Link
                to="/SleepingPills"
                className="text-sm font-semibold whitespace-nowrap hover:text-[#D4F0E0]"
              >
                Sleeping Pills
              </Link>
            </li>
            <li>
              <Link
                to="/Modafinil_Armodafinil"
                className="text-sm font-semibold whitespace-nowrap hover:text-[#D4F0E0]"
              >
                Modafinil & Armodafinil
              </Link>
            </li>
            <li>
              <Link
                to="/Antiviral_Antibiotic"
                className="text-sm font-semibold whitespace-nowrap hover:text-[#D4F0E0]"
              >
                Antiviral & Antibiotic
              </Link>
            </li>

            {/* Other Categories */}
            <li className="relative">
              <button
                onClick={() => toggleMenu("other")}
                className="flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap cursor-pointer hover:text-[#D4F0E0]"
              >
                Other Categories
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${
                    openMenu === "other" ? "rotate-180" : ""
                  }`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>

              {openMenu === "other" && (
                <div className="absolute right-0 top-full mt-3 w-52 bg-white text-gray-700 rounded-lg divide-y divide-gray-100 shadow-xl border border-gray-200 z-50 overflow-hidden">
                  <Link
                    to="/HairLossTreatment"
                    className="hover:text-amber-600 block px-5 py-2.5 text-sm hover:bg-gray-100"
                    onClick={closeAllMenus}
                  >
                    Hair Loss Treatment
                  </Link>
                  <Link
                    to="/SkinCreame"
                    className="hover:text-amber-600 block px-5 py-2.5 text-sm hover:bg-gray-100"
                    onClick={closeAllMenus}
                  >
                    Skin Cream
                  </Link>
                  <Link
                    to="/EyeEarDrops"
                    className="hover:text-amber-600 block px-5 py-2.5 text-sm hover:bg-gray-100"
                    onClick={closeAllMenus}
                  >
                    Eye-Ear-Drops
                  </Link>
                  <Link
                    to="/KamagraAllRange"
                    className="hover:text-amber-600 block px-5 py-2.5 text-sm hover:bg-gray-100"
                    onClick={closeAllMenus}
                  >
                    Kamagra All Range
                  </Link>
                  <Link
                    to="/BestSeller"
                    className="hover:text-amber-600 block px-5 py-2.5 text-sm hover:bg-gray-100"
                    onClick={closeAllMenus}
                  >
                    Best Seller
                  </Link>
                  <Link
                    to="/OtherProducts"
                    className="hover:text-amber-600 block px-5 py-2.5 text-sm hover:bg-gray-100"
                    onClick={closeAllMenus}
                  >
                    Others Products
                  </Link>
                  <Link
                    to="/DropShipping"
                    className="hover:text-amber-600 block px-5 py-2.5 text-sm hover:bg-gray-100"
                    onClick={closeAllMenus}
                  >
                    Drop Shipping
                  </Link>
                </div>
              )}
            </li>
          </ul>
        </div>

        {/* Mobile & Tablet Drawer Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[rgb(49_56_81)] text-white border-t border-white/15 px-4 py-3 space-y-1">
            {/* Men's Health */}
            <div>
              <button
                onClick={() => toggleMobileSubmenu("men")}
                className="w-full flex items-center justify-between py-2.5 text-sm font-semibold cursor-pointer"
              >
                <span>Men's Health</span>
                <svg
                  className={`w-4 h-4 transition-transform ${
                    mobileSubmenu === "men" ? "rotate-180" : ""
                  }`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              {mobileSubmenu === "men" && (
                <div className="pl-4 pb-2 space-y-1 border-l border-white/20 ml-1">
                  <Link to="/Avanafil" onClick={closeAllMenus} className="block py-1.5 text-sm text-gray-200 hover:text-white">
                    Avanafil
                  </Link>
                  <Link to="/Dapoxetine" onClick={closeAllMenus} className="block py-1.5 text-sm text-gray-200 hover:text-white">
                    Dapoxetine
                  </Link>
                  <Link to="/Sildenafil" onClick={closeAllMenus} className="block py-1.5 text-sm text-gray-200 hover:text-white">
                    Sildenafil
                  </Link>
                  <Link to="/Tadalafil" onClick={closeAllMenus} className="block py-1.5 text-sm text-gray-200 hover:text-white">
                    Tadalafil
                  </Link>
                  <Link to="/Vardenafil" onClick={closeAllMenus} className="block py-1.5 text-sm text-gray-200 hover:text-white">
                    Vardenafil
                  </Link>
                </div>
              )}
            </div>

            {/* Women's Health */}
            <div>
              <button
                onClick={() => toggleMobileSubmenu("women")}
                className="w-full flex items-center justify-between py-2.5 text-sm font-semibold cursor-pointer"
              >
                <span>Women's Health</span>
                <svg
                  className={`w-4 h-4 transition-transform ${
                    mobileSubmenu === "women" ? "rotate-180" : ""
                  }`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              {mobileSubmenu === "women" && (
                <div className="pl-4 pb-2 space-y-1 border-l border-white/20 ml-1">
                  <Link to="/Contraceptives" onClick={closeAllMenus} className="block py-1.5 text-sm text-gray-200 hover:text-white">
                    Contraceptives
                  </Link>
                </div>
              )}
            </div>

            <Link to="/Pain Killer" onClick={closeAllMenus} className="block py-2.5 text-sm font-semibold hover:text-[#D4F0E0]">
              Pain Killer
            </Link>
            <Link to="/Weightloss" onClick={closeAllMenus} className="block py-2.5 text-sm font-semibold hover:text-[#D4F0E0]">
              Weight Loss
            </Link>
            <Link to="/Steroid" onClick={closeAllMenus} className="block py-2.5 text-sm font-semibold hover:text-[#D4F0E0]">
              Steroid
            </Link>
            <Link to="/SleepingPills" onClick={closeAllMenus} className="block py-2.5 text-sm font-semibold hover:text-[#D4F0E0]">
              Sleeping Pills
            </Link>
            <Link to="/Modafinil_Armodafinil" onClick={closeAllMenus} className="block py-2.5 text-sm font-semibold hover:text-[#D4F0E0]">
              Modafinil & Armodafinil
            </Link>
            <Link to="/Antiviral_Antibiotic" onClick={closeAllMenus} className="block py-2.5 text-sm font-semibold hover:text-[#D4F0E0]">
              Antiviral & Antibiotic
            </Link>

            {/* Other Categories */}
            <div>
              <button
                onClick={() => toggleMobileSubmenu("other")}
                className="w-full flex items-center justify-between py-2.5 text-sm font-semibold cursor-pointer"
              >
                <span>Other Categories</span>
                <svg
                  className={`w-4 h-4 transition-transform ${
                    mobileSubmenu === "other" ? "rotate-180" : ""
                  }`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              {mobileSubmenu === "other" && (
                <div className="pl-4 pb-2 space-y-1 border-l border-white/20 ml-1">
                  <Link to="/HairLossTreatment" onClick={closeAllMenus} className="block py-1.5 text-sm text-gray-200 hover:text-white">
                    Hair Loss Treatment
                  </Link>
                  <Link to="/SkinCreame" onClick={closeAllMenus} className="block py-1.5 text-sm text-gray-200 hover:text-white">
                    Skin Cream
                  </Link>
                  <Link to="/EyeEarDrops" onClick={closeAllMenus} className="block py-1.5 text-sm text-gray-200 hover:text-white">
                    Eye-Ear-Drops
                  </Link>
                  <Link to="/KamagraAllRange" onClick={closeAllMenus} className="block py-1.5 text-sm text-gray-200 hover:text-white">
                    Kamagra All Range
                  </Link>
                  <Link to="/BestSeller" onClick={closeAllMenus} className="block py-1.5 text-sm text-gray-200 hover:text-white">
                    Best Seller
                  </Link>
                  <Link to="/OtherProducts" onClick={closeAllMenus} className="block py-1.5 text-sm text-gray-200 hover:text-white">
                    Others Products
                  </Link>
                  <Link to="/DropShipping" onClick={closeAllMenus} className="block py-1.5 text-sm text-gray-200 hover:text-white">
                    Drop Shipping
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
    </>
  );
}

export default Navbar;
