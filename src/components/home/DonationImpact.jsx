import React, { useContext } from "react";
import { Link } from "react-router-dom";

import { AppDataContext } from "../../context/AppDataContext";

const DonationImpact = () => {
    const { donationImpactData } = useContext(AppDataContext);

    if (!donationImpactData) return null;

    const { badge, heading, subtitle, steps, transparency, cta } =
        donationImpactData;

    // ---- Step icons (white) ----
    const renderStepIcon = (icon) => {
        switch (icon) {
            case "search":
                return (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-9 w-9 sm:h-10 sm:w-10"
                    >
                        <circle cx="11" cy="11" r="7" />
                        <path d="m20 20-3.5-3.5" />
                    </svg>
                );

            case "card":
                return (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-9 w-9 sm:h-10 sm:w-10"
                    >
                        <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
                        <path d="M2.5 10h19" />
                        <path d="M6 15h4" />
                    </svg>
                );

            case "shield-check":
                return (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-9 w-9 sm:h-10 sm:w-10"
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
        <section className="w-full bg-[#FCFAF9] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            <div className="mx-auto max-w-7xl">

                {/*  SECTION 1 — HEADING + 3 STEPS*/}
                <div data-aos="fade-up" className="mx-auto mb-12 max-w-3xl text-center sm:mb-14">

                    {/* Badge */}
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#FCE8F0] px-4 py-1.5 text-sm font-semibold text-[#8A1538]">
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
                        {badge}
                    </span>

                    {/* Heading */}
                    <h2 className="mt-5 text-2xl font-bold leading-normal text-[#4A2E2B] sm:text-3xl lg:text-4xl">
                        {heading}
                    </h2>

                    {/* Subtitle */}
                    <p className="mx-auto mt-2 max-w-3xl text-md leading-7 text-gray-600 sm:text-lg sm:leading-8">
                        {subtitle}
                    </p>
                </div>

                {/* Steps Grid */}
                <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8 lg:gap-12">

                    {steps.map((step) => (
                        <div
                            data-aos="fade-up"
                            key={step.id}
                            className="flex flex-col items-center text-center"
                        >

                            {/* Icon Box + Number Badge */}
                            <div className="relative">
                                <div data-aos="zoom-in" 
                                    className={`flex h-16 w-16 items-center justify-center rounded-2xl ${step.bg} text-white shadow-md sm:h-20 sm:w-20`}
                                >
                                    {renderStepIcon(step.icon)}
                                </div>

                                {/* Number badge */}
                                <span data-aos="flip-left" className="absolute -left-3 -top-3 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#8A1538] bg-white text-sm font-bold text-[#8A1538] shadow-sm">
                                    {step.number}
                                </span>
                            </div>

                            {/* Title */}
                            <h3 className="mt-5 text-lg font-semibold text-[#4A2E2B] sm:text-xl">
                                {step.title}
                            </h3>

                            {/* Description */}
                            <p className="mt-2 max-w-sm text-sm leading-6 text-gray-600 sm:text-base sm:leading-7">
                                {step.description}
                            </p>

                        </div>
                    ))}

                </div>

                {/* SECTION 2 — COMPLETE TRANSPARENCY CARD */}
                <div className="-mx-0 mt-10 border-amber-200 rounded-2xl bg-white p-5 shadow-md sm:-mx-2 sm:mt-12 sm:p-8 lg:-mx-4 lg:p-10">

                    <div data-aos="fade-up" className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[1.7fr_1fr] lg:gap-9">

                        {/* Left — Text + Bullets */}
                        <div data-aos="fade-up" data-aos-delay="200" >

                            <h3 className="text-2xl font-bold leading-tight text-[#4A2E2B] sm:text-3xl">
                                {transparency.title}
                            </h3>

                            <p className="mt-3 text-sm leading-6 text-gray-600 sm:text-base sm:leading-7">
                                {transparency.description}
                            </p>

                            {/* Bullet list */}
                            <ul className="mt-4 space-y-2.5">

                                {transparency.bullets.map((bullet, idx) => (
                                    <li
                                        data-aos="fade-right" data-aos-delay="400"
                                        key={idx}
                                        className="flex items-start gap-2.5"
                                    >
                                        {/* Halo + check */}
                                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FCE8F0]">
                                            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#8A1538] text-white">
                                                <svg
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="3"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    className="h-2.5 w-2.5"
                                                >
                                                    <path d="m5 13 4 4L19 7" />
                                                </svg>
                                            </span>
                                        </span>

                                        <span className="text-sm leading-6 text-gray-700 sm:text-base sm:leading-7">
                                            {bullet}
                                        </span>
                                    </li>
                                ))}

                            </ul>

                        </div>

                        {/* Right — 100% Highlight Card */}
                        <div data-aos="fade-up" data-aos-delay="200" className="flex justify-center lg:justify-end pr-6">

                            <div className="flex h-full min-h-[260px] w-full max-w-[280px] flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-[#7B1E3C] via-[#6B2034] to-[#4A2E2B] p-8 text-center text-white shadow-lg">

                                <span className="text-4xl font-extrabold leading-none sm:text-5xl">
                                    {transparency.highlightCard.value}
                                </span>

                                <span className="mt-3 text-base font-semibold leading-snug sm:text-lg">
                                    {transparency.highlightCard.title}
                                </span>

                                <span className="mt-2 text-xs text-white/80 sm:text-sm">
                                    {transparency.highlightCard.subtitle}
                                </span>

                            </div>

                        </div>

                    </div>

                </div>

                {/* ==========================================================
                    SECTION 3 — CTA BUTTON + DISCLAIMER
                   ========================================================== */}
                <div className="mt-10 flex flex-col items-center sm:mt-12">

                    <Link
                        to={cta.buttonPath}
                        className="inline-flex items-center justify-center rounded-lg bg-[#8A1538] px-8 py-3 text-sm font-semibold text-white shadow-md transition duration-300 hover:bg-[#6D0F2B] hover:shadow-lg sm:text-base"
                    >
                        {cta.buttonText}
                    </Link>

                    <p className="mt-4 text-center text-xs text-gray-600 sm:text-sm">
                        {cta.disclaimer}
                    </p>

                </div>

            </div>
        </section>
    );
};

export default DonationImpact;