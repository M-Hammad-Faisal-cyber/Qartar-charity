
import React, { useState } from "react";
import { useContext } from "react";
import { AppDataContext } from "../../context/AppDataContext";
import { Link, NavLink, } from "react-router-dom";
import logo from '../../assets/svg/logo.svg';

const Footer = () => {
  const [email, setEmail] = useState("");

  const {
    quickLinks,
    resources,
    footerLinks,
  } = useContext(AppDataContext);

  const handleSubscribe = (e) => {
    e.preventDefault();

    localStorage.setItem("Subscribed email", JSON.stringify(email));
    console.log("Subscribed email:", email);

    setEmail("");
  };

  return (
    <footer className="bg-[#12192A] text-white">

      {/* Main Footer Section */}
      <div className="grid grid-cols-1 gap-y-10 px-5 pt-20 pb-16 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.15fr_1.1fr_1.1fr_1fr] lg:gap-x-10 lg:px-10">

        {/* Brand Section */}
        <div data-aos="fade-up">
          <div className="mb-6 flex items-center gap-3">

            {/* Logo */}
            <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#94183D] to-[#C02D64]">

              <img src={logo} alt="logo image" />

            </div>

            <h2 className="text-xl font-bold sm:text-2xl">
              Qatar Charity
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-gray-300 sm:text-base">
            Connecting generosity with need through transparency and
            technology. Making charitable giving more impactful in Qatar
            and beyond.
          </p>
        </div>

        {/* Quick Links */}
        <div data-aos="fade-up">
          <h3 className="mb-6 text-lg font-semibold">
            Quick Links
          </h3>

          <ul className="space-y-4 text-sm text-gray-300 sm:text-base">
            {quickLinks.map((item, index) => (
              <li
                key={index}
                data-aos="fade-right"
                data-aos-delay={index * 80}
              >
                <NavLink
                  to={item.path}
                  className="transition-colors duration-300 hover:text-white"
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Resources */}
        <div data-aos="fade-up">
          <h3 className="mb-6 text-lg font-semibold">
            Resources
          </h3>

          <ul className="space-y-4 text-sm text-gray-300 sm:text-base">
            {resources.map((item, index) => (
              <li
                key={index}
                data-aos="fade-right"
                data-aos-delay={index * 80}
              >
                <NavLink
                  to={item.path}
                  className="transition-colors duration-300 hover:text-white"
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Us */}
        <div data-aos="fade-up">
          <h3 className="mb-6 text-lg font-semibold">
            Contact Us
          </h3>

          <ul
            data-aos="fade-right"
            data-aos-delay="200"
            className="space-y-5 text-sm leading-7 text-gray-300 sm:text-base">

            <li>
              Doha, Qatar
              <br />
              West Bay, Diplomatic Area
            </li>

            <li>
              <Link
                to="tel:+97444944444"
                className="transition-colors duration-300 hover:text-white"
              >
                +974 4494 4444
              </Link>
            </li>

            <li>
              <Link
                to="mailto:info@qcharity.org"
                className="transition-colors duration-300 hover:text-white"
              >
                info@qcharity.org
              </Link>
            </li>

          </ul>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="border-t border-white/10">

        <div className="flex flex-col justify-between gap-7 px-5 py-12 sm:px-8 lg:flex-row lg:items-center lg:gap-12 lg:px-10">

          {/* Newsletter Text */}
          <div data-aos="fade-right" className="max-w-xl">
            <h3 className="mb-4 text-lg font-semibold sm:text-xl">
              Stay Updated with Our Initiatives
            </h3>

            <p className="text-sm leading-7 text-gray-400 sm:text-base">
              Subscribe to our newsletter to receive  updates on our <br />
              campaigns, impact stories, and ways to help.
            </p>
          </div>

          {/* Newsletter Form */}
          <form
            data-aos="fade-left"
            onSubmit={handleSubscribe}
            className="flex w-full flex-col gap-3 sm:flex-row lg:w-[49%]"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="min-w-0 flex-1 rounded-lg border border-white/10 bg-[#374457] px-5 py-3 text-sm text-white outline-none placeholder:text-gray-400 focus:border-white/40 sm:text-base"
            />

            <button
              type="submit"
              className="rounded-lg bg-gradient-to-r from-[#94183D] to-[#C02D64] px-7 py-3 text-sm font-semibold transition-all duration-300 hover:opacity-90 sm:text-base"
            >
              Subscribe
            </button>
          </form>

        </div>
      </div>

      {/* Copyright Section */}
      <div className="border-t border-white/10">

        <div className="flex flex-col items-center justify-between gap-5 px-5 py-6 text-xs text-gray-400 sm:px-8 sm:text-sm md:flex-row lg:px-10">

          <p className="text-center md:text-left">
            © {new Date().getFullYear()} Qatar Charity Platform. All rights reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-4 sm:gap-7">
            {footerLinks.map((item, index) => (
              <NavLink
                key={index}
                to={item.path}
                data-aos="fade-right"
                data-aos-delay={index * 80}
                className="transition-colors duration-300 hover:text-white"
              >
                {item.name}
              </NavLink>
            ))}
          </div>

        </div>
      </div>

    </footer>
  );
};

export default Footer;
