import React, { useContext } from "react";

import { AppDataContext } from "../../context/AppDataContext";

const HowItWorks = () => {
    // Getting campaign data from Context API
    const { campaignHowItWorksData, aboutCauseData } =
        useContext(AppDataContext);

    return (
        <div className="w-full">

            {/* ==========================================================
                SECTION 1 — HOW IT WORKS  (white background)
               ========================================================== */}
            <section className="w-full bg-[#FFFFFF] px-5 py-14 sm:px-8 sm:py-16 md:py-20 lg:px-12">
                <div className="mx-auto max-w-5xl">

                    {/* Section Heading */}
                    <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-14">
                        <h2 className="text-2xl font-bold leading-tight text-[#1D2939] sm:text-3xl">
                            How It Works
                        </h2>
                    </div>

                    {/* Step Cards */}
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">

                        {campaignHowItWorksData.map((item) => (
                            <div
                                key={item.id}
                                className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-gray-100 bg-[#F8F9FB] p-7 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md sm:p-9"
                            >

                                {/* Icon */}
                                <div className="mb-4 text-5xl">
                                    {item.icon}
                                </div>

                                {/* Card Title */}
                                <h3 className="text-lg font-semibold text-[#1D2939] sm:text-xl">
                                    {item.title}
                                </h3>

                                {/* Card Description */}
                                <p className="mt-2.5 text-sm leading-6 font-medium text-gray-600 sm:text-base sm:leading-6">
                                    {item.description}
                                </p>

                            </div>
                        ))}

                    </div>

                </div>
            </section>

            {/* ==========================================================
                SECTION 2 — ABOUT OUR CAUSE  (light gray background)
               ========================================================== */}
            <section className="w-full bg-[#F9FAFB] px-5 py-14 sm:px-8 sm:py-16 md:py-20 lg:px-12">
                <div className="mx-auto max-w-6xl">

                    <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 lg:gap-12">

                        {/* Left — Image (reduced height) */}
                        <div className="overflow-hidden rounded-2xl shadow-md">
                            <img
                                src={aboutCauseData.image}
                                alt={aboutCauseData.title}
                                className="h-[220px] w-full object-cover sm:h-[280px] lg:h-[330px]"
                            />
                        </div>

                        {/* Right — Text */}
                        <div>

                            {/* Heading */}
                            <h2 className="text-2xl font-bold leading-tight text-[#1D2939] sm:text-3xl">
                                {aboutCauseData.title}
                            </h2>

                            {/* Paragraphs */}
                            {aboutCauseData.paragraphs.map((paragraph, index) => (
                                <p
                                    key={index}
                                    className="mt-4 text-sm leading-7 text-gray-600 sm:mt-5 sm:text-base sm:leading-8"
                                >
                                    {paragraph}
                                </p>
                            ))}

                        </div>

                    </div>

                </div>
            </section>

        </div>
    );
};

export default HowItWorks;