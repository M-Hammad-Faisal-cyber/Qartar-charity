import React, { useContext } from "react";
import { NavLink } from "react-router-dom";

import { AppDataContext } from "../../context/AppDataContext";

const PlatFormSandi = () => {
    const { platformSandiData } = useContext(AppDataContext);

    if (!platformSandiData) return null;

    const { stakeholders, sandi } = platformSandiData;

    // ---- Stakeholder card icons ----
    const renderStakeholderIcon = (icon) => {
        switch (icon) {
            case "donors":
                return (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-8 w-8"
                    >
                        <circle cx="9" cy="8" r="3.2" />
                        <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
                        <circle cx="16.5" cy="9" r="2.3" />
                        <path d="M15.5 14.3c2.4.4 4.3 2.4 4.3 5.7" />
                    </svg>
                );

            case "charities":
                return (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-8 w-8"
                    >
                        <path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" />
                        <path d="M16 9h2a2 2 0 0 1 2 2v10" />
                        <path d="M2 21h20" />
                        <path d="M8 7h4M8 11h4M8 15h4" />
                    </svg>
                );

            case "authority":
                return (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-8 w-8"
                    >
                        <path d="M12 2.5 4.5 5.5v6c0 4.5 3.2 8.6 7.5 10 4.3-1.4 7.5-5.5 7.5-10v-6L12 2.5Z" />
                        <path d="m9 12 2 2 4-4" />
                    </svg>
                );

            default:
                return null;
        }
    };

    return (
        <div className="w-full bg-[##FAFBFC]">

            {/* SECTION 1 — A PLATFORM FOR EVERYONE */}
            <section className="w-full px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
                <div className="mx-auto max-w-7xl">

                    {/* Top accent bar */}
                    <span className="mx-auto mb-2 block h-1 w-30 rounded-full bg-[#8A1538]" />

                    {/* Heading */}
                    <div data-aos="fade-up" className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
                        <h2 className="text-3xl  font-bold leading-normal sm:text-4xl lg:text-5xl">
                            <span className="text-[#1D2939]">
                                {stakeholders.headingPrefix}
                            </span>
                            <span className="text-[#8A1538]">
                                {stakeholders.headingHighlight}
                            </span>
                        </h2>

                        <p className="mx-auto mt-2 max-w-4xl text-md leading-7 text-gray-600 sm:text-lg sm:leading-8">
                            {stakeholders.subtitle}
                        </p>
                    </div>

                    {/* Cards Grid */}
                    <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3 lg:gap-8">

                        {stakeholders.cards.map((card) => (
                            <div
                                data-aos="fade-up"
                                key={card.id}
                                className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl sm:p-8"
                            >

                                {/* Decorative corner triangle */}
                                <svg
                                    viewBox="0 0 100 100"
                                    className="pointer-events-none absolute right-6 top-6 h-9 w-9 text-[#FCE8F0]"
                                    fill="currentColor"
                                    aria-hidden="true"
                                >
                                    <polygon points="50,15 88,85 12,85" />
                                </svg>

                                {/* Icon badge */}
                                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#FCE8F0] text-[#8A1538]">
                                    {renderStakeholderIcon(card.icon)}
                                </div>

                                {/* Title */}
                                <h3 className="mt-5 text-xl font-bold text-[#1D2939] sm:text-2xl">
                                    {card.title}
                                </h3>

                                {/* Description */}
                                <p className="mt-2.5 text-sm leading-6 text-gray-600 sm:text-base">
                                    {card.description}
                                </p>

                                {/* Bullets */}
                                <ul className="mt-5 space-y-3">
                                    {card.bullets.map((bullet, idx) => (
                                        <li
                                            data-aos="fade-right"
                                            data-aos-delay="200"
                                            key={idx}
                                            className="flex items-start gap-3"
                                        >
                                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FCE8F0] text-[#8A1538]">
                                                <svg
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2.6"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    className="h-3 w-3"
                                                >
                                                    <path d="m5 13 4 4L19 7" />
                                                </svg>
                                            </span>

                                            <span className="text-sm leading-6 text-gray-700 sm:text-[15px]">
                                                {bullet}
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                                {/* Button pushed to bottom */}
                                <div className="mt-auto pt-7">
                                    <NavLink
                                        to={card.buttonPath}
                                        className="flex w-full items-center justify-center rounded-lg bg-[#8A1538] px-5 py-3 text-sm font-semibold text-white shadow-md transition duration-300 hover:bg-[#6D0F2B] hover:shadow-lg sm:text-base"
                                    >
                                        {card.buttonText}
                                    </NavLink>
                                </div>

                            </div>
                        ))}

                    </div>

                </div>
            </section>

            {/* SECTION 2 — SEAMLESS SANDI INTEGRATION */}
            <section className="w-full px-4 pb-14 sm:px-6 sm:pb-16 lg:px-8 lg:pb-20">
                <div className="mx-auto max-w-7xl">

                    <div
                        className="overflow-hidden rounded-2xl px-6 py-10 text-white shadow-xl sm:px-10 sm:py-12 lg:px-14 lg:py-14"
                        style={{
                            backgroundColor: "#6D1B32",
                            backgroundImage:
                                "linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(135deg, #5B1529 0%, #7D1B3D 50%, #8A1538 100%)",
                            backgroundSize: "40px 40px, 40px 40px, 100% 100%",
                        }}
                    >

                        <div data-aos="fade-up" className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-12">

                            {/* LEFT — Text content */}
                            <div>

                                {/* Badge */}
                                <span data-aos="fade-in" className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur-sm">
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="h-4 w-4"
                                    >
                                        <path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2Z" />
                                    </svg>
                                    {sandi.badge}
                                </span>

                                {/* Heading */}
                                <h2 data-aos="fade-up" className="mt-4 text-xl font-bold leading-tight text-white sm:text-2xl lg:text-3xl">
                                    {sandi.heading}
                                </h2>

                                {/* Paragraph */}
                                <p data-aos="fade-up" className="mt-4 max-w-2xl text-sm leading-7 text-white/90 sm:text-base sm:leading-8">
                                    {sandi.description}
                                </p>

                                {/* Bullets */}
                                <ul className="mt-6 space-y-3.5">
                                    {sandi.bullets.map((bullet, idx) => (
                                        <li
                                            data-aos="fade-right"
                                            data-aos-delay="200"
                                            key={idx}
                                            className="flex items-start gap-3"
                                        >
                                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/15 text-white">
                                                <svg
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2.6"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    className="h-3 w-3"
                                                >
                                                    <path d="m5 13 4 4L19 7" />
                                                </svg>
                                            </span>

                                            <span className="text-sm text-white/95 sm:text-base">
                                                {bullet}
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                            </div>

                            {/* RIGHT — 100% glass card */}
                            <div className="flex justify-center pr-10 lg:justify-end">

                                <div className="w-full max-w-[280px] rounded-2xl border border-white/20 bg-white/10 p-6 text-center shadow-lg backdrop-blur-sm sm:p-8">

                                    {/* Value */}
                                    <span className="text-4xl font-extrabold leading-none text-white sm:text-5xl">
                                        {sandi.highlight.value}
                                    </span>

                                    {/* Title */}
                                    <h3 className="mt-2.5 text-base font-semibold text-white sm:text-lg">
                                        {sandi.highlight.title}
                                    </h3>

                                    {/* Subtitle */}
                                    <p className="mt-1.5 text-xs text-white/80 sm:text-sm">
                                        {sandi.highlight.subtitle}
                                    </p>

                                    {/* Progress bar */}
                                    <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-white/25">
                                        <div
                                            data-aos="fade-right"
                                            data-aos-delay="1200"
                                            data-aos-duration="900"
                                            className="h-full w-full rounded-full bg-white"
                                        />
                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>
            </section>

        </div>
    );
};

export default PlatFormSandi;