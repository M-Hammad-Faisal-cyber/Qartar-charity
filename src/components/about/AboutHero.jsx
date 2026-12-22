import React, { useContext } from "react";
import { Link } from "react-router-dom";

import { AppDataContext } from "../../context/AppDataContext";

const AboutHero = () => {
    const { aboutHeroData } = useContext(AppDataContext);

    return (
        <section className="relative w-full overflow-hidden">

            {/* Background Image */}
            <img
                src={aboutHeroData.backgroundImage}
                alt="About Qatar Charity"
                className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Warm Burgundy / Maroon Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#4A1C24]/80 via-[#7B1E3C]/70 to-[#4A1C24]/80" />

            {/* Content */}
            <div className="relative z-10 mx-auto flex min-h-[560px] max-w-6xl flex-col items-center justify-center px-4 pb-12 pt-28 text-center sm:min-h-[620px] sm:px-6 sm:pb-14 sm:pt-32 lg:min-h-[680px] lg:px-8 lg:pb-16 lg:pt-36">

                {/* Heading — two lines */}
                <h1 className="max-w-4xl text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
                    {aboutHeroData.titleLine1}
                    <br />
                    {aboutHeroData.titleLine2}
                </h1>

                {/* Subtitle */}
                <p className="mx-auto mt-4 max-w-2xl text-base font-normal text-white/95 sm:mt-5 sm:text-lg lg:text-xl">
                    {aboutHeroData.subtitle}
                </p>

                {/* Buttons */}
                <div className="mt-8 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row sm:gap-5">

                    {/* Primary — Donate Now */}
                    <Link
                        to="/donor"
                        className="inline-flex w-full items-center justify-center rounded-xl bg-[#A52655] px-8 py-3 text-base font-semibold text-white shadow-lg transition duration-300 hover:bg-[#85183F] hover:shadow-xl sm:w-auto"
                    >
                        {aboutHeroData.primaryButton.text}
                    </Link>

                    {/* Secondary — Our Campaigns */}
                    <Link
                        to="/campaigns"
                        className="inline-flex w-full items-center justify-center rounded-xl border-2 border-white/90 bg-transparent px-8 py-3 text-base font-semibold text-white transition duration-300 hover:bg-white hover:text-[#8A1538] sm:w-auto"
                    >
                        {aboutHeroData.secondaryButton.text}
                    </Link>

                </div>

                {/* Stats Row */}
                <div className="mt-12 grid w-full max-w-4xl grid-cols-2 gap-6 sm:mt-14 sm:gap-8 md:grid-cols-4 lg:mt-16">
                    {aboutHeroData.stats.map((stat) => (
                        <div
                            key={stat.id}
                            className="flex flex-col items-center text-center"
                        >
                            <span className="text-2xl font-extrabold leading-none text-white sm:text-3xl lg:text-4xl">
                                {stat.value}
                            </span>

                            <span className="mt-2 text-xs font-medium text-white/85 sm:text-sm">
                                {stat.label}
                            </span>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default AboutHero;