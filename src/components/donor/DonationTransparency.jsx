
import React, { useContext } from "react";
import { AppDataContext } from "../../context/AppDataContext";

const DonationTransparency = () => {
  const { transparencyData, impactVideosData } =
    useContext(AppDataContext);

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
    <div className="w-full bg-gradient-to-b from-[#FFFFFF] via-[#FEF9FC] to-[#FDF4F9]">

      {/* Donation Transparency Section */}
      <section className="w-full bg-transparent px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-7xl">

          {/* Section Heading */}
          <div data-aos="fade-up" className="mt-8 mb-10 text-center sm:mb-10">

            <span className="inline-flex items-center gap-2 rounded-full bg-[#FCE8F0] px-3 py-2 text-lg font-light text-[#A52655]">
              <span className="text-xl">♡</span>
              Transparent Process
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-[#1D2939] sm:text-4xl">
              What Happens With Your{" "}
              <span className="text-[#A52655]">
                Donation?
              </span>
            </h2>

            <p className="mx-auto mt-3 max-w-4xl text-lg leading-9 tracking-normal text-gray-600 sm:text-xl sm:leading-7">
              Every contribution goes through a carefully
              managed process to ensure maximum impact and
              transparency.
            </p>
          </div>

          {/* Process Cards */}
          <div className="grid grid-cols-1 items-stretch gap-6 px-4 sm:grid-cols-2 sm:gap-7 sm:px-6 lg:grid-cols-4 lg:gap-8 lg:px-8">

            {transparencyData.map((item) => (
              <div
                data-aos="zoom-in"
                key={item.id}
                className="flex h-full flex-col items-center rounded-2xl bg-white px-2 py-8 text-center shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:px-3 sm:py-9"
              >
                {/* Icon */}
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#A52655] text-white">
                  {renderIcon(item.icon)}
                </div>

                {/* Step Number */}
                <div className="mt-5 flex h-10 w-10 items-center justify-center rounded-full bg-[#FCE8F0] text-sm font-bold text-[#A52655]">
                  {item.id}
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
        </div>
      </section>

      {/* Impact Videos Section */}
      <section className="w-full bg-transparent px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-7xl">

          {/* Section Heading */}
          <div className="mb-10 text-center sm:mb-12">

            <span className="inline-flex items-center gap-2 rounded-full bg-[#FCE8F0] px-3 py-2 text-lg font-light text-[#A52655]">
              <span>▣</span>
              See Our Impact
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-[#1D2939] sm:text-4xl">
              Witness the{" "}
              <span className="text-[#A52655]">
                Difference
              </span>
            </h2>

            <p className="mx-auto mt-3 max-w-4xl text-md leading-6 text-gray-600 sm:text-lg sm:leading-7">
              Watch these videos to see how your donations
              transform lives and communities.
            </p>
          </div>

          {/* Video Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">

            {impactVideosData.map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl bg-black shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="aspect-video w-full">
                  {item.videoUrl ? (
                    <iframe
                      className="h-full w-full"
                      src={item.videoUrl}
                      title={item.title}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#1D1D1D] px-4 text-center text-white">
                      <span className="text-3xl text-[#A52655]">▶</span>
                      <h3 className="text-base font-semibold">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-400">
                        Add a YouTube video URL to display this video.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

    </div>
  );
};

export default DonationTransparency;
