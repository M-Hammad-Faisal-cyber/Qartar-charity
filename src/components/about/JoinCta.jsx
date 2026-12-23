import React, { useContext } from "react";
import { Link } from "react-router-dom";

import { AppDataContext } from "../../context/AppDataContext";

const JoinCta = () => {
    const { ctaData } = useContext(AppDataContext);

    return (
        <section
            className="relative w-full overflow-hidden bg-fixed bg-center bg-cover bg-no-repeat px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
            style={{
                backgroundImage: `url(${ctaData.backgroundImage})`,
            }}
        >
            {/* Bright red overlay */}
            <div className="absolute inset-0 bg-[#C9100B]/70"></div>

            {/* Content */}
            <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">

                {/* Heading */}
                <h2 data-aos="fade-down" className="max-w-4xl text-2xl font-extrabold leading-snug text-white sm:text-3xl md:text-4xl">
                    {ctaData.title}
                </h2>

                {/* Subtitle */}
                <p data-aos="fade-up" data-aos-delay="200" className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-white/95 sm:mt-3 sm:text-base md:text-lg">
                    {ctaData.subtitle}
                </p>

                {/* Buttons */}
                <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">

                    {/* Primary — Donate Now */}
                    <Link
                        data-aos="fade-right"
                        data-aos-delay="200"
                        to="/donor"
                        className="inline-flex w-full items-center justify-center rounded-lg bg-white px-6 py-2.5 text-sm font-semibold text-[#8A1538] shadow-md transition duration-300 hover:bg-gray-100 hover:shadow-lg sm:w-auto sm:text-base"
                    >
                        {ctaData.primaryButton.text}
                    </Link>

                    {/* Secondary — Register as Charity */}
                    <Link
                        data-aos="fade-left"
                        data-aos-delay="200"
                        to="/contact"
                        className="inline-flex w-full items-center justify-center rounded-lg border-2 border-white/80 bg-transparent px-6 py-2.5 text-sm font-semibold text-white transition duration-300 hover:bg-white hover:text-[#8A1538] sm:w-auto sm:text-base"
                    >
                        {ctaData.secondaryButton.text}
                    </Link>

                </div>

            </div>
        </section>
    );
};

export default JoinCta;