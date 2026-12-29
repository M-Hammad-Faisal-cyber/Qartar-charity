// import React, { useContext, useState } from "react";

// import { AppDataContext } from "../../context/AppDataContext";

// const PlatFormOverview = () => {
//     const { transformingData, platformFeaturesData } =
//         useContext(AppDataContext);

//     const [activeCategory, setActiveCategory] = useState("All Features");

//     if (!transformingData || !platformFeaturesData) return null;

//     // Filter features by category
//     const filteredFeatures =
//         activeCategory === "All Features"
//             ? platformFeaturesData.features
//             : platformFeaturesData.features.filter(
//                   (item) => item.category === activeCategory
//               );

//     // ---- Feature outline icons (burgundy) ----
//     const renderFeatureIcon = (icon) => {
//         switch (icon) {
//             case "chart-bars":
//                 return (
//                     <svg
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="1.8"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         className="h-11 w-11 sm:h-12 sm:w-12"
//                     >
//                         <rect x="3" y="12" width="4" height="8" rx="1" />
//                         <rect x="10" y="8" width="4" height="12" rx="1" />
//                         <rect x="17" y="4" width="4" height="16" rx="1" />
//                     </svg>
//                 );

//             case "arrows":
//                 return (
//                     <svg
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="1.8"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         className="h-11 w-11 sm:h-12 sm:w-12"
//                     >
//                         <path d="M4 8h15l-3.5-3.5" />
//                         <path d="M20 16H5l3.5 3.5" />
//                     </svg>
//                 );

//             case "shield-check":
//                 return (
//                     <svg
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="1.8"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         className="h-11 w-11 sm:h-12 sm:w-12"
//                     >
//                         <path d="M12 2.5 4.5 5.5v6c0 4.5 3.2 8.6 7.5 10 4.3-1.4 7.5-5.5 7.5-10v-6L12 2.5Z" />
//                         <path d="m9 12 2 2 4-4" />
//                     </svg>
//                 );

//             case "phone":
//                 return (
//                     <svg
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="1.8"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         className="h-11 w-11 sm:h-12 sm:w-12"
//                     >
//                         <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
//                         <path d="M11 18h2" />
//                     </svg>
//                 );

//             case "file-chart":
//                 return (
//                     <svg
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="1.8"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         className="h-11 w-11 sm:h-12 sm:w-12"
//                     >
//                         <path d="M14 2.5H6.5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8L14 2.5Z" />
//                         <path d="M14 2.5V8h5.5" />
//                         <path d="M8 17v-3M12 17v-5M16 17v-2" />
//                     </svg>
//                 );

//             case "dashboard":
//                 return (
//                     <svg
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="1.8"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         className="h-11 w-11 sm:h-12 sm:w-12"
//                     >
//                         <rect x="3" y="3" width="18" height="18" rx="2.5" />
//                         <path d="M8 16v-4M12 16V8M16 16v-6" />
//                     </svg>
//                 );

//             case "credit-card":
//                 return (
//                     <svg
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="1.8"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         className="h-11 w-11 sm:h-12 sm:w-12"
//                     >
//                         <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
//                         <path d="M2.5 10h19" />
//                         <path d="M6 15h4" />
//                     </svg>
//                 );

//             default:
//                 return null;
//         }
//     };

//     return (
//         <div className="w-full mt-20">

//             {/* SECTION 1 — TRANSFORMING CHARITABLE GIVING */}
//             <section className="-mt-14 w-full bg-gradient-to-b from-[#F3E4E5] via-[#F6EFED] to-[#F8F5F2] px-4 pt-14 pb-10 sm:-mt-16 sm:px-6 sm:pt-16 sm:pb-12 lg:-mt-20 lg:px-8 lg:pt-20 lg:pb-14">
//                 <div className="mx-auto max-w-7xl">

//                     {/* Heading Block */}
//                     <div data-aos="fade-up" className="mx-auto max-w-6xl text-center">

//                         {/* Badge */}
//                         <span className="inline-flex items-center rounded-full bg-[#F8E2E6] px-4 py-1.5 text-xs font-semibold text-[#8A1538] sm:text-sm">
//                             {transformingData.badge}
//                         </span>

//                         {/* Heading — fits one line on desktop */}
//                         <h2 className="mx-auto mt-2 text-xl font-bold leading-tight text-[#1D2939] sm:text-2xl lg:text-3xl xl:text-5xl">
//                             {transformingData.heading}
//                         </h2>

//                         {/* Subtitle */}
//                         <p className="mx-auto mt-2 max-w-3xl text-lg leading-7 text-gray-600 sm:text-xl sm:leading-8">
//                             {transformingData.subtitle}
//                         </p>
//                     </div>

//                     {/* Stats Cards */}
//                     <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">

//                         {transformingData.stats.map((stat) => (
//                             <div
//                                 data-aos="fade-right"
//                                 data-aos-delay="200"
//                                 key={stat.id}
//                                 className="flex flex-col items-center rounded-2xl border border-gray-100 bg-white px-8 py-5 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
//                             >
//                                 <span className="text-3xl font-bold leading-none text-[#8A1538] sm:text-4xl">
//                                     {stat.value}
//                                 </span>

//                                 <span className="mt-2 text-sm font-bold text-[#1D2939] sm:text-base">
//                                     {stat.label}
//                                 </span>

//                                 <span className="mt-1 text-xs text-gray-500 sm:text-sm">
//                                     {stat.sublabel}
//                                 </span>
//                             </div>
//                         ))}

//                     </div>

//                 </div>
//             </section>

//             {/*  SECTION 2 — PLATFORM FEATURES  */}
//             <section className="w-full bg-[#F8F5F2] px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
//                 <div className="mx-auto max-w-7xl">

//                     {/* Heading */}
//                     <div data-aos="fade-down" className="mx-auto mb-6 max-w-3xl text-center sm:mb-10">
//                         <h2 className="text-xl font-bold leading-tight text-[#1D2939] sm:text-2xl lg:text-3xl">
//                             {platformFeaturesData.heading}
//                         </h2>

//                         <p className="mx-auto mt-2 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
//                             {platformFeaturesData.subtitle}
//                         </p>
//                     </div>

//                     {/* Category Filter Pills */}
//                     <div data-aos="zoom-in" className="mb-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
//                         {platformFeaturesData.categories.map((category) => {
//                             const isActive = activeCategory === category;

//                             return (
//                                 <button
//                                     key={category}
//                                     type="button"
//                                     onClick={() => setActiveCategory(category)}
//                                     className={`rounded-full px-4 py-1 text-xs font-semibold transition duration-300 sm:px-5 sm:py-2 sm:text-sm ${
//                                         isActive
//                                             ? "bg-[#8A1538] text-white shadow-md"
//                                             : "bg-white text-gray-700 shadow-sm hover:bg-gray-50 hover:shadow-md"
//                                     }`}
//                                 >
//                                     {category}
//                                 </button>
//                             );
//                         })}
//                     </div>

//                     {/* Features Grid */}
//                     <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">

//                         {filteredFeatures.map((feature) => (
//                             <div
//                                 data-aos="fade-up-right"
//                                 data-aos-delay="200"
//                                 key={feature.id}
//                                 className="flex flex-col items-center rounded-2xl border border-gray-100 bg-white px-6 py-4 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:px-7 py-5"
//                             >

//                                 {/* Icon */}
//                                 <div className="text-[#8A1538]">
//                                     {renderFeatureIcon(feature.icon)}
//                                 </div>

//                                 {/* Title */}
//                                 <h3 className="mt-4 text-lg font-bold text-[#1D2939]">
//                                     {feature.title}
//                                 </h3>

//                                 {/* Description */}
//                                 <p className="mt-2 text-sm leading-5 text-gray-600">
//                                     {feature.description}
//                                 </p>

//                             </div>
//                         ))}

//                     </div>

//                 </div>
//             </section>

//         </div>
//     );
// };

// export default PlatFormOverview;


import React, { useContext, useState } from "react";

import { AppDataContext } from "../../context/AppDataContext";

const PlatFormOverview = () => {
    const { transformingData, platformFeaturesData } =
        useContext(AppDataContext);

    // ✅ key, not label — stays stable across languages
    const [activeCategory, setActiveCategory] = useState("all");

    if (!transformingData || !platformFeaturesData) return null;

    // ✅ filter on categoryKey, compare to "all"
    const filteredFeatures =
        activeCategory === "all"
            ? platformFeaturesData.features
            : platformFeaturesData.features.filter(
                  (item) => item.categoryKey === activeCategory
              );

    // ---- Feature outline icons (burgundy) ----
    const renderFeatureIcon = (icon) => {
        switch (icon) {
            case "chart-bars":
                return (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-11 w-11 sm:h-12 sm:w-12"
                    >
                        <rect x="3" y="12" width="4" height="8" rx="1" />
                        <rect x="10" y="8" width="4" height="12" rx="1" />
                        <rect x="17" y="4" width="4" height="16" rx="1" />
                    </svg>
                );

            case "arrows":
                return (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-11 w-11 sm:h-12 sm:w-12"
                    >
                        <path d="M4 8h15l-3.5-3.5" />
                        <path d="M20 16H5l3.5 3.5" />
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
                        className="h-11 w-11 sm:h-12 sm:w-12"
                    >
                        <path d="M12 2.5 4.5 5.5v6c0 4.5 3.2 8.6 7.5 10 4.3-1.4 7.5-5.5 7.5-10v-6L12 2.5Z" />
                        <path d="m9 12 2 2 4-4" />
                    </svg>
                );

            case "phone":
                return (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-11 w-11 sm:h-12 sm:w-12"
                    >
                        <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
                        <path d="M11 18h2" />
                    </svg>
                );

            case "file-chart":
                return (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-11 w-11 sm:h-12 sm:w-12"
                    >
                        <path d="M14 2.5H6.5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8L14 2.5Z" />
                        <path d="M14 2.5V8h5.5" />
                        <path d="M8 17v-3M12 17v-5M16 17v-2" />
                    </svg>
                );

            case "dashboard":
                return (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-11 w-11 sm:h-12 sm:w-12"
                    >
                        <rect x="3" y="3" width="18" height="18" rx="2.5" />
                        <path d="M8 16v-4M12 16V8M16 16v-6" />
                    </svg>
                );

            case "credit-card":
                return (
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-11 w-11 sm:h-12 sm:w-12"
                    >
                        <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
                        <path d="M2.5 10h19" />
                        <path d="M6 15h4" />
                    </svg>
                );

            default:
                return null;
        }
    };

    return (
        <div className="w-full mt-20">

            {/* SECTION 1 — TRANSFORMING CHARITABLE GIVING */}
            <section className="-mt-14 w-full bg-gradient-to-b from-[#F3E4E5] via-[#F6EFED] to-[#F8F5F2] px-4 pt-14 pb-10 sm:-mt-16 sm:px-6 sm:pt-16 sm:pb-12 lg:-mt-20 lg:px-8 lg:pt-20 lg:pb-14">
                <div className="mx-auto max-w-7xl">

                    <div data-aos="fade-up" className="mx-auto max-w-6xl text-center">
                        <span className="inline-flex items-center rounded-full bg-[#F8E2E6] px-4 py-1.5 text-xs font-semibold text-[#8A1538] sm:text-sm">
                            {transformingData.badge}
                        </span>

                        <h2 className="mx-auto mt-2 text-xl font-bold leading-tight text-[#1D2939] sm:text-2xl lg:text-3xl xl:text-5xl">
                            {transformingData.heading}
                        </h2>

                        <p className="mx-auto mt-2 max-w-3xl text-lg leading-7 text-gray-600 sm:text-xl sm:leading-8">
                            {transformingData.subtitle}
                        </p>
                    </div>

                    <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                        {transformingData.stats.map((stat) => (
                            <div
                                data-aos="fade-right"
                                data-aos-delay="200"
                                key={stat.id}
                                className="flex flex-col items-center rounded-2xl border border-gray-100 bg-white px-8 py-5 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
                            >
                                <span className="text-3xl font-bold leading-none text-[#8A1538] sm:text-4xl">
                                    {stat.value}
                                </span>

                                <span className="mt-2 text-sm font-bold text-[#1D2939] sm:text-base">
                                    {stat.label}
                                </span>

                                <span className="mt-1 text-xs text-gray-500 sm:text-sm">
                                    {stat.sublabel}
                                </span>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* SECTION 2 — PLATFORM FEATURES */}
            <section className="w-full bg-[#F8F5F2] px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
                <div className="mx-auto max-w-7xl">

                    <div data-aos="fade-down" className="mx-auto mb-6 max-w-3xl text-center sm:mb-10">
                        <h2 className="text-xl font-bold leading-tight text-[#1D2939] sm:text-2xl lg:text-3xl">
                            {platformFeaturesData.heading}
                        </h2>

                        <p className="mx-auto mt-2 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
                            {platformFeaturesData.subtitle}
                        </p>
                    </div>

                    {/* Category Filter Pills — ✅ uses .key / .label */}
                    <div data-aos="zoom-in" className="mb-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                        {platformFeaturesData.categories.map((category) => {
                            const isActive = activeCategory === category.key;

                            return (
                                <button
                                    key={category.key}
                                    type="button"
                                    onClick={() => setActiveCategory(category.key)}
                                    className={`rounded-full px-4 py-1 text-xs font-semibold transition duration-300 sm:px-5 sm:py-2 sm:text-sm ${
                                        isActive
                                            ? "bg-[#8A1538] text-white shadow-md"
                                            : "bg-white text-gray-700 shadow-sm hover:bg-gray-50 hover:shadow-md"
                                    }`}
                                >
                                    {category.label}
                                </button>
                            );
                        })}
                    </div>

                    {/* Features Grid */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
                        {filteredFeatures.map((feature) => (
                            <div
                                data-aos="fade-up-right"
                                data-aos-delay="200"
                                key={feature.id}
                                className="flex flex-col items-center rounded-2xl border border-gray-100 bg-white px-6 py-4 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:px-7 py-5"
                            >
                                <div className="text-[#8A1538]">
                                    {renderFeatureIcon(feature.icon)}
                                </div>

                                <h3 className="mt-4 text-lg font-bold text-[#1D2939]">
                                    {feature.title}
                                </h3>

                                <p className="mt-2 text-sm leading-5 text-gray-600">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

        </div>
    );
};

export default PlatFormOverview;