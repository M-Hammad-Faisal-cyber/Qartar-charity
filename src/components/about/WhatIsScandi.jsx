import React, { useContext } from "react";
import { Link } from "react-router-dom";

import { AppDataContext } from "../../context/AppDataContext";

const WhatIsSandi = () => {
    const { sandiData } = useContext(AppDataContext);

    // ---- Feature card icon renderer ----
    const renderIcon = (icon) => {
        switch (icon) {
            case "shield":
                return (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-12 w-12"
                    >
                        <path d="M12 2.5 4.5 5.5v6c0 4.5 3.2 8.6 7.5 10 4.3-1.4 7.5-5.5 7.5-10v-6L12 2.5Z" />
                    </svg>
                );

            case "database":
                return (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-12 w-12"
                    >
                        <ellipse cx="12" cy="5.5" rx="7.5" ry="3" />
                        <path d="M4.5 5.5v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6" />
                        <path d="M4.5 11.5v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6" />
                    </svg>
                );

            case "collaboration":
                return (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-12 w-12"
                    >
                        <circle cx="9" cy="8" r="3" />
                        <circle cx="16.5" cy="9" r="2.3" />
                        <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
                        <path d="M15.5 14.3c2.4.4 4.3 2.4 4.3 5.7" />
                    </svg>
                );

            default:
                return null;
        }
    };

    return (
        <section className="w-full bg-[#F2EDE9] px-4  py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-18">
            <div className="mx-auto max-w-7xl">

                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">

                    {/* Left Content */}
                    <div data-aos="fade-right" className="text-left">
                        <h2 className="pb-6 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-[2.95rem]">
                            <span className="text-[#543D2E]">
                                {sandiData.headingPrefix}
                            </span>
                            <span className="text-[#821435]">
                                {sandiData.headingHighlight}
                            </span>
                        </h2>

                        <p className="max-w-xl pb-8 text-base leading-6 text-[#1D2939] sm:text-lg sm:leading-7">
                            {sandiData.description}
                        </p>

                        <div>
                            <Link
                                to='/about'
                                className="inline-flex items-center justify-center rounded-full bg-[#821435] px-7 py-3 text-sm font-semibold text-white shadow-md transition duration-300 hover:bg-[#611630] hover:shadow-lg sm:text-base"
                            >
                                {sandiData.buttonText}
                            </Link>
                        </div>
                    </div>

                    {/* Right Image */}
                    <div data-aos="fade-left" className=" pt-10 flex justify-center lg:justify-end">
                        <div className="w-full overflow-hidden border-4 border-[#D9C8C4]  rounded-3xl border border-[#E6D9D2] shadow-xl">
                            <img
                                src={sandiData.image}
                                alt="What is Sandi"
                                className="h-[260px] w-full object-cover sm:h-[320px] lg:h-[380px]"
                            />
                        </div>
                    </div>

                </div>

                <div className="mt-16 mb-4 grid grid-cols-1 gap-6 sm:mt-20 sm:mb-6 md:grid-cols-3 lg:gap-8">
                    {/* getting the nested data inside the ScandiDataobject in the  context api  */}
                    {sandiData.features.map((item) => (
                        <div
                            data-aos="zoom-in" data-aos-delay="200"
                            key={item.id}
                            className="relative flex min-h-[250px] flex-col items-center justify-center overflow-hidden rounded-2xl px-8 py-12 text-center shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:min-h-[270px] sm:px-10 sm:py-14"
                        >
                            {/* Background Image */}
                            <img
                                src={item.image}
                                alt={item.title}
                                className="absolute inset-0 h-full  w-full object-cover"
                            />

                            {/* Overlay (exact class you provided) */}
                            <div className="absolute inset-0 bg-gradient-to-b from-[#765F53]/85 via-[#6B2B1F]/55 to-[#7B1E3C]/65" />

                            {/* Content */}
                            <div className="relative z-10 flex flex-col items-center">
                                <div className="mb-4 text-white">
                                    {renderIcon(item.icon)}
                                </div>

                                <h3 className="pb-2 text-xl font-bold text-white sm:text-2xl">
                                    {item.title}
                                </h3>

                                <p className="max-w-xs pb-2 text-sm leading-7 text-white/90 sm:text-base">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default WhatIsSandi;