import React, { useContext, useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import AOS from "aos";

import { AppDataContext } from "../../context/AppDataContext";

const Faq = () => {
    const { faqData } = useContext(AppDataContext);

    // Active category tab
    const [activeCategory, setActiveCategory] = useState("general");

    // Open accordion IDs (allows multiple items open simultaneously)
    const [openIds, setOpenIds] = useState({ 1: true });

    // Re-scan AOS whenever the visible questions list changes
    useEffect(() => {
        AOS.refreshHard();
    }, [activeCategory]);

    if (!faqData) return null;

    const { heading, subtitle, categories, cta } = faqData;

    const currentCategory =
        categories.find((cat) => cat.id === activeCategory) || categories[0];

    const handleCategoryChange = (categoryId) => {
        setActiveCategory(categoryId);
        setOpenIds({});
    };

    const toggleQuestion = (id) => {
        setOpenIds((prev) => ({
            ...prev,
            [id]: !prev[id],
        }));
    };

    return (
        <section className="w-full bg-white px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            <div className="mx-auto max-w-6xl">

                {/* HEADER */}
                <div data-aos="fade-up" className="mx-auto mb-10 max-w3xl text-center sm:mb-12">

                    {/* Question Mark Icon */}
                    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#8A1538] to-[#A52655] shadow-md">
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-8 w-8 text-white"
                        >
                            <circle cx="12" cy="12" r="9" />
                            <path d="M9.5 9.5a2.5 2.5 0 1 1 4.2 1.8c-.7.6-1.7 1.1-1.7 2.2" />
                            <circle cx="12" cy="17" r="0.8" fill="currentColor" />
                        </svg>
                    </div>

                    <h2 className="text-3xl font-bold leading-normal text-[#1D2939] sm:text-4xl lg:text-5xl">
                        {heading}
                    </h2>

                    <p className="mx-auto mt-3 max-w-3xl text-lg leading-7 text-gray-600 sm:text-xl sm:leading-8">
                        {subtitle}
                    </p>
                </div>

                {/* CATEGORY TABS */}
                <div
                    data-aos="fade-up"
                    data-aos-delay="150"
                    className="mb-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
                >
                    {categories.map((cat) => {
                        const isActive = cat.id === activeCategory;

                        return (
                            <button
                                key={cat.id}
                                type="button"
                                onClick={() => handleCategoryChange(cat.id)}
                                className={`inline-flex items-center gap-2.5 rounded-xl px-5 py-3 text-sm font-semibold transition duration-300 sm:px-6 sm:py-3.5 sm:text-base ${
                                    isActive
                                        ? "bg-gradient-to-r from-[#8A1538] to-[#A52655] text-white shadow-md"
                                        : "border border-gray-100 bg-white text-[#1D2939] shadow-sm hover:shadow-md"
                                }`}
                            >
                                <span className="text-lg leading-none">
                                    {cat.icon}
                                </span>
                                {cat.label}
                            </button>
                        );
                    })}
                </div>

                {/* ACCORDION CONTAINER */}
                <div
                    data-aos="fade-up"
                    data-aos-delay="300"
                    className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-md"
                >
                    <div className="divide-y divide-gray-100">
                        {currentCategory.questions.map((item) => {
                            const isOpen = !!openIds[item.id];

                            return (
                                <div
                                    key={item.id}
                                    className={`transition-colors duration-200 ${
                                        isOpen ? "bg-[#F8F9FB]" : "bg-white"
                                    }`}
                                >
                                    <button
                                        type="button"
                                        onClick={() => toggleQuestion(item.id)}
                                        aria-expanded={isOpen}
                                        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left sm:px-8 sm:py-6"
                                    >
                                        <span
                                            className={`text-base font-bold leading-snug transition-colors sm:text-lg ${
                                                isOpen
                                                    ? "text-[#8A1538]"
                                                    : "text-[#1D2939]"
                                            }`}
                                        >
                                            {item.question}
                                        </span>

                                        <span
                                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                                                isOpen
                                                    ? "bg-[#8A1538] text-white"
                                                    : "bg-gray-100 text-gray-600"
                                            }`}
                                        >
                                            <svg
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2.2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                className={`h-4 w-4 transition-transform duration-300 ${
                                                    isOpen ? "rotate-180" : ""
                                                }`}
                                            >
                                                <path d="m6 9 6 6 6-6" />
                                            </svg>
                                        </span>
                                    </button>

                                    {isOpen && (
                                        <div className="px-6 pb-6 sm:px-8 sm:pb-7">
                                            <p className="text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                                                {item.answer}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* BOTTOM CTA BANNER */}
                <div
                    data-aos="fade-up"
                    data-aos-delay="450"
                    className="mx-auto mt-12 max-w-6xl sm:mt-14"
                >
                    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#8A1538] via-[#9E2147] to-[#B32D5B] px-6 py-10 text-center text-white shadow-lg sm:px-10 sm:py-12">
                        <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-white/10" />
                        <div className="pointer-events-none absolute -bottom-8 -left-8 h-24 w-24 rounded-full bg-white/10" />

                        <div className="relative z-10">
                            <h2 className="text-2xl font-bold leading-tight text-white sm:text-3xl">
                                {cta.heading}
                            </h2>

                            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-white/90 sm:text-base sm:leading-8">
                                {cta.subtitle}
                            </p>

                            <div className="mt-7 flex justify-center">
                                <NavLink
                                    to={cta.buttonPath}
                                    className="inline-flex items-center justify-center rounded-lg bg-white px-7 py-3 text-sm font-semibold text-[#8A1538] shadow-md transition duration-300 hover:bg-gray-50 hover:shadow-lg sm:text-base"
                                >
                                    {cta.buttonText}
                                </NavLink>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Faq;