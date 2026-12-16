
import React, { createContext } from "react";
import image1 from "../images/slider_images/silder_images2.avif";
import image2 from "../images/slider_images/slider_images3.avif";
import image3 from "../images/slider_images/slider_images1.avif";

// card images 
import card1 from "../images/card_images/card1.avif";
import card2 from "../images/card_images/card2.webp";
import card3 from "../images/card_images/card3.avif";
import card4 from "../images/card_images/card4.avif";
import card6 from "../images/card_images/card6.avif";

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


    const activecampaignsData = [
        {
            id: 1,
            image: card1,
            title: "Education for All",
            description:
                "Help underprivileged children get access to quality education.",
            raised: 4500,
            target: 10000,
        },
        {
            id: 2,
            image: card2,
            title: "Clean Water Project",
            description:
                "Providing clean and safe drinking water in rural areas.",
            raised: 5200,
            target: 8000,
        },
        {
            id: 3,
            image: card3,
            title: "Medical Aid",
            description:
                "Support critical medical treatments for those in need.",
            raised: 9800,
            target: 15000,
        },
        {
            id: 4,
            image: card4,
            title: "Food for Families",
            description:
                "Providing essential groceries to struggling families.",
            raised: 7600,
            target: 12000,
        },
        {
            id: 5,
            image: card2,
            title: "Disaster Relief",
            description:
                "Emergency aid for families affected by natural disasters.",
            raised: 12400,
            target: 20000,
        },
        {
            id: 6,
            image: card6,
            title: "Housing Support",
            description:
                "Helping homeless families with safe housing solutions.",
            raised: 14700,
            target: 25000,
        },
    ];


    const transparencyData = [
        {
            id: 1,
            icon: "donate",
            title: "You Donate",
            description:
                "Your contribution is securely received through our platform.",
        },
        {
            id: 2,
            icon: "allocation",
            title: "Allocation",
            description:
                "Funds are allocated to verified charity campaigns.",
        },
        {
            id: 3,
            icon: "distribution",
            title: "Distribution",
            description:
                "Money is distributed to provide food, shelter, or healthcare.",
        },
        {
            id: 4,
            icon: "impact",
            title: "Impact",
            description:
                "Donors receive updates with photos, stories, and real outcomes.",
        },
    ];

    const impactVideosData = [
        {
            id: 1,
            title: "Our Community Impact",
            videoUrl: "https://www.youtube.com/embed/QaN6ibm5r-I",
        },
        {
            id: 2,
            title: "Changing Lives Together",
            videoUrl: "https://www.youtube.com/embed/EPjhpXTpHjs",
        },
        {
            id: 3,
            title: "Stories of Hope",
            videoUrl: "https://www.youtube.com/embed/bdBG5VO01e0",
        },
    ];

    const chooseusData = [
        {
            id: 1,
            icon: "transparency",
            title: "Transparency",
            description:
                "Powered by blockchain and real-time tracking for every donation.",
        },
        {
            id: 2,
            icon: "sandi integration",
            title: "Sandi Integration",
            description:
                "Ensures no duplication of donations and campaign validation.",
        },
        {
            id: 3,
            icon: "compilance",
            title: "Compliance",
            description:
                "Fully regulated under RACA guidelines for safe giving.",
        },
        {
            id: 4,
            icon: "security",
            title: "Security",
            description:
                "Advanced SSL encryption, AML monitoring & fraud detection.",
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
                paymentMethodsData,
                activecampaignsData,
                transparencyData,
                impactVideosData,
                chooseusData ,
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
