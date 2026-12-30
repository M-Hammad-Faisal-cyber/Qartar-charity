import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AppDataContext } from "../../context/AppDataContext";

const ContactMap = () => {
  const { contactData } = useContext(AppDataContext);
  if (!contactData) return null;

  const { map } = contactData;
  const address = map.addressForMap;

  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(address);
      console.log("Address copied successfully:", address);
    } catch (error) {
      console.error("Unable to copy address:", error);
    }
  };

  return (
    <section className="bg-gray-50 px-5 py-14 sm:px-8 lg:px-10 lg:py-16">
      <div className="mx-auto max-w-screen-2xl">
        <div data-aos="fade-up" className="mx-auto mb-10 max-w-3xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-0.5 w-12 bg-[#94183D]" />
            <span className="text-sm font-semibold tracking-widest text-[#94183D]">
              {map.locationLabel}
            </span>
            <span className="h-0.5 w-12 bg-[#94183D]" />
          </div>

          <h2 className="mb-4 text-3xl font-bold text-[#111827] sm:text-4xl">
            {map.heading}
          </h2>

          <p className="text-base leading-7 text-gray-600 sm:text-lg">
            {map.description}
          </p>
        </div>

        <div data-aos="zoom-in" className="overflow-hidden rounded-2xl bg-white shadow-lg">
          <div className="h-[300px] w-full sm:h-[380px] lg:h-[450px]">
            <iframe
              title={map.iframeTitle}
              src={mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="flex flex-col justify-between gap-5 px-5 py-6 sm:px-7 lg:flex-row lg:items-center lg:px-8">
            <div>
              <h3 className="mb-2 text-lg font-semibold text-[#111827] sm:text-xl">
                {map.headquartersTitle}
              </h3>
              <p className="text-sm leading-6 text-gray-600 sm:text-base">
                {map.addressLine1}
              </p>
              <p className="text-sm leading-6 text-gray-600 sm:text-base">
                {map.addressLine2}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                to={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-[#94183D] px-6 py-3 text-center text-sm font-semibold text-white shadow-md transition duration-300 hover:bg-[#7D1733]"
              >
                {map.directionsButton}
              </Link>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="rounded-lg border border-[#94183D] px-6 py-3 text-sm font-semibold text-[#111827] transition duration-300 hover:bg-[#94183D] hover:text-white"
              >
                {map.copyButton}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactMap;
