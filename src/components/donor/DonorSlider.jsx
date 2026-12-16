
import React, { useContext } from "react";
import { NavLink } from "react-router-dom";

import { AppDataContext } from "../../context/AppDataContext";
import { Swiper, SwiperSlide } from "swiper/react";
import {
    Pagination,
    Autoplay,
    EffectFade,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const DonorSlider = () => {

    // getting the context data from context api and calling it inside the react component
    const { sliderData } = useContext(AppDataContext);

    return (
        <section className="w-full ">

            <Swiper
                modules={[
                    Pagination,
                    Autoplay,
                    EffectFade,
                ]}
                slidesPerView={1}
                loop={true}
                effect="fade"
                fadeEffect={{ crossFade: true }}
                speed={1000}
                autoplay={{
                    delay: 5000,
                    disableOnInteraction: false,
                }}
                pagination={{
                    clickable: true,
                }}
                className="charity-hero-swiper"
            >
                {sliderData.map((slide) => (
                    <SwiperSlide key={slide.id}>

                        <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden">

                            {/* Background Image */}
                            <img
                                src={slide.image}
                                alt={slide.title}
                                className="absolute inset-0 h-full w-full object-cover"
                            />

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-r from-[#68152D]/75 via-[#8D1747]/65 to-[#A20F4B]/75"></div>

                            {/* Slide Content */}
                            <div className="relative z-10 mx-auto flex w-[90%] max-w-6xl flex-col items-center pt-28 pb-20 text-center">

                                {/* Badge */}
                                <div className="mb-6 flex items-center gap-2 rounded-full bg-white/25 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm sm:text-base">

                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        className="size-5"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 00-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 00-.1-7.8z"
                                        />
                                    </svg>

                                    Making a Difference
                                </div>

                                {/* Heading */}
                                <h1 className="max-w-4xl text-3xl leading-tight font-extrabold text-white sm:text-5xl md:text-6xl lg:text-7xl">
                                    {slide.title}
                                </h1>

                                {/* Description */}
                                <p className="mt-5 max-w-4xl text-lg leading-relaxed font-light text-white/95 sm:text-xl md:text-2xl">
                                    {slide.subtitle}
                                </p>

                                {/* Buttons */}
                                <div className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row">

                                    {/* Donate Now */}
                                    <NavLink
                                        to="/donor"
                                        className="flex items-center gap-3 rounded-xl bg-[#A52655] px-7 py-3 text-lg font-semibold text-white shadow-lg transition duration-300 hover:bg-[#85183F] sm:text-xl"
                                    >
                                        Donate Now

                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            className="size-6"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M5 12h14m-7-7l7 7-7 7"
                                            />
                                        </svg>
                                    </NavLink>

                                    {/* About Us */}
                                    <NavLink
                                        to="/about"
                                        className="rounded-xl border-2 border-white/80 px-7 py-3 text-lg font-semibold text-white transition duration-300 hover:bg-white hover:text-[#94183D] sm:text-xl"
                                    >
                                        About Us
                                    </NavLink>

                                </div>

                            </div>
                        </div>

                    </SwiperSlide>
                ))}
            </Swiper>

        </section>
    );
};

export default DonorSlider;
