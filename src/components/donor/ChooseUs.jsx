
import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AppDataContext } from "../../context/AppDataContext";

const ChooseUs = () => {
    const { chooseusData , donorPageData } = useContext(AppDataContext);

    // Process icons
    const renderIcon = (icon) => {
        switch (icon) {
            case "donate":
                return (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        className="h-8 w-8"
                    >
                        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                    </svg>
                );

            case "allocation":
                return (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        className="h-8 w-8"
                    >
                        <circle cx="12" cy="12" r="9" />
                        <circle cx="12" cy="12" r="5" />
                        <circle cx="12" cy="12" r="1.5" />
                    </svg>
                );

            case "distribution":
                return (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        className="h-8 w-8"
                    >
                        <path d="M3 6h12v12H3z" />
                        <path d="M15 10h4l3 3v5h-7z" />
                        <circle cx="7.5" cy="19" r="1.5" />
                        <circle cx="18.5" cy="19" r="1.5" />
                    </svg>
                );

            case "impact":
                return (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        className="h-8 w-8"
                    >
                        <circle cx="12" cy="8" r="6" />
                        <path d="m8.5 13-1 9 4.5-3 4.5 3-1-9" />
                    </svg>
                );

            default:
                return null;
        }
    };

    return (
        <div className="w-full bg-gradient-to-b from-[#F9F9FB] via-[#FEF9FC] to-[#FDF4F9]">

            {/* Donation Transparency Section */}
            <section className="w-full bg-transparent px-4 py-12 sm:px-6 sm:py-14 lg:px-8">

                <div className="mx-auto max-w-7xl">

                    {/* Section Heading */}
                    <div data-aos="fade-up" className="mt-8 mb-10 text-center sm:mb-10">

                        <span className="inline-flex items-center gap-2 rounded-full bg-[#FCE8F0] px-3 py-2 text-lg font-light text-[#A52655]">
                            <span className="text-xl">♡</span>
                            {donorPageData.section5Badge }
                        </span>

                        <h2 className="mt-5 text-3xl font-bold leading-tight text-[#1D2939] sm:text-4xl">
                            {donorPageData.section5Heading}{" "}
                            <span className="text-[#A52655]">
                               {donorPageData.section5SubHeading}
                            </span>
                        </h2>

                        <p className="mx-auto mt-3 max-w-4xl text-lg leading-9 tracking-normal text-gray-600 sm:text-xl sm:leading-7">
                            {donorPageData.section5Description}
                        </p>
                    </div>

                    {/* Feature Cards */}
                    <div className="grid grid-cols-1 items-stretch gap-6 px-4 sm:grid-cols-2 sm:gap-7 sm:px-6 lg:grid-cols-4 lg:gap-8 lg:px-8">

                        {chooseusData.map((item) => (
                            <div
                                data-aos="zoom-out"
                                key={item.id}
                                className="flex h-full flex-col items-center rounded-2xl bg-white px-2 py-8 text-center shadow-md transition-all duration-400 hover:rotate-2 hover:shadow-lg sm:px-3 sm:py-9"
                            >
                                {/* Icon */}
                                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#A52655] text-white">
                                    {renderIcon(item.icon)}
                                </div>

                                {/* Title */}
                                <h3 className="mt-5 text-lg font-bold text-[#1D2939]">
                                    {item.title}
                                </h3>

                                {/* Description */}
                                <p className="mt-3 text-sm leading-6 text-gray-600 sm:text-base sm:leading-7">
                                    {item.description}
                                </p>
                            </div>
                        ))}

                    </div>

                    {/* Bottom Donation CTA */}
                    <div data-aos="zoom-in" className="mx-auto mt-14 flex max-w-3xl flex-col items-center justify-between gap-2 rounded-2xl bg-white px-5 py-7 shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl sm:flex-row sm:px-9 sm:py-6">
                        {/* Left Content */}
                        <div className="flex items-center gap-4">

                            {/* Heart Icon */}
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#FCE8F0] text-[#A52655]">
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    className="h-7 w-7"
                                >
                                    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
                                </svg>
                            </div>

                            {/* CTA Text */}
                            <div>
                                <h3 className="text-xl font-bold text-[#1D2939] sm:text-2xl">
                                    {donorPageData.lowerCardHeading}
                                </h3>

                                <p className="mt-1 text-sm text-gray-600 sm:text-base">
                                    {donorPageData.lowerCardDescription}
                                </p>
                            </div>

                        </div>

                        {/* Donate Button */}
                        <Link
                            to="/donate"
                            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#A52655] px-7 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#8F1F49] hover:shadow-lg sm:text-base"
                        >
                            {donorPageData.lowerCardBtn}

                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                className="h-4 w-4"
                            >
                                <path d="M5 12h14M13 6l6 6-6 6" />
                            </svg>
                        </Link>

                    </div>

                </div>

            </section>

        </div>
    );
};

export default ChooseUs;
