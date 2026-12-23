import React, { useContext, useState } from "react";
import { AppDataContext } from "../../context/AppDataContext";

const OverSightCompliance = () => {
    const { oversightData = [] } = useContext(AppDataContext);
    const [activeIndex, setActiveIndex] = useState(0);

    const total = oversightData.length;
    if (total === 0) return null;

    const goPrev = () => setActiveIndex((i) => (i - 1 + total) % total);
    const goNext = () => setActiveIndex((i) => (i + 1) % total);
    const goTo = (index) => setActiveIndex(index);

    // ---- Slide icons (white) ----
    const renderIcon = (icon) => {
        switch (icon) {
            case "file-check":
                return (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-14 w-14"
                    >
                        <path d="M14 2.5H6.5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8L14 2.5Z" />
                        <path d="M14 2.5V8h5.5" />
                        <path d="m9 14.5 2 2 4-4" />
                    </svg>
                );

            case "scales":
                return (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-14 w-14"
                    >
                        <path d="M12 3v18" />
                        <path d="M7 21h10" />
                        <path d="M5 7h14" />
                        <path d="M5 7 2.5 13h5L5 7Z" />
                        <path d="M19 7l-2.5 6h5L19 7Z" />
                    </svg>
                );

            case "shield-check":
                return (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-14 w-14"
                    >
                        <path d="M12 2.5 4.5 5.5v6c0 4.5 3.2 8.6 7.5 10 4.3-1.4 7.5-5.5 7.5-10v-6L12 2.5Z" />
                        <path d="m9 12 2 2 4-4" />
                    </svg>
                );

            default:
                return null;
        }
    };

    // ---- Compute each slide's position class ----
    const getSlideInfo = (index) => {
        let offset = index - activeIndex;

        if (offset > total / 2) offset -= total;
        if (offset < -total / 2) offset += total;

        const abs = Math.abs(offset);

        if (abs === 0) {
            return {
                className: "oversight-slide-active",
                isActive: true,
                isSide: false,
            };
        }
        if (abs === 1) {
            return {
                className: offset < 0
                    ? "oversight-slide-left"
                    : "oversight-slide-right",
                isActive: false,
                isSide: true,
            };
        }
        return {
            className: offset < 0
                ? "oversight-slide-hidden-left"
                : "oversight-slide-hidden-right",
            isActive: false,
            isSide: false,
        };
    };

    return (
        <section className="w-full overflow-hidden bg-[#F9FAFB] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">

            {/* Heading */}
            <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
                <h2 data-aos="fade-down" className="text-3xl font-bold leading-tight text-[#8A1538] sm:text-4xl">
                    Oversight &amp; Compliance
                </h2>
            </div>

            {/* Carousel — full-width wrapper */}
            <div className="relative mx-auto max-w-7xl">

                {/* Left arrow */}
                <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous slide"
                    className="absolute left-2 top-1/2 z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#8A1538] text-white shadow-lg transition duration-300 hover:scale-105 hover:bg-[#6D0F2B] sm:left-6 sm:h-12 sm:w-12 lg:left-10"
                >
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                    >
                        <path d="M15 18l-6-6 6-6" />
                    </svg>
                </button>

                {/* Right arrow */}
                <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next slide"
                    className="absolute right-2 top-1/2 z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#8A1538] text-white shadow-lg transition duration-300 hover:scale-105 hover:bg-[#6D0F2B] sm:right-6 sm:h-12 sm:w-12 lg:right-10"
                >
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                    >
                        <path d="M9 6l6 6-6 6" />
                    </svg>
                </button>

                {/* Card — centered */}
                <div className="mx-auto max-w-3xl px-8 sm:px-12 lg:px-16">
                    <div className="relative aspect-video w-full">
                        {oversightData.map((item, index) => {
                            const { className, isSide } = getSlideInfo(index);

                            return (
                                <div
                                    key={item.id}
                                    onClick={() => isSide && goTo(index)}
                                    className={`oversight-slide ${className} absolute inset-0 overflow-hidden rounded-2xl shadow-xl ${
                                        isSide ? "cursor-pointer" : ""
                                    }`}
                                >
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="absolute inset-0 h-full w-full object-cover"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-b from-[#3B2A26]/65 via-[#5E2A35]/55 to-[#7B1E3C]/75" />

                                    <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center sm:px-10">
                                        <div className="mb-3 text-white">
                                            {renderIcon(item.icon)}
                                        </div>

                                        <h3 className="pb-2 text-2xl font-bold text-white sm:text-3xl">
                                            {item.title}
                                        </h3>

                                        <p className="max-w-lg text-sm leading-7 text-white/95 sm:text-base md:text-lg">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

            </div>

            {/* Caption below slider */}
            <div data-aos="fade-up"className="mx-auto mt-10 max-w-3xl text-center sm:mt-12">
                <p className="text-base text-gray-600 sm:text-lg">
                    Ensuring accountability, compliance, and trust at every step.
                </p>
            </div>

        </section>
    );
};

export default OverSightCompliance;