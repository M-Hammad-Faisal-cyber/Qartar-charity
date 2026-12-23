import React, { useContext } from "react";
import { AppDataContext } from "../../context/AppDataContext";

const MissionVision = () => {
    const { missionVisionData, howItWorksData } = useContext(AppDataContext);

    // ---- Values card icons (white) ----
    const renderValueIcon = (icon) => {
        switch (icon) {
            case "target":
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
                        <circle cx="12" cy="12" r="9" />
                        <circle cx="12" cy="12" r="5.5" />
                        <circle cx="12" cy="12" r="2" />
                    </svg>
                );

            case "eye":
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
                        <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
                        <circle cx="12" cy="12" r="3" />
                    </svg>
                );

            case "lightbulb":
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
                        <path d="M9 18h6" />
                        <path d="M10 21h4" />
                        <path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1.1 1.3 1.1 2.2h5c0-.9.5-1.7 1.1-2.2A6 6 0 0 0 12 3Z" />
                    </svg>
                );

            default:
                return null;
        }
    };

    // ---- How It Works step icons (burgundy) ----
    const renderStepIcon = (icon) => {
        switch (icon) {
            case "donor":
                return (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-9 w-9"
                    >
                        <circle cx="9" cy="8" r="3" />
                        <circle cx="16.5" cy="9" r="2.3" />
                        <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
                        <path d="M15.5 14.3c2.4.4 4.3 2.4 4.3 5.7" />
                    </svg>
                );

            case "charity":
                return (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-9 w-9"
                    >
                        <path d="M19.5 12.6 12 20l-7.5-7.4A4.6 4.6 0 0 1 12 6.3a4.6 4.6 0 0 1 7.5 6.3Z" />
                        <path d="M9 12.2 11 11l1.6 1.3L14 11l1.5 1.2" />
                    </svg>
                );

            case "sandi-sync":
                return (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-9 w-9"
                    >
                        <path d="M12 2.5 4.5 5.5v6c0 4.5 3.2 8.6 7.5 10 4.3-1.4 7.5-5.5 7.5-10v-6L12 2.5Z" />
                        <path d="m9 12 2 2 4-4" />
                    </svg>
                );

            case "raca":
                return (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-9 w-9"
                    >
                        <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
                        <circle cx="12" cy="12" r="3" />
                    </svg>
                );

            default:
                return null;
        }
    };

    return (
        <div className="w-full">

            <section className="w-full bg-[#F9FAFB] px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
                <div className="mx-auto max-w-7xl">

                    {/* Heading */}
                    <div data-aos="fade-up" className="mb-10 text-center">
                        <h2 className="pb-3 text-4xl font-bold leading-tight text-[#8A1538] sm:text-5xl">
                            {missionVisionData.heading}
                        </h2>

                        <p className="mx-auto max-w-3xl text-base leading-8 text-gray-600 sm:text-lg">
                            {missionVisionData.subtitle}
                        </p>
                    </div>

                    {/* Mission & Vision — 2 white cards */}
                    <div data-aos="fade-up" data-aos-delay="300" className="max-w-5xl mx-auto grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-12">
                        {missionVisionData.missionVisionCards.map((item) => (
                            <div
                                key={item.id}
                                className="rounded-2xl bg-white p-6 text-left shadow-md transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl sm:p-8"
                            >
                                <h3 className="pb-3 text-xl font-bold text-[#8A1538] sm:text-2xl">
                                    {item.title}
                                </h3>

                                <p className="text-sm leading-5 text-gray-600 sm:text-base sm:leading-6">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Values — 3 gradient cards */}
                    <div className=" mx-auto max-w-6xl  mt-14 mb-12 grid grid-cols-1 gap-8 md:grid-cols-3 lg:mt-18 lg:mb-16 lg:gap-10">
                        {missionVisionData.values.map((item) => (
                            <div
                                data-aos="fade-up" data-aos-delay="300"
                                key={item.id}
                                className={`flex min-h-[240px] flex-col items-center justify-center rounded-2xl bg-gradient-to-br ${item.gradient} px-6 py-8 text-center shadow-md transition duration-600 hover:-translate-y-2 hover:shadow-2xl sm:px-8`}
                            >
                                <div className="animate_float mb-4 text-white">
                                    {renderValueIcon(item.icon)}
                                </div>

                                <h3 className="pb-2 text-xl font-bold text-white sm:text-2xl">
                                    {item.title}
                                </h3>

                                <p className="max-w-xs text-sm leading-7 text-white/90 sm:text-base">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            <section className="w-full bg-[#F9FAFB] px-4 py-16 sm:px-6 sm:py-18 lg:px-8 lg:py-22">
                <div className="mx-auto max-w-7xl">

                    {/* Heading */}
                    <div className="mb-14 text-center sm:mb-16">
                        <h2 data-aos="fade-down" className="text-3xl font-bold leading-tight text-[#8A1538] sm:text-4xl">
                            {howItWorksData.heading}
                        </h2>
                    </div>

                    {/* Steps */}
                    <div className="mx-auto max-w-6xl grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                        {howItWorksData.steps.map((item) => (
                            <div
                                data-aos="zoom-in" data-aos-delay="200"
                                key={item.id}
                                className="flex flex-col items-center text-center"
                            >
                                {/* Circular icon badge */}
                                <div className="flex h-21 w-21 items-center justify-center rounded-full border-4 border-[#8A1538] bg-[#FCE8F0] text-[#7B1E3C] shadow-sm">
                                    {renderStepIcon(item.icon)}
                                </div>

                                {/* Title */}
                                <h3 className="mt-5 pb-2 text-lg font-semibold text-[#1D2939] sm:text-xl">
                                    {item.title}
                                </h3>

                                {/* Description */}
                                <p className="max-w-xs text-mmd leading-6 text-gray-600">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

        </div>
    );
};

export default MissionVision;