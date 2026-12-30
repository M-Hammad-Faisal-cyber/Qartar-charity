import React, { useContext } from "react";
import { NavLink } from "react-router-dom";


import { AppDataContext } from "../../context/AppDataContext";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectFade } from "swiper/modules";
import AOS from "aos";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const DonorSlider = () => {
    
    const { sliderData , donorPageData } = useContext(AppDataContext);

    // Manually control AOS animations so only the active slide animates
    const triggerSlideAnimations = (swiper) => {
        if (!swiper) return;

        // Remove aos-animate from ALL slide children → resets to hidden state
        document
            .querySelectorAll(".charity-hero-swiper [data-aos]")
            .forEach((el) => {
                el.classList.remove("aos-animate");
            });

        // Add aos-animate to ACTIVE slide children → replays the animation
        const activeSlide = swiper.slides[swiper.activeIndex];
        if (activeSlide) {
            setTimeout(() => {
                activeSlide
                    .querySelectorAll("[data-aos]")
                    .forEach((el) => {
                        el.classList.add("aos-animate");
                    });
            }, 100);
        }
    };

    return (
        <section className="w-full">

            <Swiper
                modules={[Pagination, Autoplay, EffectFade]}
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
                onSwiper={(swiper) => {
                    // Re-scan AOS to register the slide elements (they mount
                    // after main.jsx's initial AOS.init() already ran)
                    AOS.refreshHard();
                    // Then override to animate ONLY slide 1 (avoid all-at-once flash)
                    setTimeout(() => triggerSlideAnimations(swiper), 150);
                }}
                onSlideChange={(swiper) => {
                    // Replay animation on the new active slide
                    triggerSlideAnimations(swiper);
                }}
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
                                <div
                                    data-aos="fade-down"
                                    className="mb-6 flex items-center gap-2 rounded-full bg-white/25 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm sm:text-base"
                                >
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
                                    {donorPageData.sliderBadge}
                                </div>

                                {/* Heading */}
                                <h1
                                    data-aos="fade-right"
                                    data-aos-delay="100"
                                    className="max-w-4xl text-3xl leading-tight font-extrabold text-white sm:text-5xl md:text-6xl lg:text-7xl"
                                >
                                    {slide.title}
                                </h1>

                                {/* Description */}
                                <p
                                    data-aos="fade-up"
                                    data-aos-delay="200"
                                    className="mt-5 max-w-4xl text-lg leading-relaxed font-light text-white/95 sm:text-xl md:text-2xl"
                                >
                                    {slide.subtitle}
                                </p>

                                {/* Buttons */}
                                <div className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row">

                                    <NavLink
                                        data-aos="fade-right"
                                        data-aos-delay="300"
                                        to="/donor"
                                        className="flex items-center gap-3 rounded-xl bg-[#A52655] px-7 py-3 text-lg font-semibold text-white shadow-lg transition duration-300 hover:bg-[#85183F] sm:text-xl"
                                    >
                                       {donorPageData.donateBtn}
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

                                    <NavLink
                                        data-aos="fade-left"
                                        data-aos-delay="300"
                                        to="/about"
                                        className="rounded-xl border-2 border-white/80 px-7 py-3 text-lg font-semibold text-white transition duration-300 hover:bg-white hover:text-[#94183D] sm:text-xl"
                                    >
                                        {donorPageData.aboutBtn}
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
