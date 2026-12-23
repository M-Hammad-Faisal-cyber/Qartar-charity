import React, { useContext } from "react";
import { Link } from "react-router-dom";

import { AppDataContext } from "../../context/AppDataContext";

const WhoWeAre = () => {
    const { whoWeAreData, missionData } = useContext(AppDataContext);

    // ---- Icon renderer (Who We Are cards) ----
    const renderIcon = (icon) => {
        switch (icon) {
            case "shield":
                return (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-12 w-12"
                    >
                        <path d="M12 2.5 4.5 5.5v6c0 4.5 3.2 8.6 7.5 10 4.3-1.4 7.5-5.5 7.5-10v-6L12 2.5Z" />
                    </svg>
                );

            case "people":
                return (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-12 w-12"
                    >
                        <circle cx="9" cy="8" r="3.2" />
                        <path d="M2.5 20c0-3.3 2.9-6 6.5-6s6.5 2.7 6.5 6" />
                        <path d="M16 5.2a3 3 0 0 1 0 5.6" />
                        <path d="M18.5 14.4c1.8.9 3 2.5 3 4.6" />
                    </svg>
                );

            case "heart-hands":
                return (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-12 w-12"
                    >
                        <path d="M19.5 12.6 12 20l-7.5-7.4A4.6 4.6 0 0 1 12 6.3a4.6 4.6 0 0 1 7.5 6.3Z" />
                        <path d="M9 12.2 11 11l1.6 1.3L14 11l1.5 1.2" />
                    </svg>
                );

            default:
                return null;
        }
    };

    return (
        <div className="w-full bg-[#FFFFFF]">

            <section className="w-full bg-white px-4 pb-6 pt-12 sm:px-6 sm:pt-14 lg:px-8 lg:pt-16">

                <div className="mx-auto max-w-7xl">

                    {/* Heading */}
                    <div data-aos="fade-up" className="mb-10 text-center">
                        <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-[2.75rem]">
                            <span className="text-[#3B2A26]">Who </span>
                            <span className="text-[#7B1E3C]">We Are</span>
                        </h2>

                        <p data-aos="fade-up" data-aos-delay="200" className="mx-auto mt-4 max-w-2xl text-base leading-8 text-gray-600 sm:text-lg sm:leading-8">
                            We are Qatar’s trusted national donation platform, dedicated to building secure,
                            transparent, and impactful giving experiences.
                        </p>
                    </div>

                    {/* Cards */}
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
                        {whoWeAreData.map((item) => (
                            <div
                                data-aos="zoom-in" data-aos-delay="300"
                                key={item.id}
                                className="relative flex min-h-[300px] flex-col items-center justify-center overflow-hidden rounded-2xl px-6 py-10 text-center shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:min-h-[320px] sm:px-8"
                            >
                                {/* Background Image */}
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="absolute inset-0 h-full w-full object-cover"
                                />

                                {/* Warm brown → maroon overlay */}
                                <div className="absolute inset-0 bg-gradient-to-b from-[#765F53]/85 via-[#6B2B1F]/55 to-[#7B1E3C]/65" />
                                {/* Content */}
                                <div className="relative z-10 flex flex-col items-center">
                                    <div className="mb-4 text-white">
                                        {renderIcon(item.icon)}
                                    </div>

                                    <h3 className="text-2xl font-bold text-white">
                                        {item.title}
                                    </h3>

                                    <p className="mt-3 max-w-xs text-sm leading-7 text-white/90 sm:text-base">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>


            <section className="w-full bg-white px-4 pb-12 pt-10 sm:px-6 sm:pb-14 sm:pt-12 lg:px-8 lg:pb-20 lg:pt-14">

                <div data-aos="fade-up" className="mx-auto max-w-7xl">

                    <div className="rounded-3xl bg-[#FBF9F8] px-6 py-6 text-center border border-orange-100 shadow-md sm:px-10 sm:py-10 lg:py-14">

                        {/* Heading */}
                        <h2 className="pb-3 text-3xl font-extrabold leading-tight text-[#7B1E3C] sm:text-4xl">
                            {missionData.title}
                        </h2>

                        {/* Description */}
                        <p className="mx-auto mt-2 max-w-3xl pb-5  text-base leading-6 text-[#1D2939] sm:text-lg sm:leading-7">
                            {missionData.description}
                        </p>

                        {/* CTA → /donor */}
                        <div className="flex justify-center pt-3">
                            <Link
                                to="/donor"
                                className="inline-flex items-center justify-center rounded-full bg-[#7B1E3C] px-8 py-3 text-sm font-semibold text-white shadow-md transition duration-300 hover:bg-[#611630] hover:shadow-lg sm:text-base"
                            >
                                {missionData.buttonText}
                            </Link>
                        </div>

                    </div>

                </div>
            </section>

        </div>
    );
};

export default WhoWeAre;
