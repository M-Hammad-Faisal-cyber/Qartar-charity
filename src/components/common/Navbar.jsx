// import React, { useState, useEffect } from "react";
// import { NavLink, Link, useLocation } from "react-router-dom";
// import logo from '../../assets/svg/logo.svg';
// import hamburger from '../../assets/svg/hamburger.svg';
// import cross from '../../assets/svg/cross.svg';

// const Navbar = () => {

//   const location = useLocation();
//   const isAuthPage = location.pathname === "/login" || location.pathname === "/register";

//   const [isScrolled, setIsScrolled] = useState(false);
//   const [menuOpen, setMenuOpen] = useState(false);

//   // Handle Navbar Scroll
//   useEffect(() => {

//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 50);
//     };

//     handleScroll();

//     window.addEventListener("scroll", handleScroll);

//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };

//   }, []);

//   // Close Mobile Menu
//   const closeMenu = () => {
//     setMenuOpen(false);
//   };

//   return (
//     <>
//       <nav
//         className={`fixed top-0 left-0 w-full z-[999]
//           transition-all duration-500
//           ${isScrolled
//             ? "bg-white shadow-md"
//             : isAuthPage
//               // there is no need to do the bg to marron like shade but i changed the backgroud to tranparent latter
//               ? "bg-[#94183D]"
//               : "bg-transparent"
//           }`}
//       >

//         <div className="w-full min-h-[85px] px-5 lg:px-8 xl:px-12
//           flex items-center justify-between gap-5">

//           {/* LOGO */}

//           <Link to="/" className="flex items-center gap-4 shrink-0">

//             <div className="w-[55px] h-[55px] rounded-xl
//               bg-gradient-to-r from-[#83133E] to-[#B51D59]
//               flex items-center justify-center">

//               <img src={logo} alt="website logo" />

//             </div>

//             <span
//               className={`text-lg font-bold whitespace-nowrap
//                 ${isScrolled ? "text-[#202938]" : "text-white"}`}
//             >
//               Qatar Charity
//             </span>

//           </Link>


//           {/* DESKTOP NAVIGATION LINKS */}

//           <div className="hidden xl:flex items-center gap-8">

//             <NavLink
//               to="/"
//               end
//               className={({ isActive }) => `
//                 text-md font-semibold transition-all duration-300
//                 ${isActive
//                   ? isScrolled ? "text-[#A3154D]" : "text-white"
//                   : isScrolled
//                     ? "text-[#414650] hover:text-[#A3154D]"
//                     : "text-white hover:text-gray-200"
//                 }
//               `}
//             >
//               Home
//             </NavLink>

//             <NavLink
//               to="/campaigns"
//               className={({ isActive }) => `
//                 text-md font-semibold transition-all duration-300
//                 ${isActive
//                   ? isScrolled ? "text-[#A3154D]" : "text-white"
//                   : isScrolled
//                     ? "text-[#414650] hover:text-[#A3154D]"
//                     : "text-white hover:text-gray-200"
//                 }
//               `}
//             >
//               Campaigns
//             </NavLink>

//             <NavLink
//               to="/about"
//               className={({ isActive }) => `
//                 text-md font-semibold transition-all duration-300
//                 ${isActive
//                   ? isScrolled ? "text-[#A3154D]" : "text-white"
//                   : isScrolled
//                     ? "text-[#414650] hover:text-[#A3154D]"
//                     : "text-white hover:text-gray-200"
//                 }
//               `}
//             >
//               About
//             </NavLink>

//             <NavLink
//               to="/donor"
//               className={({ isActive }) => `
//                 text-md font-semibold transition-all duration-300
//                 ${isActive
//                   ? isScrolled ? "text-[#A3154D]" : "text-white"
//                   : isScrolled
//                     ? "text-[#414650] hover:text-[#A3154D]"
//                     : "text-white hover:text-gray-200"
//                 }
//               `}
//             >
//               Donor
//             </NavLink>

//             <NavLink
//               to="/contact"
//               className={({ isActive }) => `
//                 text-md font-semibold transition-all duration-300
//                 ${isActive
//                   ? isScrolled ? "text-[#A3154D]" : "text-white"
//                   : isScrolled
//                     ? "text-[#414650] hover:text-[#A3154D]"
//                     : "text-white hover:text-gray-200"
//                 }
//               `}
//             >
//               Contact
//             </NavLink>

//           </div>

//           <div className="hidden xl:flex items-center gap-2 shrink-0">

//             {/* LOGIN */}

//             <NavLink
//               to="/login"
//               className={`text-sm font-semibold px-3 py-2.5
//                 transition-colors duration-300
//                 ${isScrolled
//                   ? "text-[#83133E] hover:text-[#B51D59]"
//                   : "text-white hover:text-gray-200"
//                 }`}
//             >
//               Log in
//             </NavLink>


//             {/* DONATE NOW */}

//             <Link
//               to="/campaigns"
//               className="bg-gradient-to-r from-[#83133E] to-[#B51D59]
//                 text-white font-semibold text-sm
//                 px-5 py-2.5 rounded-lg shadow-md
//                 hover:brightness-110 hover:-translate-y-0.5
//                 transition-all duration-300 whitespace-nowrap"
//             >
//               Donate Now
//             </Link>


//             {/* DASHBOARD */}

//             <NavLink
//               to="/dashboard"
//               className="bg-gradient-to-r from-[#65C85D] to-[#A3154D]
//                 text-white font-semibold text-sm
//                 px-5 py-2.5 rounded-lg shadow-md
//                 hover:brightness-110 hover:-translate-y-0.5
//                 transition-all duration-300 whitespace-nowrap"
//             >
//               Dashboard
//             </NavLink>


//             {/* LANGUAGE BUTTON */}

//             <button
//               type="button"
//               className={`border rounded-lg px-3 py-2
//                 text-sm font-medium transition-all duration-300
//                 ${isScrolled
//                   ? "border-[#202938] text-[#202938] hover:bg-gray-100"
//                   : "border-white text-white hover:bg-white/10"
//                 }`}
//             >
//               AR
//             </button>

//           </div>

//           <button
//             type="button"
//             onClick={() => setMenuOpen(true)}
//             className={`xl:hidden p-2 transition-colors
//               ${isScrolled ? "text-[#202938]" : "text-white"}`}
//             aria-label="Open navigation menu"
//             aria-expanded={menuOpen}
//           >

//             <img src={hamburger} alt="menu sign" />

//           </button>

//         </div>

//       </nav>

//       <div
//         className={`xl:hidden fixed inset-0 z-[1000]
//           transition-all duration-300
//           ${isScrolled
//             ? "bg-white"
//             : "bg-[#1F2B3D]"
//           }
//           ${menuOpen
//             ? "visible opacity-100"
//             : "invisible opacity-0 pointer-events-none"
//           }`}
//       >

//         {/* MOBILE HEADER */}

//         <div
//           className={`min-h-[75px] px-4 sm:px-6
//             flex items-center justify-between gap-2
//             transition-all duration-300
//             ${isScrolled
//               ? "bg-white border-b border-gray-100"
//               : "bg-[#bdbdbd59] backdrop-blur-sm border-b border-white/10"
//             }`}
//         >

//           {/* LOGO */}

//           <Link
//             to="/"
//             onClick={closeMenu}
//             className="flex items-center gap-2 min-w-0"
//           >

//             <div className="w-[48px] h-[48px] shrink-0
//               rounded-xl bg-gradient-to-r from-[#83133E] to-[#B51D59]
//               flex items-center justify-center">

//               <img src={logo} alt="logo" />

//             </div>

//             <span
//               className={`text-base sm:text-lg font-bold whitespace-nowrap
//                 ${isScrolled ? "text-[#202938]" : "text-white"}`}
//             >
//               Qatar Charity
//             </span>

//           </Link>


//           {/* DONATE NOW BUTTON */}

//           <Link
//             to="/campaigns"
//             onClick={closeMenu}
//             className="bg-gradient-to-r from-[#83133E] to-[#B51D59]
//               text-white text-xs sm:text-sm font-semibold
//               px-3 sm:px-4 py-2 rounded-lg
//               shadow-md whitespace-nowrap"
//           >
//             Donate Now
//           </Link>


//           {/* CLOSE BUTTON */}

//           <button
//             type="button"
//             onClick={closeMenu}
//             aria-label="Close navigation menu"
//             className={`transition-colors shrink-0
//               ${isScrolled ? "text-[#414650]" : "text-white"}`}
//           >

//             <img
//               src={cross}
//               alt="close"
//               className={isScrolled ? "" : "brightness-0 invert"}
//             />

//           </button>

//         </div>


//         {/* MOBILE NAVIGATION LINKS */}

//         <div className="h-[calc(100%-75px)] overflow-y-auto
//           overflow-x-hidden px-6 sm:px-8 py-4">

//           <div className="flex flex-col">

//             <NavLink
//               to="/"
//               end
//               onClick={closeMenu}
//               className={({ isActive }) => `
//                 py-3 text-base font-medium border-b
//                 transition-colors duration-300
//                 ${isScrolled
//                   ? isActive
//                     ? "text-[#A3154D] border-gray-100"
//                     : "text-[#414650] hover:text-[#A3154D] border-gray-100"
//                   : isActive
//                     ? "text-white border-white/10"
//                     : "text-white hover:text-gray-300 border-white/10"
//                 }
//               `}
//             >
//               Home
//             </NavLink>

//             <NavLink
//               to="/campaigns"
//               onClick={closeMenu}
//               className={({ isActive }) => `
//                 py-3 text-base font-medium border-b
//                 transition-colors duration-300
//                 ${isScrolled
//                   ? isActive
//                     ? "text-[#A3154D] border-gray-100"
//                     : "text-[#414650] hover:text-[#A3154D] border-gray-100"
//                   : isActive
//                     ? "text-white border-white/10"
//                     : "text-white hover:text-gray-300 border-white/10"
//                 }
//               `}
//             >
//               Campaigns
//             </NavLink>

//             <NavLink
//               to="/about"
//               onClick={closeMenu}
//               className={({ isActive }) => `
//                 py-3 text-base font-medium border-b
//                 transition-colors duration-300
//                 ${isScrolled
//                   ? isActive
//                     ? "text-[#A3154D] border-gray-100"
//                     : "text-[#414650] hover:text-[#A3154D] border-gray-100"
//                   : isActive
//                     ? "text-white border-white/10"
//                     : "text-white hover:text-gray-300 border-white/10"
//                 }
//               `}
//             >
//               About
//             </NavLink>

//             <NavLink
//               to="/donor"
//               onClick={closeMenu}
//               className={({ isActive }) => `
//                 py-3 text-base font-medium border-b
//                 transition-colors duration-300
//                 ${isScrolled
//                   ? isActive
//                     ? "text-[#A3154D] border-gray-100"
//                     : "text-[#414650] hover:text-[#A3154D] border-gray-100"
//                   : isActive
//                     ? "text-white border-white/10"
//                     : "text-white hover:text-gray-300 border-white/10"
//                 }
//               `}
//             >
//               Donor
//             </NavLink>

//             <NavLink
//               to="/contact"
//               onClick={closeMenu}
//               className={({ isActive }) => `
//                 py-3 text-base font-medium border-b
//                 transition-colors duration-300
//                 ${isScrolled
//                   ? isActive
//                     ? "text-[#A3154D] border-gray-100"
//                     : "text-[#414650] hover:text-[#A3154D] border-gray-100"
//                   : isActive
//                     ? "text-white border-white/10"
//                     : "text-white hover:text-gray-300 border-white/10"
//                 }
//               `}
//             >
//               Contact
//             </NavLink>

//             <NavLink
//               to="/login"
//               onClick={closeMenu}
//               className={({ isActive }) => `
//                 py-3 text-base font-medium border-b
//                 transition-colors duration-300
//                 ${isScrolled
//                   ? isActive
//                     ? "text-[#A3154D] border-gray-100"
//                     : "text-[#414650] hover:text-[#A3154D] border-gray-100"
//                   : isActive
//                     ? "text-white border-white/10"
//                     : "text-white hover:text-gray-300 border-white/10"
//                 }
//               `}
//             >
//               Log in
//             </NavLink>

//           </div>


//           {/* MOBILE DASHBOARD BUTTON */}

//           <NavLink
//             to="/dashboard"
//             onClick={closeMenu}
//             className="mt-4 w-full flex items-center justify-center
//               py-2.5 rounded-lg text-sm font-semibold
//               bg-gradient-to-r from-[#65C85D] to-[#A3154D]
//               text-white"
//           >
//             Dashboard
//           </NavLink>


//           {/* MOBILE LANGUAGE BUTTON */}

//           <button
//             type="button"
//             className={`mt-3 w-full py-2.5 rounded-lg
//               text-sm font-semibold transition
//               ${isScrolled
//                 ? "border border-[#A3154D] text-[#83133E] hover:bg-[#A3154D]/5"
//                 : "border border-white text-white hover:bg-white/10"
//               }`}
//           >
//             AR
//           </button>

//         </div>

//       </div>

//     </>
//   );
// };

// export default Navbar;




import React, { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import logo from "../../assets/svg/logo.svg";
import hamburger from "../../assets/svg/hamburger.svg";
import cross from "../../assets/svg/cross.svg";

const Navbar = () => {
  const { t, i18n } = useTranslation("navbar");

  const location = useLocation();
  const isAuthPage =
    location.pathname === "/login" || location.pathname === "/register";

  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Language toggle
  const toggleLanguage = () => {
    const nextLang = i18n.resolvedLanguage === "en" ? "ar" : "en";
    i18n.changeLanguage(nextLang);
  };

  // Scroll handler
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-[999]
          transition-all duration-500
          ${
            isScrolled
              ? "bg-white shadow-md"
              : isAuthPage
              ? "bg-[#94183D]"
              : "bg-transparent"
          }`}
      >
        <div className="w-full min-h-[85px] px-5 lg:px-8 xl:px-12 flex items-center justify-between gap-5">
          {/* LOGO */}
          <Link to="/" className="flex items-center gap-4 shrink-0">
            <div className="w-[55px] h-[55px] rounded-xl bg-gradient-to-r from-[#83133E] to-[#B51D59] flex items-center justify-center">
              <img src={logo} alt="website logo" />
            </div>
            <span
              className={`text-lg font-bold whitespace-nowrap ${
                isScrolled ? "text-[#202938]" : "text-white"
              }`}
            >
              {t("brand")}
            </span>
          </Link>

          {/* DESKTOP NAVIGATION LINKS */}
          <div className="hidden xl:flex items-center gap-8">
            <NavLink
              to="/"
              end
              className={({ isActive }) => `
                text-md font-semibold transition-all duration-300
                ${
                  isActive
                    ? isScrolled
                      ? "text-[#A3154D]"
                      : "text-white"
                    : isScrolled
                    ? "text-[#414650] hover:text-[#A3154D]"
                    : "text-white hover:text-gray-200"
                }
              `}
            >
              {t("nav_home")}
            </NavLink>

            <NavLink
              to="/campaigns"
              className={({ isActive }) => `
                text-md font-semibold transition-all duration-300
                ${
                  isActive
                    ? isScrolled
                      ? "text-[#A3154D]"
                      : "text-white"
                    : isScrolled
                    ? "text-[#414650] hover:text-[#A3154D]"
                    : "text-white hover:text-gray-200"
                }
              `}
            >
              {t("nav_campaigns")}
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) => `
                text-md font-semibold transition-all duration-300
                ${
                  isActive
                    ? isScrolled
                      ? "text-[#A3154D]"
                      : "text-white"
                    : isScrolled
                    ? "text-[#414650] hover:text-[#A3154D]"
                    : "text-white hover:text-gray-200"
                }
              `}
            >
              {t("nav_about")}
            </NavLink>

            <NavLink
              to="/donor"
              className={({ isActive }) => `
                text-md font-semibold transition-all duration-300
                ${
                  isActive
                    ? isScrolled
                      ? "text-[#A3154D]"
                      : "text-white"
                    : isScrolled
                    ? "text-[#414650] hover:text-[#A3154D]"
                    : "text-white hover:text-gray-200"
                }
              `}
            >
              {t("nav_donor")}
            </NavLink>

            <NavLink
              to="/contact"
              className={({ isActive }) => `
                text-md font-semibold transition-all duration-300
                ${
                  isActive
                    ? isScrolled
                      ? "text-[#A3154D]"
                      : "text-white"
                    : isScrolled
                    ? "text-[#414650] hover:text-[#A3154D]"
                    : "text-white hover:text-gray-200"
                }
              `}
            >
              {t("nav_contact")}
            </NavLink>
          </div>

          <div className="hidden xl:flex items-center gap-2 shrink-0">
            {/* LOGIN */}
            <NavLink
              to="/login"
              className={`text-sm font-semibold px-3 py-2.5 transition-colors duration-300 ${
                isScrolled
                  ? "text-[#83133E] hover:text-[#B51D59]"
                  : "text-white hover:text-gray-200"
              }`}
            >
              {t("nav_login")}
            </NavLink>

            {/* DONATE NOW */}
            <Link
              to="/campaigns"
              className="bg-gradient-to-r from-[#83133E] to-[#B51D59] text-white font-semibold text-sm px-5 py-2.5 rounded-lg shadow-md hover:brightness-110 hover:-translate-y-0.5 transition-all duration-300 whitespace-nowrap"
            >
              {t("nav_donate_now")}
            </Link>

            {/* DASHBOARD */}
            <NavLink
              to="/dashboard"
              className="bg-gradient-to-r from-[#65C85D] to-[#A3154D] text-white font-semibold text-sm px-5 py-2.5 rounded-lg shadow-md hover:brightness-110 hover:-translate-y-0.5 transition-all duration-300 whitespace-nowrap"
            >
              {t("nav_dashboard")}
            </NavLink>

            {/* LANGUAGE BUTTON */}
            <button
              type="button"
              onClick={toggleLanguage}
              className={`border rounded-lg px-3 py-2 text-sm font-medium transition-all duration-300 ${
                isScrolled
                  ? "border-[#202938] text-[#202938] hover:bg-gray-100"
                  : "border-white text-white hover:bg-white/10"
              }`}
            >
              {t("lang_btn")}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className={`xl:hidden p-2 transition-colors ${
              isScrolled ? "text-[#202938]" : "text-white"
            }`}
            aria-label={t("aria_open_menu")}
            aria-expanded={menuOpen}
          >
            <img src={hamburger} alt="menu sign" />
          </button>
        </div>
      </nav>

      <div
        className={`xl:hidden fixed inset-0 z-[1000] transition-all duration-300 ${
          isScrolled ? "bg-white" : "bg-[#1F2B3D]"
        } ${
          menuOpen
            ? "visible opacity-100"
            : "invisible opacity-0 pointer-events-none"
        }`}
      >
        {/* MOBILE HEADER */}
        <div
          className={`min-h-[75px] px-4 sm:px-6 flex items-center justify-between gap-2 transition-all duration-300 ${
            isScrolled
              ? "bg-white border-b border-gray-100"
              : "bg-[#bdbdbd59] backdrop-blur-sm border-b border-white/10"
          }`}
        >
          <Link to="/" onClick={closeMenu} className="flex items-center gap-2 min-w-0">
            <div className="w-[48px] h-[48px] shrink-0 rounded-xl bg-gradient-to-r from-[#83133E] to-[#B51D59] flex items-center justify-center">
              <img src={logo} alt="logo" />
            </div>
            <span
              className={`text-base sm:text-lg font-bold whitespace-nowrap ${
                isScrolled ? "text-[#202938]" : "text-white"
              }`}
            >
              {t("brand")}
            </span>
          </Link>

          <Link
            to="/campaigns"
            onClick={closeMenu}
            className="bg-gradient-to-r from-[#83133E] to-[#B51D59] text-white text-xs sm:text-sm font-semibold px-3 sm:px-4 py-2 rounded-lg shadow-md whitespace-nowrap"
          >
            {t("nav_donate_now")}
          </Link>

          <button
            type="button"
            onClick={closeMenu}
            aria-label={t("aria_close_menu")}
            className={`transition-colors shrink-0 ${
              isScrolled ? "text-[#414650]" : "text-white"
            }`}
          >
            <img
              src={cross}
              alt="close"
              className={isScrolled ? "" : "brightness-0 invert"}
            />
          </button>
        </div>

        {/* MOBILE NAVIGATION LINKS */}
        <div className="h-[calc(100%-75px)] overflow-y-auto overflow-x-hidden px-6 sm:px-8 py-4">
          <div className="flex flex-col">
            <NavLink
              to="/"
              end
              onClick={closeMenu}
              className={({ isActive }) => `
                py-3 text-base font-medium border-b transition-colors duration-300
                ${
                  isScrolled
                    ? isActive
                      ? "text-[#A3154D] border-gray-100"
                      : "text-[#414650] hover:text-[#A3154D] border-gray-100"
                    : isActive
                    ? "text-white border-white/10"
                    : "text-white hover:text-gray-300 border-white/10"
                }
              `}
            >
              {t("nav_home")}
            </NavLink>

            <NavLink
              to="/campaigns"
              onClick={closeMenu}
              className={({ isActive }) => `
                py-3 text-base font-medium border-b transition-colors duration-300
                ${
                  isScrolled
                    ? isActive
                      ? "text-[#A3154D] border-gray-100"
                      : "text-[#414650] hover:text-[#A3154D] border-gray-100"
                    : isActive
                    ? "text-white border-white/10"
                    : "text-white hover:text-gray-300 border-white/10"
                }
              `}
            >
              {t("nav_campaigns")}
            </NavLink>

            <NavLink
              to="/about"
              onClick={closeMenu}
              className={({ isActive }) => `
                py-3 text-base font-medium border-b transition-colors duration-300
                ${
                  isScrolled
                    ? isActive
                      ? "text-[#A3154D] border-gray-100"
                      : "text-[#414650] hover:text-[#A3154D] border-gray-100"
                    : isActive
                    ? "text-white border-white/10"
                    : "text-white hover:text-gray-300 border-white/10"
                }
              `}
            >
              {t("nav_about")}
            </NavLink>

            <NavLink
              to="/donor"
              onClick={closeMenu}
              className={({ isActive }) => `
                py-3 text-base font-medium border-b transition-colors duration-300
                ${
                  isScrolled
                    ? isActive
                      ? "text-[#A3154D] border-gray-100"
                      : "text-[#414650] hover:text-[#A3154D] border-gray-100"
                    : isActive
                    ? "text-white border-white/10"
                    : "text-white hover:text-gray-300 border-white/10"
                }
              `}
            >
              {t("nav_donor")}
            </NavLink>

            <NavLink
              to="/contact"
              onClick={closeMenu}
              className={({ isActive }) => `
                py-3 text-base font-medium border-b transition-colors duration-300
                ${
                  isScrolled
                    ? isActive
                      ? "text-[#A3154D] border-gray-100"
                      : "text-[#414650] hover:text-[#A3154D] border-gray-100"
                    : isActive
                    ? "text-white border-white/10"
                    : "text-white hover:text-gray-300 border-white/10"
                }
              `}
            >
              {t("nav_contact")}
            </NavLink>

            <NavLink
              to="/login"
              onClick={closeMenu}
              className={({ isActive }) => `
                py-3 text-base font-medium border-b transition-colors duration-300
                ${
                  isScrolled
                    ? isActive
                      ? "text-[#A3154D] border-gray-100"
                      : "text-[#414650] hover:text-[#A3154D] border-gray-100"
                    : isActive
                    ? "text-white border-white/10"
                    : "text-white hover:text-gray-300 border-white/10"
                }
              `}
            >
              {t("nav_login")}
            </NavLink>
          </div>

          {/* MOBILE DASHBOARD BUTTON */}
          <NavLink
            to="/dashboard"
            onClick={closeMenu}
            className="mt-4 w-full flex items-center justify-center py-2.5 rounded-lg text-sm font-semibold bg-gradient-to-r from-[#65C85D] to-[#A3154D] text-white"
          >
            {t("nav_dashboard")}
          </NavLink>

          {/* MOBILE LANGUAGE BUTTON */}
          <button
            type="button"
            onClick={toggleLanguage}
            className={`mt-3 w-full py-2.5 rounded-lg text-sm font-semibold transition ${
              isScrolled
                ? "border border-[#A3154D] text-[#83133E] hover:bg-[#A3154D]/5"
                : "border border-white text-white hover:bg-white/10"
            }`}
          >
            {t("lang_btn")}
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;