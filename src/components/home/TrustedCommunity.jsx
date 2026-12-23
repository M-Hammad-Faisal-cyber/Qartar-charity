import React, { useContext } from "react";

import { AppDataContext } from "../../context/AppDataContext";

const TrustedCommunity = () => {
    const { trustedCommunityData } = useContext(AppDataContext);

    if (!trustedCommunityData) return null;

    const { heading, subtitle, partnerships, impact, security, footer } =
        trustedCommunityData;

    // ---- Security & Trust icons ----
    const renderSecurityIcon = (icon) => {
        switch (icon) {
            case "shield-check":
                return (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4"
                    >
                        <path d="M12 2.5 4.5 5.5v6c0 4.5 3.2 8.6 7.5 10 4.3-1.4 7.5-5.5 7.5-10v-6L12 2.5Z" />
                        <path d="m9 12 2 2 4-4" />
                    </svg>
                );

            case "shield-verified":
                return (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4"
                    >
                        <path d="M12 2.5 4.5 5.5v6c0 4.5 3.2 8.6 7.5 10 4.3-1.4 7.5-5.5 7.5-10v-6L12 2.5Z" />
                        <path d="m9 12 2 2 4-4" />
                    </svg>
                );

            case "bolt":
                return (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4"
                    >
                        <path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2Z" />
                    </svg>
                );

            case "check":
                return (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4"
                    >
                        <path d="m5 13 4.5 4.5L19 7" />
                    </svg>
                );

            default:
                return null;
        }
    };

    return (
        <section className="w-full bg-[#F6F3F0] px-3 py-8 sm:px-4 sm:py-10 lg:px-6 lg:py-12">
            <div className="mx-auto max-w-[1360px]">

                {/*  HEADING*/}
                <div data-aos="fade-up" className="mx-auto mb-6 max-w-4xl text-center sm:mb-8">
                    <h2 className="text-xl font-bold leading-tight text-[#4A2E2B] sm:text-2xl lg:text-3xl">
                        {heading}
                    </h2>

                    <p className="mt-2.5 text-sm font-medium text-[#8A1538] sm:text-base">
                        {subtitle}
                    </p>
                </div>

                {/* THREE CARDS GRID */}
                <div className="grid grid-cols-1 gap-4 py-2 sm:py-3 md:grid-cols-3 lg:gap-5">

                    {/* CARD 1: Official Partnerships */}
                    <div data-aos="fade-up" className="flex min-h-[240px] h-full flex-col rounded-2xl bg-white p-5 text-center shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:min-h-[280px] sm:p-7">

                        <h3 className="text-base font-semibold text-gray-800 sm:text-lg">
                            {partnerships.title}
                        </h3>

                        <span data-aos="zoom-in" className="mx-auto mb-5 mt-2 block h-0.5 w-10 rounded-full bg-[#8A1538]" />

                        <div className="flex flex-1 items-center justify-center gap-4 sm:gap-6">

                            {partnerships.items.map((item, idx) => (
                                <React.Fragment key={item.id}>
                                    <div data-aos="zoom-in" data-aos-delay={400 + idx * 120} data-aos-duration="500" className="flex flex-col items-center pb-6">
                                        <div
                                            className={`flex h-[60px] w-[60px] items-center justify-center rounded-xl ${item.bg} shadow-md`}
                                        >
                                            <span className="text-xs font-semibold tracking-wide text-white">
                                                {item.short}
                                            </span>
                                        </div>

                                        <span className="mt-2.5 text-xs font-small text-gray-700 sm:text-sm">
                                            {item.label}
                                        </span>
                                    </div>

                                    {idx < partnerships.items.length - 1 && (
                                        <span className="h-14 w-px bg-gray-200" />
                                    )}
                                </React.Fragment>
                            ))}

                        </div>

                    </div>

                    {/* CARD 2: Our Impact  */}
                    <div
                        data-aos="fade-up"
                        className="flex min-h-[240px] h-full flex-col rounded-2xl bg-white p-5 text-center shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:min-h-[280px] sm:p-7"
                    >
                        <h3 className="text-base font-semibold text-gray-800 sm:text-lg">
                            {impact.title}
                        </h3>

                        <span
                            data-aos="zoom-in"
                            className="mx-auto mb-5 mt-2 block h-0.5 w-10 rounded-full bg-[#8A1538]"
                        />

                        <div className="grid flex-1 grid-cols-2 items-center gap-x-3 gap-y-4">
                            {impact.stats.map((stat, idx) => (
                                <div
                                    key={stat.id}
                                    data-aos="zoom-in"
                                    data-aos-delay={500 + idx * 120}
                                    data-aos-duration="1400"
                                    className="flex flex-col items-center pb-6"
                                >
                                    <span className="text-xl font-bold leading-none text-[#8A1538] sm:text-2xl">
                                        {stat.value}
                                    </span>

                                    <span className="mt-2 text-xs font-medium text-gray-700 sm:text-sm">
                                        {stat.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ---------- CARD 3: Security & Trust ---------- */}
                    <div
                        data-aos="fade-up"
                        data-aos-delay="200"
                        className="flex min-h-[240px] h-full flex-col rounded-2xl bg-white p-5 text-center shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:min-h-[280px] sm:p-7"
                    >
                        <h3 className="text-base font-semibold text-gray-800 sm:text-lg">
                            {security.title}
                        </h3>

                        <span
                            data-aos="zoom-in"
                            className="mx-auto mb-5 mt-2 block h-0.5 w-10 rounded-full bg-[#8A1538]"
                        />

                        <div className="grid flex-1 grid-cols-2 items-center gap-x-3 gap-y-4">
                            {security.items.map((item, idx) => (
                                <div
                                    key={item.id}
                                    data-aos="zoom-in"
                                    data-aos-delay={400 + idx * 120}
                                    data-aos-duration="500"
                                    className="flex flex-col items-center"
                                >
                                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-[#FAF7F4] text-[#8A1538]">
                                        {renderSecurityIcon(item.icon)}
                                    </div>

                                    <span className="mt-2 text-xs font-medium text-gray-700 sm:text-sm">
                                        {item.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>

                {/* BOTTOM COMPLIANCE BAR */}
                <div className="mt-6 border-t border-gray-300/70 pt-4">

                    <div data-aos="fade-right" className="flex flex-col items-center justify-between gap-3 sm:flex-row">

                        <div className="flex items-center gap-2">
                            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#8A1538] text-white">
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.6"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="h-2.5 w-2.5"
                                >
                                    <path d="m5 13 4 4L19 7" />
                                </svg>
                            </span>

                            <span className="text-xs font-medium text-gray-800 sm:text-sm">
                                {footer.complianceText}
                            </span>
                        </div>

                        <div  className="flex flex-wrap items-center justify-center gap-2.5">

                            {footer.badges.map((badge) => (
                                <div
                                    key={badge.id}
                                    className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-2.5 py-1 text-[11px] font-medium text-gray-700 sm:text-xs"
                                >
                                    {badge.type === "ssl" && (
                                        <span className="rounded bg-[#4A2E2B] px-1 py-0.5 text-[9px] font-bold leading-none text-white">
                                            SSL
                                        </span>
                                    )}

                                    {badge.label}
                                </div>
                            ))}

                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
};

export default TrustedCommunity;