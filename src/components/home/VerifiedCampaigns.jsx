import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { AppDataContext } from "../../context/AppDataContext";

const VerifiedCampaigns = () => {
    const { verifiedCampaignsData } = useContext(AppDataContext);
    const { t } = useTranslation("campaigns");

    if (!verifiedCampaignsData) return null;

    const { badge, heading, subtitle, footnote, cards, cta } =
        verifiedCampaignsData;

    // Use translated currency
    const formatQAR = (amount) => `${t("currency")} ${amount.toLocaleString("en-US")}`;

    return (
        <section className="w-full bg-[#FCFAF9] px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
            <div className="mx-auto max-w-7xl">

                {/* HEADER */}
                <div data-aos="fade-up" className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">

                    {/* Badge */}
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#FCE8F0] px-4 py-1.5 text-sm font-semibold text-[#8A1538]">
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-4 w-4"
                        >
                            <circle cx="9" cy="8" r="3" />
                            <circle cx="16.5" cy="9" r="2.3" />
                            <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
                            <path d="M15.5 14.3c2.4.4 4.3 2.4 4.3 5.7" />
                        </svg>
                        {badge}
                    </span>

                    {/* Heading */}
                    <h2 className="mt-3 text-2xl font-bold leading-relaxed text-[#4A2E2B] sm:text-3xl lg:text-4xl">
                        {heading}
                    </h2>

                    {/* Subtitle */}
                    <p className="mx-auto mt-2 max-w-4xl text-md leading-7 text-gray-600 sm:text-lg sm:leading-8">
                        {subtitle}
                    </p>
                </div>

                {/* CAMPAIGN CARDS */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">

                    {cards.map((item, idx) => {
                        const percent =
                            item.goal > 0
                                ? Math.min(
                                      Math.round((item.raised / item.goal) * 100),
                                      100
                                  )
                                : 0;

                        return (
                            <div
                                data-aos="zoom-in"
                                data-aos-delay={idx * 100}
                                key={item.id}
                                className="group flex h-full flex-col overflow-hidden rounded-2xl bg-[#FDF5F2] shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                            >

                                {/* Image + Badges */}
                                <div className="relative h-44 w-full shrink-0 overflow-hidden sm:h-48">

                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />

                                    {/* Category pill — RTL logical start */}
                                    <span
                                        className={`absolute start-4 top-4 rounded-full px-3 py-1 text-xs font-serif sm:text-sm ${item.categoryBg} ${item.categoryText}`}
                                    >
                                        {item.category}
                                    </span>

                                    {/* Verified check badge — RTL logical end */}
                                    <span className="absolute end-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-md">
                                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#8A1538] text-white">
                                            <svg
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="3.2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                className="h-3 w-3"
                                            >
                                                <path d="m5 13 4 4L19 7" />
                                            </svg>
                                        </span>
                                    </span>

                                </div>

                                {/* Body */}
                                <div className="flex flex-1 flex-col p-5 sm:p-6">

                                    {/* Organization */}
                                    <p className="text-xs font-medium text-gray-600 sm:text-sm">
                                        {item.org}
                                    </p>

                                    {/* Title */}
                                    <h3 className="mt-1 text-lg font-bold leading-snug text-[#4A2E2B] sm:text-xl">
                                        {item.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="mt-2.5 text-sm leading-6 text-gray-600 sm:text-base">
                                        {item.description}
                                    </p>

                                    {/* Progress block */}
                                    <div className="mt-5">

                                        {/* Percent + Raised amount */}
                                        <div className="flex items-center justify-between text-sm font-semibold text-[#4A2E2B] sm:text-base">
                                            <span>{t("funded", { percent })}</span>
                                            <span>{formatQAR(item.raised)}</span>
                                        </div>

                                        {/* Bar */}
                                        <div
                                            className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E8DEDA]"
                                            role="progressbar"
                                            aria-label={t("progress_aria", { title: item.title })}
                                            aria-valuenow={percent}
                                            aria-valuemin={0}
                                            aria-valuemax={100}
                                        >
                                            <div
                                                data-aos="fade-right"
                                                data-aos-delay="1000"
                                                data-aos-duration="900"
                                                className="h-full rounded-full bg-gradient-to-r from-[#8A1538] to-[#B13B4A]"
                                                style={{ width: `${percent}%` }}
                                            />
                                        </div>

                                        {/* Raised label + Goal */}
                                        <div className="mt-1.5 flex items-center justify-between text-xs text-gray-500 sm:text-sm">
                                            <span>{t("raised")}</span>
                                            <span>{t("goal")}: {formatQAR(item.goal)}</span>
                                        </div>

                                    </div>

                                    {/* Donate button + footnote */}
                                    <div className="mt-auto pt-5">

                                        <NavLink
                                            to={item.donatePath}
                                            className="flex w-full items-center justify-center rounded-lg bg-[#8A1538] px-5 py-3 text-sm font-semibold text-white shadow-md transition duration-300 hover:bg-[#6D0F2B] hover:shadow-lg sm:text-base"
                                        >
                                            {t("donate_now")}
                                        </NavLink>

                                        <div className="mt-3 flex items-center justify-center gap-2">
                                            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#FCE8F0]">
                                                <span className="flex h-3 w-3 items-center justify-center rounded-full bg-[#8A1538] text-white">
                                                    <svg
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="3.4"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        className="h-2 w-2"
                                                    >
                                                        <path d="m5 13 4 4L19 7" />
                                                    </svg>
                                                </span>
                                            </span>

                                            <span className="text-xs text-gray-600 sm:text-sm">
                                                {footnote}
                                            </span>
                                        </div>

                                    </div>

                                </div>

                            </div>
                        );
                    })}

                </div>

                {/* BOTTOM CTA  */}
                <div data-aos="fade-up" className="mt-10 flex flex-col items-center sm:mt-12">

                    <NavLink
                        to={cta.buttonPath}
                        className="inline-flex items-center justify-center rounded-lg border-2 border-[#8A1538] bg-white px-8 py-3 text-sm font-semibold text-[#8A1538] transition duration-300 hover:bg-[#8A1538] hover:text-white sm:text-base"
                    >
                        {cta.buttonText}
                    </NavLink>

                    <p className="mt-4 text-center text-xs text-gray-500 sm:text-sm">
                        {cta.disclaimer}
                    </p>

                </div>

            </div>
        </section>
    );
};

export default VerifiedCampaigns;