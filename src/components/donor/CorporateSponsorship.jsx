
import React, { useContext } from "react";
import { NavLink } from "react-router-dom";

import { AppDataContext } from "../../context/AppDataContext";

const CorporateSponsorship = () => {

    // Getting sponsorship data from Context API
    const { sponsorshipData } = useContext(AppDataContext);

    return (
        <section className="w-full  bg-[#F8F9FB] px-5 py-14 sm:px-8 md:py-16 lg:px-12">
            <div className="mx-auto max-w-5xl">

                {/* Section Heading */}
                <div className="mx-auto mb-8 max-w-3xl text-center md:mb-8">
                    <h2  data-aos="fade-down" className="text-3xl font-bold leading-tight text-[#1D2939] sm:text-4xl">
                        Corporate Sponsorship
                    </h2>

                    <p data-aos="fade-up"  className="mt-3 text-sm leading-7 text-gray-600 sm:text-base sm:leading-6">
                        Partner with us to create long-lasting social impact. Our corporate sponsorship program <br />
                        provides verified reports, branding visibility, and impactful opportunities for companies to give <br/>
                        back.
                    </p>
                </div>

                {/* Sponsorship Cards */}
                <div data-aos="fade-up" data-aos-delay="200" className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">

                    {sponsorshipData.map((item) => (
                        <div
                            key={item.id}
                            className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md sm:p-7"
                        >

                            {/* Icon */}
                            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#FCE8F0] text-2xl">
                                {item.icon}
                            </div>

                            {/* Card Title */}
                            <h3 className="text-lg font-semibold text-[#1D2939] sm:text-xl">
                                {item.title}
                            </h3>

                            {/* Card Description */}
                            <p className="mt-3 text-sm leading-6 font-medium text-gray-600 sm:text-md sm:leading-6">
                                {item.description}
                            </p>

                        </div>
                    ))}

                </div>

                {/* CTA Button */}
                <div className="mt-10 flex justify-center md:mt-12">
                    <NavLink
                        data-aos="fade-up"
                        data-aos-delay="300"
                        to="/contact"
                        className="inline-flex items-center justify-center rounded-full bg-[#A52655] px-5 py-2 text-sm font-semibold text-white shadow-sm transition duration-300 hover:bg-[#85183F] hover:shadow-md sm:px-8 sm:py-3.5 sm:text-base"
                    >
                        Become a Corporate Partner
                    </NavLink>
                </div>

            </div>
        </section>
    );
};

export default CorporateSponsorship;
