import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AppDataContext } from "../../context/AppDataContext";

const ContactHero = () => {
  const { contactData } = useContext(AppDataContext);
  if (!contactData) return null;

  const { hero } = contactData;

  return (
    <section
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-cover bg-center bg-fixed px-5 py-20 sm:px-8 lg:px-10"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1509099836639-18ba1795216d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80')",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#68152D]/75 via-[#521322]/65 to-[#111C2D]/65" />

      <div className="pointer-events-none absolute start-[15%] top-[20%] size-28 rounded-full border border-white/10 sm:size-36" />
      <div className="pointer-events-none absolute bottom-[18%] end-[15%] size-20 rounded-full border border-white/10 sm:size-28" />

      <div className="relative z-10 mx-auto max-w-5xl text-center text-white">
        <h1
          data-aos="fade-up"
          data-aos-delay="200"
          className="font-serif text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl xl:text-6xl"
        >
          {hero.heading}
        </h1>

        <div
          data-aos="fade-up"
          data-aos-delay="300"
          className="mx-auto my-7 h-1 w-20 rounded-full bg-[#94183D]"
        />

        <p
          data-aos="fade-up"
          data-aos-delay="400"
          className="mx-auto max-w-4xl text-lg leading-8 text-gray-100 sm:text-xl sm:leading-9"
        >
          {hero.description}
          <span className="ms-2 inline-block font-semibold text-pink-200">
            {hero.highlight}
          </span>
        </p>

        <div
          data-aos="fade-up"
          data-aos-delay="500"
          className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link
            to={hero.primaryButton.path}
            className="w-full rounded-xl bg-gradient-to-r from-[#94183D] to-[#B32659] px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:opacity-90 sm:w-auto sm:text-base"
          >
            {hero.primaryButton.text}
          </Link>

          <Link
            to={hero.secondaryButton.path}
            className="w-full rounded-xl border-2 border-white px-8 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-white hover:text-[#94183D] sm:w-auto sm:text-base"
          >
            {hero.secondaryButton.text}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;