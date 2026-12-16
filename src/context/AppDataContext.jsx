
import React, { createContext } from "react";
import image1 from "../images/slider_images/silder_images2.avif";
import image2 from "../images/slider_images/slider_images3.avif";
import image3 from "../images/slider_images/slider_images1.avif";

const AppDataContext = createContext();

const AppDataProvider = ({ children }) => {

    // Home Page Slider Data
    const sliderData = [
        {
            id: 1,
            image: image1,
            title: "Together for Humanity",
            subtitle:
                "Stand with us to fight hunger and poverty, and spread compassion across the world.",
        },
        {
            id: 2,
            image: image2,
            title: "Kindness Creates Change",
            subtitle:
                "Every contribution supports education and healthcare, helping communities build a brighter future.",
        },
        {
            id: 3,
            image: image3,
            title: "Give Hope, Save Lives",
            subtitle:
                "Your small donation can bring food, shelter, and care to those who need it most.",
        },
    ];

    // Campaigns Page Data
    const campaignsData = [
        // Add your campaign objects here
    ];

    // About Page Data
    const aboutData = {
        title: "About Qatar Charity",
        description: "Together, we can make a difference.",
    };

    // Donor Page Data
    const donorData = {
        title: "Become a Donor",
        description: "Your contribution can change lives.",
    };

    // Corporate Sponsorship Data
    const sponsorshipData = [
        {
            id: 1,
            title: "Sponsorship Opportunities",
            description:
                "Choose from tailored sponsorship packages that align with your company’s CSR goals while supporting life-changing community initiatives.",
            icon: "🤝",
        },
        {
            id: 2,
            title: "Verified Impact Reports",
            description:
                "Access transparent, data-driven reports that show the direct results of your contributions, ensuring accountability and trust.",
            icon: "📈",
        },
        {
            id: 3,
            title: "Branding Visibility",
            description:
                "Showcase your impact with recognition opportunities such as highlighting your company’s contribution and role in creating change.",
            icon: "🏢",
        },
    ];

    // Payment Methods Data
    const paymentMethodsData = [
        {
            id: 1,
            title: "Credit Card",
            description:
                "Make fast and secure payments using your credit card online.",
            icon: "credit-card",
        },
        {
            id: 2,
            title: "Bank Transfer",
            description:
                "Easily transfer funds directly from your trusted bank account.",
            icon: "bank",
        },
        {
            id: 3,
            title: "QR Code",
            description:
                "Quickly scan a QR code to complete safe payments.",
            icon: "qr-code",
        },
        {
            id: 4,
            title: "Digital Wallet",
            description:
                "Pay conveniently with PayPal, Apple Pay, or Google Pay services.",
            icon: "wallet",
        },
    ];

    // Contact Page Data
    const contactData = {
        title: "Contact Us",
        description: "Get in touch with our team.",
    };

    // Footer Quick Links
    const quickLinks = [
        { name: "Home", path: "/" },
        { name: "About Us", path: "/about" },
        { name: "Our Campaigns", path: "/campaigns" },
        { name: "Donor", path: "/donor" },
        { name: "Contact", path: "/contact" },
    ];

    // Footer Resources
    const resources = [
        { name: "FAQ", path: "/faq" },
        { name: "Blog & News", path: "/blog" },
        { name: "Documentation", path: "/documentation" },
        { name: "Support Center", path: "/support" },
        { name: "Community", path: "/community" },
    ];

    // Footer Links
    const footerLinks = [
        { name: "Privacy Policy", path: "/privacy-policy" },
        { name: "Terms of Service", path: "/terms" },
        { name: "Cookie Policy", path: "/cookie-policy" },
    ];

    return (
        <AppDataContext.Provider
            value={{
                sliderData,
                campaignsData,
                aboutData,
                donorData,
                sponsorshipData,
                paymentMethodsData ,
                contactData,
                quickLinks,
                resources,
                footerLinks,
            }}
        >
            {children}
        </AppDataContext.Provider>
    );
};

export { AppDataContext, AppDataProvider };
