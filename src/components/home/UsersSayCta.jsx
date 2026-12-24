import React, { useContext } from "react";
import { NavLink } from "react-router-dom";

import { AppDataContext } from "../../context/AppDataContext";

const UsersSayCta = () => {
    const { usersSayData } = useContext(AppDataContext);

    if (!usersSayData) return null;

    const { heading, subtitle, testimonials, cta } = usersSayData;

    return (
        <section className="relative w-full overflow-hidden bg-[#F8F5F2] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            <div className="mx-auto max-w-7xl">

                {/* SECTION 1 — WHAT OUR USERS SAY */}
                <div data-aos="fade-down" className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
                    <h2 className="text-xl font-bold leading-normal text-[#1D2939] sm:text-3xl lg:text-3xl">
                        {heading}
                    </h2>

                    <p className="mt-2 text-sm text-gray-600 sm:text-base">
                        {subtitle}
                    </p>
                </div>

                {/* Testimonials Grid */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">

                    {testimonials.map((item) => (
                        <div
                            data-aos="fade-up"
                            key={item.id}
                            className="flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-6 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md sm:p-7"
                        >

                            {/* Header: Avatar + Name + Role */}
                            <div className="flex items-center gap-4">

                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="h-12 w-12 shrink-0 rounded-full object-cover shadow-sm sm:h-14 sm:w-14"
                                />

                                <div>
                                    <h3 data-aos="fade-left" data-aos-delay="200" className="text-base font-bold leading-snug text-[#1D2939] sm:text-lg">
                                        {item.name}
                                    </h3>

                                    <p  data-aos="fade-left" data-aos-delay="200" className="mt-0.5 text-xs font-small text-[#8A1538] sm:text-sm">
                                        {item.role}
                                    </p>
                                </div>

                            </div>

                            {/* Quote */}
                            <p  data-aos="zoom-out" data-aos-delay="300" className="mt-3 text-sm italic leading-5 text-gray-600 sm:text-base sm:leading-6">
                                "{item.quote}"
                            </p>

                        </div>
                    ))}

                </div>

                {/*  SECTION 2 — JOIN CTA */}
                <div className="relative z-10 mt-14 text-center sm:mt-16">

                    <h2  data-aos="fade-up"  className="text-xl font-bold leading-tight text-[#1D2939] sm:text-2xl">
                        {cta.heading}
                    </h2>

                    {/* Buttons */}
                    <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">

                        {/* Primary — Register Your Charity */}
                        <NavLink
                            data-aos="fade-right" data-aos-delay="200"
                            to={cta.primaryButton.path}
                            className="inline-flex w-full items-center justify-center rounded-lg bg-[#8A1538] px-7 py-3 text-sm font-semibold text-white shadow-md transition duration-300 hover:bg-[#6D0F2B] hover:shadow-lg sm:w-auto sm:text-base"
                        >
                            {cta.primaryButton.text}
                        </NavLink>

                        {/* Secondary — Make a Donation */}
                        <NavLink
                            data-aos="fade-left" data-aos-delay="200"
                            to={cta.secondaryButton.path}
                            className="inline-flex w-full items-center justify-center rounded-lg border-2 border-[#8A1538] bg-white px-7 py-3 text-sm font-semibold text-[#8A1538] transition duration-300 hover:bg-[#8A1538] hover:text-white sm:w-auto sm:text-base"
                        >
                            {cta.secondaryButton.text}
                        </NavLink>

                    </div>

                </div>

            </div>

            {/* Decorative bottom-right translucent circle */}
            <div
                className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#FCE8F0]/50 sm:h-96 sm:w-96"
                aria-hidden="true"
            />
        </section>
    );
};

export default UsersSayCta;