import React, { useContext } from "react";

import { AppDataContext } from "../../context/AppDataContext";

const CampaignHero = () => {
    const { campaignHeroData } = useContext(AppDataContext);

    // ---- Hero icon ----
    const renderIcon = (icon) => {
        switch (icon) {
            case "handshake":
                return (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-14 w-14 sm:h-16 sm:w-16 lg:h-[72px] lg:w-[72px]"
                    >
                        <path d="m11 17 2 2a1 1 0 1 0 3-3" />
                        <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
                        <path d="m21 3 1 11h-2" />
                        <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
                        <path d="M3 4h8" />
                    </svg>
                );

            default:
                return null;
        }
    };

    return (
        <section className="relative w-full overflow-hidden">

            {/* Background Image */}
            <img
                src={campaignHeroData.backgroundImage}
                alt={campaignHeroData.title}
                className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Overlay — gradient #723D41 → #723A3B → #5E2A2C */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "linear-gradient(to right, rgba(114, 61, 65, 0.92) 0%, rgba(114, 58, 59, 0.90) 50%, rgba(94, 42, 44, 0.96) 100%)",
                }}
            />

            {/* Content */}
            <div className="relative z-10 mx-auto flex min-h-[460px] max-w-5xl flex-col items-center justify-center px-4 pb-8 pt-20 text-center sm:min-h-[540px] sm:px-6 sm:pb-10 sm:pt-24 lg:min-h-[620px] lg:px-8 lg:pb-12 lg:pt-28">

                {/* Icon */}
                {/* data-aos-once="false" (delay defaults to 0)  */}
                <div data-aos="zoom-in" data-aos-once="false" className="mb-1 text-white sm:mb-2">
                    {renderIcon(campaignHeroData.icon)}
                </div>

                {/* Heading */}
                <h1 data-aos="fade-down" data-aos-once="false" data-aos-delay="150" className="max-w-3xl pb-1 text-3xl font-extrabold leading-tight text-white sm:pb-2 sm:text-4xl lg:text-5xl">
                    {campaignHeroData.title}
                </h1>

                {/* Subtitle */}
                <p data-aos="fade-up" ddata-aos-once="false" data-aos-delay="300" className="mx-auto max-w-2xl text-base leading-7 text-white/95 sm:text-lg sm:leading-8 lg:max-w-3xl lg:text-xl">
                    {campaignHeroData.subtitle}
                </p>

            </div>
        </section>
    );
};

export default CampaignHero;