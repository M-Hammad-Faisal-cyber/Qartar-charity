import React, { useState, useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import ContactHero from "../components/contact/ContactHero";
import ContactMap from "../components/contact/ContactMap";
import { AppDataContext } from "../context/AppDataContext";

const ContactSection = () => {
  const { contactData } = useContext(AppDataContext);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    topic: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newMessage = {
      ...formData,
      id: Date.now(),
      submittedAt: new Date().toISOString(),
    };

    const previousMessages = JSON.parse(
      localStorage.getItem("contactMessages") || "[]"
    );

    const updatedMessages = [...previousMessages, newMessage];

    localStorage.setItem(
      "contactMessages",
      JSON.stringify(updatedMessages)
    );

    console.log("Contact form submission saved:", newMessage);
    console.log("All contact messages:", updatedMessages);

    setFormData({
      name: "",
      email: "",
      topic: "",
      subject: "",
      message: "",
    });
  };

  if (!contactData) return null;
  const { section, form, info, support } = contactData;

  return (
    <>
      <ContactHero />
      <section className="bg-white px-5 py-12 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-4xl text-center">
          <h2 data-aos="fade-down" className="mb-4 text-3xl font-bold text-[#111827] sm:text-4xl">
            {section.heading}
          </h2>

          <p data-aos="fade-up" className="text-base leading-7 text-gray-500 sm:text-lg">
            {section.subtitle}
          </p>
        </div>

        {/* Main Contact Layout */}
        <div className="mx-auto grid max-w-screen-2xl grid-cols-1 items-start gap-8 lg:grid-cols-2">

          {/* Contact Form */}
          <div data-aos="fade-up" className="overflow-hidden rounded-xl bg-white shadow-lg">

            {/* Form Header */}
            <div className="bg-gradient-to-r from-[#94183D] to-[#690F2D] px-6 py-6 sm:px-8">
              <h3 className="flex items-center gap-3 text-xl font-semibold text-white">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-6"
                >
                  <path d="M21.5 2.5 2.8 10.1c-1.1.4-1.1 1.9 0 2.3l7.1 2.3 2.3 7.1c.4 1.1 1.9 1.1 2.3 0l7.6-18.7c.3-.7.1-1.1-.6-.6ZM11 13l7-7-5.5 8.5-.8 3.2L11 13Z" />
                </svg>
                {form.title}
              </h3>

              <p className="mt-2 text-sm text-pink-100 sm:text-base">
                {form.subtitle}
              </p>
            </div>

            {/* Form Fields */}
            <form
              onSubmit={handleSubmit}
              className="space-y-4 px-6 py-8 sm:px-8"
            >

              {/* Name */}
              <div className="relative">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-gray-400"
                >
                  <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm-9 10a9 9 0 0 1 18 0H3Z" />
                </svg>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={form.namePlaceholder}
                  required
                  className="w-full rounded-lg border border-gray-200 py-3 pl-12 pr-4 text-sm outline-none transition focus:border-[#94183D] sm:text-base"
                />
              </div>

              {/* Email */}
              <div className="relative">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-gray-400"
                >
                  <path d="M2 5h20v14H2V5Zm10 8L4 7v10h16V7l-8 6Zm0-2 8-5H4l8 5Z" />
                </svg>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={form.emailPlaceholder}
                  required
                  className="w-full rounded-lg border border-gray-200 py-3 pl-12 pr-4 text-sm outline-none transition focus:border-[#94183D] sm:text-base"
                />
              </div>

              {/* Topic */}
              <select
                name="topic"
                value={formData.topic}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-[#94183D] sm:text-base"
              >
                <option value="" disabled>
                  {form.topicPlaceholder}
                </option>
                {form.topics.map((topic) => (
                  <option key={topic.value} value={topic.value}>
                    {topic.label}
                  </option>
                ))}
              </select>

              {/* Subject */}
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 font-serif text-xl font-bold text-gray-400">
                  {form.subjectIcon}
                </span>

                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder={form.subjectPlaceholder}
                  required
                  className="w-full rounded-lg border border-gray-200 py-3 pl-12 pr-4 text-sm outline-none transition focus:border-[#94183D] sm:text-base"
                />
              </div>

              {/* Message */}
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder={form.messagePlaceholder}
                rows="5"
                required
                className="w-full resize-y rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#94183D] sm:text-base"
              />

              {/* Submit Button */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-lg bg-[#94183D] px-6 py-3 text-base font-semibold text-white shadow-md transition duration-300 hover:bg-[#7D1733]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-5"
                >
                  <path d="M21.5 2.5 2.8 10.1c-1.1.4-1.1 1.9 0 2.3l7.1 2.3 2.3 7.1c.4 1.1 1.9 1.1 2.3 0l7.6-18.7c.3-.7.1-1.1-.6-.6ZM11 13l7-7-5.5 8.5-.8 3.2L11 13Z" />
                </svg>
                {form.submitButton}
              </button>

            </form>
          </div>

          {/* Right Side Information */}
          <div className="space-y-8">

            {/* Contact Information Card */}
            <div data-aos="zoom-in-left" className="rounded-xl bg-white p-6 shadow-lg sm:p-8">

              <h3 className="flex items-center gap-3 border-b border-gray-200 pb-4 text-xl font-bold text-[#111827]">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-6 text-[#94183D]"
                >
                  <path d="M12 2a8 8 0 0 0-8 8c0 5.5 8 12 8 12s8-6.5 8-12a8 8 0 0 0-8-8Zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" />
                </svg>
                {info.title}
              </h3>

              <div className="space-y-6 pt-6">

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-pink-100 text-[#94183D]">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="size-5">
                      <path d="M2 5h20v14H2V5Zm10 8L4 7v10h16V7l-8 6Z" />
                    </svg>
                  </div>

                  <div>
                    <h4 className="text-base font-semibold text-gray-900">
                      {info.email.label}
                    </h4>
                    <Link
                      to={info.email.href}
                      className="text-sm text-gray-600 hover:text-[#94183D] sm:text-base"
                    >
                      {info.email.value}
                    </Link>
                    <p className="mt-1 text-sm text-gray-500">
                      {info.email.note}
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-pink-100 text-[#94183D]">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="size-5">
                      <path d="M6.6 2h3.2l1.6 5-2.2 1.8a15 15 0 0 0 6 6l1.8-2.2 5 1.6v3.2a3 3 0 0 1-3.3 3A18.7 18.7 0 0 1 3.6 5.3 3 3 0 0 1 6.6 2Z" />
                    </svg>
                  </div>

                  <div>
                    <h4 className="text-base font-semibold text-gray-900">
                      {info.phone.label}
                    </h4>
                    <Link
                      to={info.phone.href}
                      className="text-sm text-gray-600 hover:text-[#94183D] sm:text-base"
                    >
                      {info.phone.value}
                    </Link>
                    <p className="mt-1 text-sm text-gray-500">
                      {info.phone.note}
                    </p>
                  </div>
                </div>

                {/* Office */}
                <div className="flex items-start gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-pink-100 text-[#94183D]">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="size-5">
                      <path d="M12 2a8 8 0 0 0-8 8c0 5.5 8 12 8 12s8-6.5 8-12a8 8 0 0 0-8-8Zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" />
                    </svg>
                  </div>

                  <div>
                    <h4 className="text-base font-semibold text-gray-900">
                      {info.office.label}
                    </h4>
                    <p className="text-sm text-gray-600 sm:text-base">
                      {info.office.address}
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      {info.office.note}
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Quick Support Card */}
            <div data-aos="zoom-in-left" className="rounded-xl bg-white p-6 shadow-lg sm:p-8">

              <h3 className="flex items-center gap-3 border-b border-gray-200 pb-4 text-xl font-bold text-[#111827]">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-6 text-[#94183D]"
                >
                  <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 17a1.2 1.2 0 1 1 0-2.4A1.2 1.2 0 0 1 12 19Zm1.5-5.5c-.8.6-1 1-1 2h-2c0-2 .5-2.8 1.8-3.8.8-.6 1.2-1 1.2-1.8a1.5 1.5 0 0 0-3 0h-2a3.5 3.5 0 0 1 7 0c0 1.6-.8 2.5-2 3.6Z" />
                </svg>
                {support.title}
              </h3>

              <div className="space-y-7 pt-6">

                {/* Download Receipts */}
                <NavLink to={support.items[0].path} className="flex items-center gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-pink-100 text-[#94183D]">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="size-5">
                      <path d="M6 2h9l5 5v15H6V2Zm8 1v5h5M9 12h8v1H9v-1Zm0 3h8v1H9v-1Zm0 3h6v1H9v-1Z" />
                    </svg>
                  </div>

                  <div>
                    <h4 className="text-base font-semibold text-gray-900 transition-colors hover:text-[#94183D]">
                      {support.items[0].title}
                    </h4>
                    <p className="text-sm text-gray-500">
                      {support.items[0].description}
                    </p>
                  </div>
                </NavLink>

                {/* Donation History */}
                <NavLink to={support.items[1].path} className="flex items-center gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-pink-100 text-[#94183D]">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="size-5">
                      <path d="M4 5a8 8 0 0 1 13.5 5.7 7.8 7.8 0 0 1-1.2 4.1L20 19l-5.1-1.3A8 8 0 1 1 4 5Zm15 6a5 5 0 0 1-1 3l3 3-4.5-1a6 6 0 0 1-2 .7A8 8 0 0 0 19 11Z" />
                    </svg>
                  </div>

                  <div>
                    <h4 className="text-base font-semibold text-gray-900 transition-colors hover:text-[#94183D]">
                      {support.items[1].title}
                    </h4>
                    <p className="text-sm text-gray-500">
                      {support.items[1].description}
                    </p>
                  </div>
                </NavLink>

                {/* FAQs */}
                <NavLink to={support.items[2].path} className="flex items-center gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-pink-100 text-[#94183D]">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="size-5">
                      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 17a1.2 1.2 0 1 1 0-2.4A1.2 1.2 0 0 1 12 19Zm1.5-5.5c-.8.6-1 1-1 2h-2c0-2 .5-2.8 1.8-3.8.8-.6 1.2-1 1.2-1.8a1.5 1.5 0 0 0-3 0h-2a3.5 3.5 0 0 1 7 0c0 1.6-.8 2.5-2 3.6Z" />
                    </svg>
                  </div>

                  <div>
                    <h4 className="text-base font-semibold text-gray-900 transition-colors hover:text-[#94183D]">
                      {support.items[2].title}
                    </h4>
                    <p className="text-sm text-gray-500">
                      {support.items[2].description}
                    </p>
                  </div>
                </NavLink>

              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactMap />

    </>
  );
};

export default ContactSection;