
import React from "react";
import { Link } from "react-router-dom";

const ContactHero = () => {
  return (
    <section
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-cover bg-center bg-fixed px-5 py-20 sm:px-8 lg:px-10"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1509099836639-18ba1795216d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80')",
      }}
    >
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#68152D]/75 via-[#521322]/65 to-[#111C2D]/65" />

      {/* Decorative Circles */}
      <div className="pointer-events-none absolute left-[15%] top-[20%] size-28 rounded-full border border-white/10 sm:size-36" />

      <div className="pointer-events-none absolute bottom-[18%] right-[15%] size-20 rounded-full border border-white/10 sm:size-28" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto max-w-5xl text-center text-white">

        {/* Heading */}
        <h1 data-aos="fade-up" data-aos-delay="200" className="font-serif text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl xl:text-6xl">
          We'd love to hear from you
        </h1>

        {/* Decorative Line */}
        <div data-aos="fade-up" data-aos-delay="300"  className="mx-auto my-7 h-1 w-20 rounded-full bg-[#94183D]" />

        {/* Description */}
        <p data-aos="fade-up" data-aos-delay="400" className="mx-auto max-w-4xl text-lg leading-8 text-gray-100 sm:text-xl sm:leading-9">
          Whether it's about donations, receipts, or support — our team
          is here to help you.
          <span className="ml-2 inline-block font-semibold text-pink-200">
            We reply within 24 hours.
          </span>
        </p>

        {/* Action Buttons */}
        <div data-aos="fade-up" data-aos-delay="500" className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">

          <Link
            to="/campaigns"
            className="w-full rounded-xl bg-gradient-to-r from-[#94183D] to-[#B32659] px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:opacity-90 sm:w-auto sm:text-base"
          >
            View Campaigns
          </Link>

          <Link
            to="#contact-form"
            className="w-full rounded-xl border-2 border-white px-8 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-white hover:text-[#94183D] sm:w-auto sm:text-base"
          >
            Get Started
          </Link>

        </div>
      </div>
    </section>
  );
};

export default ContactHero;
