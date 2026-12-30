
import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AppDataContext } from "../../context/AppDataContext";
import payment_method from '../../images/payment_method.avif' ; 

const PaymentMethods = () => {
  // Getting payment methods data from Context API
  const { paymentMethodsData , donorPageData } = useContext(AppDataContext);

  // Payment Icons
  const renderIcon = (icon) => {
    switch (icon) {
      case "credit-card":
        return (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-8 w-8"
          >
            <rect x="2" y="5" width="20" height="14" rx="2" />
            <path d="M2 10h20" />
            <path d="M6 15h3" />
            <path d="M14 15h4" />
          </svg>
        );

      case "bank":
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
            <path d="m3 9 9-6 9 6" />
            <path d="M4 10h16" />
            <path d="M5 10v9" />
            <path d="M9 10v9" />
            <path d="M15 10v9" />
            <path d="M19 10v9" />
            <path d="M3 20h18" />
          </svg>
        );

      case "qr-code":
        return (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-8 w-8"
          >
            <rect x="3" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="3" width="7" height="7" rx="1" />
            <rect x="3" y="14" width="7" height="7" rx="1" />
            <path d="M14 14h3v3h-3z" />
            <path d="M20 14v2" />
            <path d="M14 20h2" />
            <path d="M19 19v2" />
            <path d="M21 21h-1" />
          </svg>
        );

      case "wallet":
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
            <rect x="2" y="5" width="20" height="15" rx="2" />
            <path d="M2 8h16a2 2 0 0 1 2 2v2" />
            <path d="M16 13h6" />
            <circle cx="17" cy="13" r="0.8" />
          </svg>
        );

      default:
        return null;
    }
  };

  return (
    <section
      className="relative w-full overflow-hidden bg-fixed bg-cover bg-center px-4 py-12 sm:px-8 md:py-14 lg:px-8"
      style={{
        backgroundImage: `url(${payment_method})`,
      }}
    >
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#68152d]/30 via-[#A52655]/25 to-[#A20F4B]/30"></div>

      {/* Section Content */}
      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-8 text-center md:mb-10">
          <h2 data-aos="zoom-in" className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
            {donorPageData.section2Heading}
          </h2>
        </div>

        {/* Payment Method Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">

          {paymentMethodsData.map((item) => (
            <div
              data-aos="zoom-in-up"
              key={item.id}
              className="flex h-full flex-col items-center rounded-2xl bg-white px-5 py-7 text-center shadow-md transition-all duration-600 ease-in hover:rotate-1 hover:shadow-xl sm:px-5 sm:py-8"
            >
              {/* Icon */}
              <div className="mb-3 text-[#A52655]">
                {renderIcon(item.icon)}
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-gray-900 sm:text-xl">
                {item.title}
              </h3>

              {/* Description */}
              <p className="mt-3 text-sm leading-5 text-gray-600 sm:text-base sm:leading-6">
                {item.description}
              </p>

              {/* Donate Button */}
              <NavLink
                to="/donor"
                className="mt-4 inline-flex items-center justify-center rounded-xl bg-[#A52655] px-7 py-2.5 text-sm font-medium text-white transition duration-300 hover:bg-[#85183F] sm:text-base"
              >
                {donorPageData.section2Btn}
              </NavLink>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default PaymentMethods;
