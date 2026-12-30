
import React, { useContext } from "react";
import { NavLink } from "react-router-dom";

import { AppDataContext } from "../../context/AppDataContext";

const ActiveCampaigns = () => {

  // Getting campaign data from Context API
  const { activecampaignsData , donorPageData } = useContext(AppDataContext);

  // Formatting donation amounts
  const formatAmount = (amount) => {
    return `$${amount.toLocaleString("en-US")}`;
  };

  return (
    <section className="w-full bg-[#F8F9FB] px-4 py-10 sm:px-6 sm:py-12 lg:px-8">

      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-7 text-center md:mb-9">
          <h2 data-aos="zoom-out" className="text-2xl font-bold leading-tight text-[#1D2939] sm:text-3xl">
            {donorPageData.section3Heading}
          </h2>
        </div>

        {/* Campaign Cards */}
        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">

          {activecampaignsData.map((item) => {

            const progress = item.target > 0
              ? Math.min((item.raised / item.target) * 100, 100)
              : 0;

            return (
              <div
                data-aos="fade-up"
                data-aos-delay = "200"
                key={item.id}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >

                {/* Campaign Image */}
                <div className="h-40 w-full shrink-0 overflow-hidden sm:h-44">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>

                {/* Campaign Content */}
                <div className="flex flex-1 flex-col p-4 sm:p-5">

                  {/* Campaign Title */}
                  <h3 className="text-lg font-semibold leading-6 text-[#1D2939]">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-2 line-clamp-1 text-sm leading-6 text-gray-600">
                    {item.description}
                  </p>

                  {/* Donation Progress */}
                  <div className=" mt-auto pt-4">

                    <div className="mb-2 flex items-center justify-between gap-2 text-sm text-gray-700">

                      <span>
                        {donorPageData.cardTarget}: {formatAmount(item.raised)}
                      </span>

                      <span>
                        {donorPageData.cardRaised}: {formatAmount(item.target)}
                      </span>

                    </div>

                    {/* Progress Bar */}
                    <div
                      className="h-2 w-full overflow-hidden rounded-full bg-gray-200"
                      role="progressbar"
                      aria-label={`${item.title} donation progress`}
                      aria-valuenow={Math.round(progress)}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div
                        className="h-full rounded-full bg-[#08BF65] transition-all duration-500"
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>

                  </div>

                  {/* Donate Button */}
                  <NavLink
                    to="/contact"
                    className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-[#A52655] px-5 py-2.5 text-sm font-semibold text-white transition duration-300 hover:bg-[#85183F] sm:text-base"
                  >
                    {donorPageData.cardBtn}
                  </NavLink>

                </div>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
};

export default ActiveCampaigns;
