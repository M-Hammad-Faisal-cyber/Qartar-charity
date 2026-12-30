import React, { useState ,useContext } from "react";
import { NavLink } from "react-router-dom";
import { AppDataContext } from "../context/AppDataContext";


const Register = () => {

  const {loginRegisterData } = useContext(AppDataContext)

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // Form validation
  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const CreateAccountData = {
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      accountStatus: "Validated",
    };

    localStorage.setItem(
      "CreateAccountData",
      JSON.stringify(CreateAccountData)
    );

    console.log("Validated Account Data:", CreateAccountData);

    setFormData({
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    });

    setShowPassword(false);
    setShowConfirmPassword(false);

    alert("Account information validated successfully!");
  };

  return (
    <section className="relative z-10 flex min-h-screen w-full items-start justify-center bg-[#94183D] px-4 pt-26 pb-10 sm:px-6 sm:pt-32 sm:pb-16">

      {/* Register Card */}
      <div className="relative z-10 mx-auto mt-2 w-full max-w-3xl overflow-hidden rounded-xl border border-black/30 bg-white shadow-xl sm:mt-4">

        {/* Card Header */}
        <div className="bg-[#F3E8EB] px-4 py-4 text-center sm:py-5">
          <h1 data-aos="fade-up" className="font-serif text-2xl font-bold text-[#111C2D] sm:text-3xl">
            {loginRegisterData.createHope}
          </h1>
        </div>

        {/* Register Form */}
        <div className="px-5 py-6 sm:px-8 sm:py-8">
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Full Name */}
            <div>
              <label
                data-aos="fade-up-left"
                htmlFor="fullName"
                className="mb-1 block text-sm font-semibold text-[#111C2D] sm:text-base"
              >
                {loginRegisterData.fullName}
              </label>

              <div className="flex items-center gap-3 rounded-lg border border-gray-400 px-3 py-3 focus-within:border-[#94183D] focus-within:ring-1 focus-within:ring-[#94183D]/20">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5 shrink-0 text-[#111C2D]">
                  <path
                    fillRule="evenodd"
                    d="M12 2.25a4.5 4.5 0 100 9 4.5 4.5 0 000-9zM4.5 20.25a7.5 7.5 0 0115 0v.75h-15v-.75z"
                    clipRule="evenodd"
                  />
                </svg>

                <input
                  id="fullName"
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder={loginRegisterData.fullNamePlaceholder}
                  autoComplete="name"
                  className="w-full bg-transparent text-sm text-[#111C2D] outline-none placeholder:text-gray-500 sm:text-base"
                />
              </div>

              {errors.fullName && (
                <p className="mt-1.5 text-xs text-red-600">
                  {errors.fullName}
                </p>
              )}
            </div>

            {/* Email Address */}
            <div>
              <label
                data-aos="fade-up-left"
                htmlFor="email"
                className="mb-1 block text-sm font-semibold text-[#111C2D] sm:text-base"
              >
                {loginRegisterData.emailAddress}
              </label>

              <div className="flex items-center gap-3 rounded-lg border border-gray-400 px-3 py-3 focus-within:border-[#94183D] focus-within:ring-1 focus-within:ring-[#94183D]/20">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5 shrink-0 text-[#111C2D]">
                  <path d="M1.5 8.67v9.08A2.25 2.25 0 003.75 20h16.5a2.25 2.25 0 002.25-2.25V8.67l-9.69 5.98a1.5 1.5 0 01-1.62 0L1.5 8.67z" />
                  <path d="M22.5 6.92V6.75a2.25 2.25 0 00-2.25-2.25H3.75A2.25 2.25 0 001.5 6.75v.17l10.5 6.47 10.5-6.47z" />
                </svg>

                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={loginRegisterData.emailPlaceholder}
                  autoComplete="email"
                  className="w-full bg-transparent text-sm text-[#111C2D] outline-none placeholder:text-gray-500 sm:text-base"
                />
              </div>

              {errors.email && (
                <p className="mt-1.5 text-xs text-red-600">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                data-aos="fade-up-left"
                htmlFor="password"
                className="mb-1 block text-sm font-semibold text-[#111C2D] sm:text-base"
              >
                {loginRegisterData.password}
              </label>

              <div className="flex items-center gap-3 rounded-lg border border-gray-400 px-3 py-3 focus-within:border-[#94183D] focus-within:ring-1 focus-within:ring-[#94183D]/20">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5 shrink-0 text-[#111C2D]">
                  <path
                    fillRule="evenodd"
                    d="M12 1.5a5.25 5.25 0 00-5.25 5.25V9h-.75A2.25 2.25 0 003.75 11.25v9A2.25 2.25 0 006 22.5h12a2.25 2.25 0 002.25-2.25v-9A2.25 2.25 0 0018 9h-.75V6.75A5.25 5.25 0 0012 1.5zm3.75 7.5V6.75a3.75 3.75 0 00-7.5 0V9h7.5z"
                    clipRule="evenodd"
                  />
                </svg>

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder={loginRegisterData.passwordPlaceholder}
                  autoComplete="new-password"
                  className="w-full bg-transparent text-sm text-[#111C2D] outline-none placeholder:text-gray-500 sm:text-base"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="shrink-0 text-[#111C2D]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5">
                      <path d="M3.53 2.47a.75.75 0 00-1.06 1.06l3.1 3.1A12.3 12.3 0 001.5 12s3.75 6.75 10.5 6.75c1.8 0 3.35-.47 4.66-1.17l3.81 3.81a.75.75 0 001.06-1.06L3.53 2.47zM12 16.5a4.5 4.5 0 01-4.5-4.5c0-.83.23-1.61.63-2.28l6.15 6.15c-.67.4-1.45.63-2.28.63z" />
                      <path d="M12 5.25c6.75 0 10.5 6.75 10.5 6.75a12.7 12.7 0 01-3.2 3.83l-2.17-2.17a5.99 5.99 0 00-7.79-7.79L7.7 3.98A11.5 11.5 0 0112 3.75z" />
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5">
                      <path d="M12 4.5c-6.75 0-10.5 7.5-10.5 7.5s3.75 7.5 10.5 7.5S22.5 12 22.5 12 18.75 4.5 12 4.5zm0 12a4.5 4.5 0 110-9 4.5 4.5 0 000 9zm0-2.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" />
                    </svg>
                  )}
                </button>
              </div>

              {errors.password && (
                <p className="mt-1.5 text-xs text-red-600">
                  {errors.password}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label
                data-aos="fade-up-left"
                htmlFor="confirmPassword"
                className="mb-1 block text-sm font-semibold text-[#111C2D] sm:text-base"
              >
                {loginRegisterData.confirmPassword}
              </label>

              <div className="flex items-center gap-3 rounded-lg border border-gray-400 px-3 py-3 focus-within:border-[#94183D] focus-within:ring-1 focus-within:ring-[#94183D]/20">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5 shrink-0 text-[#111C2D]">
                  <path
                    fillRule="evenodd"
                    d="M12 1.5a5.25 5.25 0 00-5.25 5.25V9h-.75A2.25 2.25 0 003.75 11.25v9A2.25 2.25 0 006 22.5h12a2.25 2.25 0 002.25-2.25v-9A2.25 2.25 0 0018 9h-.75V6.75A5.25 5.25 0 0012 1.5zm3.75 7.5V6.75a3.75 3.75 0 00-7.5 0V9h7.5z"
                    clipRule="evenodd"
                  />
                </svg>

                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder={loginRegisterData.confirmPasswordPlaceholder}
                  autoComplete="new-password"
                  className="w-full bg-transparent text-sm text-[#111C2D] outline-none placeholder:text-gray-500 sm:text-base"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  className="shrink-0 text-[#111C2D]"
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                >
                  {showConfirmPassword ? (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5">
                      <path d="M3.53 2.47a.75.75 0 00-1.06 1.06l3.1 3.1A12.3 12.3 0 001.5 12s3.75 6.75 10.5 6.75c1.8 0 3.35-.47 4.66-1.17l3.81 3.81a.75.75 0 001.06-1.06L3.53 2.47zM12 16.5a4.5 4.5 0 01-4.5-4.5c0-.83.23-1.61.63-2.28l6.15 6.15c-.67.4-1.45.63-2.28.63z" />
                      <path d="M12 5.25c6.75 0 10.5 6.75 10.5 6.75a12.7 12.7 0 01-3.2 3.83l-2.17-2.17a5.99 5.99 0 00-7.79-7.79L7.7 3.98A11.5 11.5 0 0112 3.75z" />
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5">
                      <path d="M12 4.5c-6.75 0-10.5 7.5-10.5 7.5s3.75 7.5 10.5 7.5S22.5 12 22.5 12 18.75 4.5 12 4.5zm0 12a4.5 4.5 0 110-9 4.5 4.5 0 000 9zm0-2.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" />
                    </svg>
                  )}
                </button>
              </div>

              {errors.confirmPassword && (
                <p className="mt-1.5 text-xs text-red-600">
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            {/* Sign Up Button */}
            <button
              type="submit"
              className="w-full rounded-md bg-gradient-to-r from-[#94183D] to-[#650F29] py-3 text-base font-semibold text-white shadow-md transition duration-300 hover:opacity-90"
            >
              {loginRegisterData.signUp}
            </button>
          </form>

          {/* Login Link */}
          <p className="mt-6 text-center text-sm text-[#111C2D] sm:text-base">
            {loginRegisterData.alreadyAccount}{" "}
            <NavLink
              to="/login"
              className="font-semibold hover:text-[#94183D]"
            >
              {loginRegisterData.loginLink}
            </NavLink>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Register;
