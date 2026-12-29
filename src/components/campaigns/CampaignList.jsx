// import React, { useContext } from "react";

// import { AppDataContext } from "../../context/AppDataContext";

// const CampaignsList = () => {
//     const { camcampaignsData = [] } = useContext(AppDataContext);

//     // Format QAR currency
//     const formatQAR = (amount) => {
//         return `QAR ${amount.toLocaleString("en-US")}`;
//     };

//     return (
//         <section className="w-full bg-[#F7F0EA] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
//             <div className="mx-auto max-w-7xl">

//                 {/* Section Heading */}
//                 <div className="mb-10 text-center sm:mb-12">
//                     <h2 data-aos="zoom-out" className="text-3xl font-bold leading-tight text-[#4A2E2B] sm:text-4xl">
//                         Active Campaigns
//                     </h2>
//                 </div>

//                 {/* Campaigns Grid */}
//                 <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">

//                     {camcampaignsData.map((item) => {
//                         const progress =
//                             item.goal > 0
//                                 ? Math.min((item.raised / item.goal) * 100, 100)
//                                 : 0;

//                         return (
//                             /* AOS lives on this outer wrapper — keeps AOS's inline transition styles away from the card */
//                             <div key={item.id} data-aos="fade-up" data-aos-delay="200">

//                                 {/* Card — no AOS attributes → hover transition fully controlled by Tailwind */}
//                                 <div className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-md transition-[transform,box-shadow] duration-300 ease-out will-change-transform hover:-translate-y-2 hover:scale-[1.03] hover:shadow-xl">

//                                     {/* Image + Category Badge */}
//                                     <div className="relative h-48 w-full shrink-0 overflow-hidden sm:h-52">
//                                         <img
//                                             src={item.image}
//                                             alt={item.title}
//                                             className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
//                                         />

//                                         <span className="absolute right-4 top-4 rounded-full bg-[#7B1E3C] px-3.5 py-1 text-xs font-semibold text-white shadow-sm sm:text-sm">
//                                             {item.category}
//                                         </span>
//                                     </div>

//                                     {/* Content */}
//                                     <div className="flex flex-1 flex-col p-5 sm:p-6">

//                                         {/* Title */}
//                                         <h3 className="text-xl font-bold leading-snug text-[#7B1E3C] sm:text-2xl">
//                                             {item.title}
//                                         </h3>

//                                         {/* Description */}
//                                         <p className="mt-2.5 text-sm leading-6 text-gray-600 sm:text-base">
//                                             {item.description}
//                                         </p>

//                                         {/* Meta Details */}
//                                         <div className="mt-4 space-y-2.5 text-sm text-gray-700 sm:text-base">

//                                             {/* Goal */}
//                                             <div className="flex items-center gap-2.5">
//                                                 <svg
//                                                     viewBox="0 0 24 24"
//                                                     fill="none"
//                                                     stroke="currentColor"
//                                                     strokeWidth="1.8"
//                                                     strokeLinecap="round"
//                                                     strokeLinejoin="round"
//                                                     className="h-5 w-5 shrink-0 text-[#7B1E3C]"
//                                                 >
//                                                     <circle cx="12" cy="12" r="9" />
//                                                     <circle cx="12" cy="12" r="5" />
//                                                     <circle cx="12" cy="12" r="1.5" fill="currentColor" />
//                                                 </svg>
//                                                 <span>Goal: {formatQAR(item.goal)}</span>
//                                             </div>

//                                             {/* Raised */}
//                                             <div className="flex items-center gap-2.5">
//                                                 <svg
//                                                     viewBox="0 0 24 24"
//                                                     fill="none"
//                                                     className="h-5 w-5 shrink-0"
//                                                 >
//                                                     <circle cx="12" cy="12" r="10" fill="#08BF65" />
//                                                     <path
//                                                         d="m8.5 12.5 2.3 2.3 4.7-5"
//                                                         stroke="#ffffff"
//                                                         strokeWidth="2"
//                                                         strokeLinecap="round"
//                                                         strokeLinejoin="round"
//                                                     />
//                                                 </svg>
//                                                 <span>Raised: {formatQAR(item.raised)}</span>
//                                             </div>

//                                             {/* Date Range */}
//                                             <div className="flex items-center gap-2.5">
//                                                 <svg
//                                                     viewBox="0 0 24 24"
//                                                     fill="none"
//                                                     stroke="currentColor"
//                                                     strokeWidth="1.8"
//                                                     strokeLinecap="round"
//                                                     strokeLinejoin="round"
//                                                     className="h-5 w-5 shrink-0 text-gray-700"
//                                                 >
//                                                     <rect x="3" y="4" width="18" height="17" rx="2" />
//                                                     <path d="M16 2v4M8 2v4M3 9h18" />
//                                                 </svg>
//                                                 <span>
//                                                     {item.startDate} → {item.endDate}
//                                                 </span>
//                                             </div>

//                                         </div>

//                                         {/* Progress Bar + Percentage */}
//                                         <div className="mt-auto pt-5">

//                                             <div
//                                                 className="h-2.5 w-full overflow-hidden rounded-full bg-gray-200"
//                                                 role="progressbar"
//                                                 aria-label={`${item.title} funding progress`}
//                                                 aria-valuenow={Math.round(progress)}
//                                                 aria-valuemin={0}
//                                                 aria-valuemax={100}
//                                             >
//                                                 <div
//                                                     data-aos="fade-right"
//                                                     data-aos-delay="1200"
//                                                     data-aos-duration="900"
//                                                     className="h-full rounded-full bg-gradient-to-r from-[#7B1E3C] to-[#A52655]"
//                                                     style={{ width: `${progress}%` }}
//                                                 />
//                                             </div>

//                                             <p className="mt-2 text-right text-xs font-medium text-gray-600 sm:text-sm">
//                                                 {progress.toFixed(1)}% funded
//                                             </p>

//                                         </div>

//                                     </div>

//                                 </div>

//                             </div>
//                         );
//                     })}

//                 </div>

//             </div>
//         </section>
//     );
// };

// export default CampaignsList;



import React, { useContext } from "react";
import { useTranslation } from "react-i18next";
import { AppDataContext } from "../../context/AppDataContext";

const CampaignsList = () => {
  const { camcampaignsData = [] } = useContext(AppDataContext);
  const { t, i18n } = useTranslation("campaigns");

  const isArabic = (i18n.resolvedLanguage || i18n.language || "en").startsWith("ar");

  // Format currency based on language
  const formatQAR = (amount) => {
    const num = amount.toLocaleString("en-US");
    return `${t("currency")} ${num}`;
  };

  return (
    <section className="w-full bg-[#F7F0EA] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-10 text-center sm:mb-12">
          <h2
            data-aos="zoom-out"
            className="text-3xl font-bold leading-tight text-[#4A2E2B] sm:text-4xl"
          >
            {t("heading")}
          </h2>
        </div>

        {/* Campaigns Grid */}
        <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {camcampaignsData.map((item) => {
            const progress =
              item.goal > 0 ? Math.min((item.raised / item.goal) * 100, 100) : 0;

            return (
              <div key={item.id} data-aos="fade-up" data-aos-delay="200">
                <div className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-md transition-[transform,box-shadow] duration-300 ease-out will-change-transform hover:-translate-y-2 hover:scale-[1.03] hover:shadow-xl">
                  {/* Image + Category Badge */}
                  <div className="relative h-48 w-full shrink-0 overflow-hidden sm:h-52">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                    />
                    <span className="absolute end-4 top-4 rounded-full bg-[#7B1E3C] px-3.5 py-1 text-xs font-semibold text-white shadow-sm sm:text-sm">
                      {item.category}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    {/* Title */}
                    <h3 className="text-xl font-bold leading-snug text-[#7B1E3C] sm:text-2xl">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="mt-2.5 text-sm leading-6 text-gray-600 sm:text-base">
                      {item.description}
                    </p>

                    {/* Meta Details */}
                    <div className="mt-4 space-y-2.5 text-sm text-gray-700 sm:text-base">
                      {/* Goal */}
                      <div className="flex items-center gap-2.5">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-5 w-5 shrink-0 text-[#7B1E3C]"
                        >
                          <circle cx="12" cy="12" r="9" />
                          <circle cx="12" cy="12" r="5" />
                          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
                        </svg>
                        <span>
                          {t("goal")}: {formatQAR(item.goal)}
                        </span>
                      </div>

                      {/* Raised */}
                      <div className="flex items-center gap-2.5">
                        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0">
                          <circle cx="12" cy="12" r="10" fill="#08BF65" />
                          <path
                            d="m8.5 12.5 2.3 2.3 4.7-5"
                            stroke="#ffffff"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span>
                          {t("raised")}: {formatQAR(item.raised)}
                        </span>
                      </div>

                      {/* Date Range */}
                      <div className="flex items-center gap-2.5">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-5 w-5 shrink-0 text-gray-700"
                        >
                          <rect x="3" y="4" width="18" height="17" rx="2" />
                          <path d="M16 2v4M8 2v4M3 9h18" />
                        </svg>
                        <span className="inline-flex items-center gap-1.5">
                          {item.startDate}
                          <span className="inline-block rtl:rotate-180">→</span>
                          {item.endDate}
                        </span>
                      </div>
                    </div>

                    {/* Progress Bar + Percentage */}
                    <div className="mt-auto pt-5">
                      <div
                        className="h-2.5 w-full overflow-hidden rounded-full bg-gray-200"
                        role="progressbar"
                        aria-label={t("progress_aria", { title: item.title })}
                        aria-valuenow={Math.round(progress)}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      >
                        <div
                          data-aos="fade-right"
                          data-aos-delay="1200"
                          data-aos-duration="900"
                          className="h-full rounded-full bg-gradient-to-r from-[#7B1E3C] to-[#A52655]"
                          style={{ width: `${progress}%` }}
                        />
                      </div>

                      <p className="mt-2 text-end text-xs font-medium text-gray-600 sm:text-sm">
                        {t("funded", { percent: progress.toFixed(1) })}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CampaignsList;