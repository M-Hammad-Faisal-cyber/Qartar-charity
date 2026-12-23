import React, { useContext } from "react";
import { Link } from "react-router-dom";

import { AppDataContext } from "../../context/AppDataContext";

const TestimonialsCta = () => {
    const { testimonialsData = [], changeCtaData } =
        useContext(AppDataContext);

    if (!changeCtaData) return null;

    return (
        <div className="w-full">

            {/* ==========================================================
                SECTION 1 — WHAT PEOPLE SAY
               ========================================================== */}
            <section className="w-full bg-[#F8F9FB] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
                <div className="mx-auto max-w-5xl">

                    {/* Heading */}
                    <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
                        <h2 className="text-2xl font-bold leading-tight text-[#1D2939] sm:text-3xl">
                            What People Say
                        </h2>
                    </div>

                    {/* Testimonial Cards */}
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-7 lg:gap-8">

                        {testimonialsData.map((item) => (
                            <div
                                key={item.id}
                                className="flex h-full min-h-[215px] flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white px-7 py-5 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl sm:px-8 sm:py-6"
                            >

                                {/* Avatar */}
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="h-14 w-14 rounded-full object-cover shadow-sm sm:h-16 sm:w-16"
                                />

                                {/* Quote */}
                                <p className="mt-3 text-sm italic leading-5 text-gray-600 sm:text-base sm:leading-6">
                                    "{item.quote}"
                                </p>

                                {/* Name */}
                                <h3 className="mt-3 text-base font-semibold text-[#1D2939] sm:text-lg">
                                    {item.name}
                                </h3>

                                {/* Role */}
                                <p className="mt-0.5 text-xs text-gray-500 sm:text-sm">
                                    {item.role}
                                </p>

                            </div>
                        ))}

                    </div>

                </div>
            </section>

            {/* ==========================================================
                SECTION 2 — BE PART OF THE CHANGE TODAY  (unchanged)
               ========================================================== */}
            <section className="w-full bg-[#734142] px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8 lg:py-24">
                <div className="mx-auto max-w-3xl">

                    <h2 className="text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
                        {changeCtaData.title}
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/95 sm:text-base sm:leading-8 lg:text-lg">
                        {changeCtaData.subtitle}
                    </p>

                    <div className="mt-8 flex justify-center">
                        <Link
                            to="/donor"
                            className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-sm font-semibold text-[#734142] shadow-md transition duration-300 hover:scale-105 hover:bg-gray-100 sm:text-base"
                        >
                            {changeCtaData.buttonText}
                        </Link>
                    </div>

                </div>
            </section>

        </div>
    );
};

export default TestimonialsCta;