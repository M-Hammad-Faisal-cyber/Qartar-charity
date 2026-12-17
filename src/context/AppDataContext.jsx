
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

// about page images
import security from '../images/security.jpg';
import transparency from '../images/transparency.jpg';
import trust from '../images/trust.jpg';

import scandi_image from "../images/scandi_image.jpg";
import fairness from "../images/fairness.jpg";
import unified_records from "../images/unified_records.jpg";
import collaborations from "../images/collaborations.jpg";

import slidercompliance from "../images/about_images/Compliance.jpg";
import slidertransparency from "../images/about_images/transparency.jpg";
import sliderapproval from "../images/about_images/Approval.jpg";

import ctaImage from "../images/Cta_image.jpg";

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

    // Who We Are Data
    const whoWeAreData = [
        {
            id: 1,
            icon: "shield",
            title: "Security",
            description:
                "Every donation is encrypted, monitored, and protected under Qatar’s compliance laws.",
            image: security,
        },
        {
            id: 2,
            icon: "people",
            title: "Transparency",
            description:
                "Track your donations with complete visibility from donor to beneficiary.",
            image: transparency,
        },
        {
            id: 3,
            icon: "heart-hands",
            title: "Trust",
            description:
                "Backed by RACA & integrated with Sandi for fairness and accountability.",
            image: trust,
        },
    ];

    // Our Mission Data
    const missionData = {
        title: "Our Mission",
        description:
            "To revolutionize charitable giving in Qatar by combining innovation, compliance, and compassion and ensuring every contribution reaches those in need with maximum impact.",
        buttonText: "Learn More",
    };

    // What is Sandi? Data
    const sandiData = {
        headingPrefix: "What is ",
        headingHighlight: "Sandi?",
        description:
            "Sandi is Qatar's national platform for charitable and social aid management. It ensures fairness, security, and transparency in donations by unifying data across organizations, preventing fraud, and building trust between donors, charities, and beneficiaries.",
        buttonText: "Learn More",
        image: scandi_image,
        features: [
            {
                id: 1,
                icon: "shield",
                title: "Fairness & Security",
                description:
                    "Prevents duplicate beneficiaries, ensuring aid reaches those who truly need it.",
                image: fairness,
            },
            {
                id: 2,
                icon: "database",
                title: "Unified Records",
                description:
                    "Maintains a centralized national database of all charitable transactions.",
                image: unified_records,
            },
            {
                id: 3,
                icon: "collaboration",
                title: "Collaboration",
                description:
                    "Connects charities, government, and donors for more impactful giving.",
                image: collaborations,
            },
        ],
    };


    // Mission, Vision & Values Data
    const missionVisionData = {
        heading: "Mission, Vision & Values",
        subtitle:
            "Guided by integrity, innovation, and compliance, we're building Qatar's most trusted and impactful digital donation ecosystem.",
        missionVisionCards: [
            {
                id: 1,
                title: "Mission",
                description:
                    "To provide a secure, transparent, and efficient digital donation system that ensures fairness and accountability across Qatar.",
            },
            {
                id: 2,
                title: "Vision",
                description:
                    "To create a future where every donation is traceable, impactful, and trusted — driving social progress in Qatar and beyond.",
            },
        ],
        values: [
            {
                id: 1,
                icon: "target",
                title: "Compliance",
                description:
                    "Strictly aligned with RACA regulations to ensure all donations are legitimate and ethical.",
                gradient: "from-[#8F1F49] via-[#B32D5B] to-[#D45A7C]",
            },
            {
                id: 2,
                icon: "eye",
                title: "Transparency",
                description:
                    "Donors, charities, and regulators enjoy complete visibility into donation flows.",
                gradient: "from-[#7B1E3C] via-[#68172F] to-[#5A1229]",
            },
            {
                id: 3,
                icon: "lightbulb",
                title: "Innovation",
                description:
                    "Integrating Blockchain, AI, and AR/VR to redefine digital giving in Qatar.",
                gradient: "from-[#7B1E3C] via-[#61152D] to-[#4B0E21]",
            },
        ],
    };

    // How It Works Data
    const howItWorksData = {
        heading: "How It Works",
        steps: [
            {
                id: 1,
                icon: "donor",
                title: "Donor",
                description: "Chooses a campaign and makes a secure donation.",
            },
            {
                id: 2,
                icon: "charity",
                title: "Charity",
                description: "Receives funds and manages aid distribution.",
            },
            {
                id: 3,
                icon: "sandi-sync",
                title: "Sandi Sync",
                description: "Ensures no duplicate beneficiaries.",
            },
            {
                id: 4,
                icon: "raca",
                title: "Authority (RACA)",
                description: "Monitors donations in real-time.",
            },
        ],
    };


    // Oversight & Compliance Data
    const oversightData = [
        {
            id: 1,
            icon: "file-check",
            title: "Campaign Approval",
            description:
                "Every campaign is reviewed and verified by RACA before launch.",
            image: sliderapproval,
        },
        {
            id: 2,
            icon: "scales",
            title: "Compliance",
            description:
                "Strict financial monitoring & anti-fraud mechanisms ensure trust.",
            image: slidercompliance,
        },
        {
            id: 3,
            icon: "shield-check",
            title: "Transparency",
            description:
                "Blockchain provides tamper-proof donation and fund tracking.",
            image: slidertransparency
            ,
        },
    ];

    // Join CTA Banner Data
    const ctaData = {
        title: "Join us in making donations transparent and impactful",
        subtitle: "Be part of a trusted system backed by RACA & integrated with Sandi",
        backgroundImage: ctaImage,
        primaryButton: {
            text: "Donate Now"
        },
        secondaryButton: {
            text: "Register as Charity",
        },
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
                whoWeAreData,
                missionData,
                sandiData,
                missionVisionData,
                howItWorksData,
                oversightData,
                ctaData , 
                donorData,
                sponsorshipData,
                paymentMethodsData,
                activecampaignsData,
                transparencyData,
                impactVideosData,
                chooseusData,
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
