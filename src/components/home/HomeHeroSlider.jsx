import React, { useContext, useState } from "react";
import { NavLink } from "react-router-dom";

import { AppDataContext } from "../../context/AppDataContext";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCreative } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-creative";

const HomeHeroSlider = () => {
    const { homeHeroSliderData } = useContext(AppDataContext);
    const [swiperInstance, setSwiperInstance] = useState(null);
    const [activeIndex, setActiveIndex] = useState(0);

    if (!homeHeroSliderData) return null;

    const { badge, image, trustItems, slides } = homeHeroSliderData;

    return (
        <section
            className="relative w-full overflow-hidden"
            style={{
                backgroundColor: "#6d1b32",
                backgroundImage:
                    "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px), radial-gradient(circle at 85% 20%, rgba(165,38,85,0.55), transparent 55%), linear-gradient(135deg, #5b1529 0%, #7d1b3d 50%, #8a1538 100%)",
                backgroundSize: "96px 96px, 96px 96px, 100% 100%, 100% 100%",
            }}
        >

            {/* Decorative soft blobs — bottom corners + magenta glow */}
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-white/[0.05]" />
                <div className="absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-white/[0.05]" />
                <div className="absolute left-1/4 top-1/2 h-72 w-72 rounded-full bg-[#A52655]/25 blur-3xl" />
                <div className="absolute bottom-1/3 right-1/4 h-56 w-56 rounded-full bg-[#A52655]/20 blur-3xl" />
            </div>

            <div className="relative z-10 mx-auto flex min-h-[470px] max-w-7xl flex-col justify-center px-4 pb-12 pt-24 sm:min-h-[520px] sm:px-6 sm:pb-14 sm:pt-28 lg:min-h-[570px] lg:px-8 lg:pb-16 lg:pt-32">

                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">

                    {/* LEFT COLUMN */}
                    <div>

                        {/* Badge  */}
                        <div data-aos="zoom-in" className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm sm:py-2.5 sm:text-base">
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                className="h-5 w-5"
                            >
                                <circle cx="12" cy="12" r="9" />
                                <path d="m8.5 12.5 2.3 2.3 4.7-5" />
                            </svg>
                            {badge}
                        </div>

                        {/* Vertical Content Swiper */}
                        <div className="relative min-h-[225px] sm:min-h-[250px] lg:min-h-[280px]">

                            <Swiper
                                modules={[Autoplay, EffectCreative]}
                                effect="creative"
                                creativeEffect={{
                                    prev: {
                                        translate: [0, "-100%", 0],
                                        opacity: 0,
                                    },
                                    next: {
                                        translate: [0, "100%", 0],
                                        opacity: 0,
                                    },
                                }}
                                loop={true}
                                speed={600}
                                grabCursor={true}
                                autoplay={{
                                    delay: 3000,
                                    disableOnInteraction: false,
                                    pauseOnMouseEnter: true,
                                }}
                                onSwiper={setSwiperInstance}
                                onSlideChange={(swiper) =>
                                    setActiveIndex(swiper.realIndex)
                                }
                                className="home-hero-content-swiper"
                            >
                                {slides.map((slide) => (
                                    <SwiperSlide key={slide.id}>

                                        <div className="flex flex-col items-start text-left">

                                            {/* Heading — slightly reduced */}
                                            <h1 className="max-w-2xl text-3xl font-extrabold leading-[1.1] text-white sm:text-4xl lg:text-5xl xl:text-6xl">
                                                {slide.titleLine1}
                                                <br />
                                                {slide.titleLine2}
                                            </h1>

                                            {/* Subtitle — slightly reduced */}
                                            <p className="mt-4 max-w-[500px] text-sm font-light leading-relaxed text-white/95 sm:text-base lg:max-w-[540px] lg:text-lg">
                                                {slide.subtitle}
                                            </p>

                                            {/* Buttons — narrower + tighter */}
                                            <div className="mt-6 flex flex-col items-start gap-3.5 sm:flex-row sm:gap-4">

                                                <NavLink
                                                    to={slide.primaryButton.path}
                                                    className="inline-flex min-w-[160px] items-center justify-center rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#7B1E3C] shadow-lg transition duration-300 hover:bg-gray-100 hover:shadow-xl sm:min-w-[180px] sm:text-base"
                                                >
                                                    {slide.primaryButton.text}
                                                </NavLink>

                                                <NavLink
                                                    to={slide.secondaryButton.path}
                                                    className="inline-flex min-w-[160px] items-center justify-center rounded-xl border-2 border-white/90 bg-transparent px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-white hover:text-[#7B1E3C] sm:min-w-[180px] sm:text-base"
                                                >
                                                    {slide.secondaryButton.text}
                                                </NavLink>

                                            </div>

                                        </div>

                                    </SwiperSlide>
                                ))}
                            </Swiper>

                        </div>

                        {/* Trust Row */}
                        <div className="mt-8 flex flex-nowrap items-center gap-x-5 sm:gap-x-6">
                            {trustItems.map((item) => (
                                <div
                                    key={item}
                                    className="flex shrink-0 items-center gap-2 text-sm text-white/95 sm:text-base"
                                >
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        className="h-5 w-5 shrink-0"
                                    >
                                        <circle cx="12" cy="12" r="9" />
                                        <path d="m8.5 12.5 2.3 2.3 4.7-5" />
                                    </svg>
                                    {item}
                                </div>
                            ))}
                        </div>

                    </div>

                    {/* RIGHT COLUMN — hidden on mobile */}
                    <div className="hidden justify-center lg:flex lg:justify-end">

                        <div data-aos="fade-left" className="relative w-full max-w-[520px] overflow-hidden rounded-2xl shadow-2xl">

                            {/* Image */}
                            <img
                                src={image}
                                alt="Hands giving fruit"
                                className="h-[240px] w-full object-cover sm:h-[280px] lg:h-[340px]"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-[#3B2A26]/45 via-transparent to-transparent" />

                            {/* Animated concentric rings + center icon */}
                            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">

                                {/* Outer ring */}
                                <span className="hero-ring hero-ring-1 absolute h-[18rem] w-[18rem] rounded-full border-2 border-white/25 sm:h-[20rem] sm:w-[20rem]" />

                                {/* Middle ring */}
                                <span className="hero-ring hero-ring-2 absolute h-48 w-48 rounded-full border border-white/35 sm:h-52 sm:w-52" />

                                {/* Inner ring */}
                                <span className="hero-ring hero-ring-3 absolute h-36 w-36 rounded-full border border-white/45" />

                                {/* Center icon */}
                                <span className="hero-heart relative flex h-20 w-20 items-center justify-center rounded-full bg-[#C24B4B] shadow-2xl sm:h-24 sm:w-24">
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                        className="h-9 w-9 text-white sm:h-10 sm:w-10"
                                    >
                                        {/* Heart */}
                                        <path d="M12 8.6c-.6-.9-1.7-1.4-2.9-1-1.4.6-2 2.4-.9 3.6l3.8 3.9 3.8-3.9c1.1-1.2.5-3-.9-3.6-1.2-.4-2.3.1-2.9 1z" />
                                        {/* Palm / hand under */}
                                        <path
                                            fillRule="evenodd"
                                            clipRule="evenodd"
                                            d="M4.2 15.9a1 1 0 0 1 1.4 0l1.6 1.6h3.6c.6 0 1 .4 1 1s-.4 1-1 1H7a2 2 0 0 1-1.4-.6l-1.4-1.4a1 1 0 0 1 0-1.6zM7.5 14.2h5.2a.9.9 0 0 1 0 1.8H7.5a.9.9 0 0 1 0-1.8zM15.5 16.5h2.6a2 2 0 0 0 1.9-1.4l1.4-4.3a1 1 0 0 0-1.9-.6l-1.1 3.3h-2.9a.9.9 0 0 0 0 1.8h1.6a.9.9 0 0 1 0 1.8h-1.6v-.6z"
                                        />
                                    </svg>
                                </span>

                            </div>

                        </div>

                    </div>

                </div>

                {/* Bottom controls */}
                <div className="mt-8 flex items-center justify-center gap-5 sm:gap-6 lg:mt-10">

                    <button
                        type="button"
                        onClick={() => swiperInstance?.slidePrev()}
                        aria-label="Previous slide"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white transition duration-300 hover:bg-white/20 sm:h-11 sm:w-11"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-5 w-5"
                        >
                            <path d="M15 18l-6-6 6-6" />
                        </svg>
                    </button>

                    <div className="flex items-center gap-2.5">
                        {slides.map((slide, idx) => (
                            <button
                                key={slide.id}
                                type="button"
                                onClick={() => swiperInstance?.slideToLoop(idx)}
                                aria-label={`Go to slide ${idx + 1}`}
                                className={`h-2.5 rounded-full transition-all duration-300 ${
                                    activeIndex === idx
                                        ? "w-8 bg-white"
                                        : "w-2.5 bg-white/50 hover:bg-white/70"
                                }`}
                            />
                        ))}
                    </div>

                    <button
                        type="button"
                        onClick={() => swiperInstance?.slideNext()}
                        aria-label="Next slide"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white transition duration-300 hover:bg-white/20 sm:h-11 sm:w-11"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-5 w-5"
                        >
                            <path d="M9 6l6 6-6 6" />
                        </svg>
                    </button>

                </div>

            </div>

        </section>
    );
};

export default HomeHeroSlider;