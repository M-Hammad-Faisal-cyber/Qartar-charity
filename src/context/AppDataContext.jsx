
// import React, { createContext } from "react";

// import HomeHero from "../images/home_images/HomeHero.avif";

// import campaignHero from "../images/campaign_images/campaignHero.avif";
// import campainabout from "../images/campaign_images/campaign_about.avif";

// import image1 from "../images/slider_images/silder_images2.avif";
// import image2 from "../images/slider_images/slider_images3.avif";
// import image3 from "../images/slider_images/slider_images1.avif";

// import camcard1 from "../images/campaign_images/camcard1.avif";
// import camcard2 from "../images/campaign_images/camcard2.avif";
// import camcard3 from "../images/campaign_images/camcard3.avif";
// import camcard4 from "../images/campaign_images/camcard4.avif";
// import camcard5 from "../images/campaign_images/camcard5.avif";
// import camcard6 from "../images/campaign_images/camcard6.avif";

// import testimage1 from "../images/campaign_images/test_image1.jpg";
// import testimage2 from "../images/campaign_images/test_image2.jpg";
// import testimage3 from "../images/campaign_images/test_image3.jpg";
// import testimage4 from "../images/campaign_images/test_image4.jpg";


// // card images 
// import card1 from "../images/card_images/card1.avif";
// import card2 from "../images/card_images/card2.webp";
// import card3 from "../images/card_images/card3.avif";
// import card4 from "../images/card_images/card4.avif";
// import card6 from "../images/card_images/card6.avif";

// // about page images
// import security from '../images/security.jpg';
// import transparency from '../images/transparency.jpg';
// import trust from '../images/trust.jpg';

// import scandi_image from "../images/scandi_image.jpg";
// import fairness from "../images/fairness.jpg";
// import unified_records from "../images/unified_records.jpg";
// import collaborations from "../images/collaborations.jpg";

// import slidercompliance from "../images/about_images/Compliance.jpg";
// import slidertransparency from "../images/about_images/transparency.jpg";
// import sliderapproval from "../images/about_images/Approval.jpg";

// import ctaImage from "../images/Cta_image.jpg";

// const AppDataContext = createContext();

// const AppDataProvider = ({ children }) => {


//     // Home Page — Hero Slider Data
//     const homeHeroSliderData = {
//         badge: "RACA Approved Platform",
//         image: HomeHero,
//         trustItems: [
//             "Integrated with Sandi",
//             "Blockchain Transparency",
//             "Real-time Tracking",
//         ],
//         slides: [
//             {
//                 id: 1,
//                 titleLine1: "Make a Difference",
//                 titleLine2: "in Qatar",
//                 subtitle:
//                     "Join thousands of donors helping communities across Qatar through verified, RACA-approved charities.",
//                 primaryButton: { text: "View Campaigns", path: "/campaigns" },
//                 secondaryButton: { text: "Consultation", path: "/contact" },
//             },
//             {
//                 id: 2,
//                 titleLine1: "Confidence in every",
//                 titleLine2: "contribution",
//                 subtitle:
//                     "Every donation is tracked and verified. Complete transparency in real-time reporting and RACA oversight.",
//                 primaryButton: { text: "Support a Cause", path: "/donor" },
//                 secondaryButton: { text: "Consultation", path: "/contact" },
//             },
//             {
//                 id: 3,
//                 titleLine1: "Transparent",
//                 titleLine2: "Charitable Giving",
//                 subtitle:
//                     "Qatar's first transparent donation platform with blockchain tracking from donor to beneficiary.",
//                 primaryButton: { text: "Donate Now", path: "/donor" },
//                 secondaryButton: { text: "Consultation", path: "/contact" },
//             },
//         ],
//     };

//     // Home Page — Trusted by Qatar's Charitable Community Data
//     const trustedCommunityData = {
//         heading: "Trusted by Qatar's Charitable Community",
//         subtitle:
//             "Fully integrated with Sandi for transparent, regulated charitable giving",
//         partnerships: {
//             title: "Official Partnerships",
//             items: [
//                 {
//                     id: 1,
//                     short: "RACA",
//                     label: "Regulatory Body",
//                     bg: "bg-[#8A1538]",
//                 },
//                 {
//                     id: 2,
//                     short: "SANDI",
//                     label: "National Platform",
//                     bg: "bg-[#4A2E2B]",
//                 },
//             ],
//         },
//         impact: {
//             title: "Our Impact",
//             stats: [
//                 { id: 1, value: "42+", label: "Verified Charities" },
//                 { id: 2, value: "12.4M+", label: "Donations Raised" },
//                 { id: 3, value: "5,241+", label: "Families Helped" },
//                 { id: 4, value: "100%", label: "Compliance" },
//             ],
//         },
//         security: {
//             title: "Security & Trust",
//             items: [
//                 { id: 1, icon: "shield-check", label: "Secure" },
//                 { id: 2, icon: "shield-verified", label: "Verified" },
//                 { id: 3, icon: "bolt", label: "Transparent" },
//                 { id: 4, icon: "check", label: "Compliant" },
//             ],
//         },
//         footer: {
//             complianceText: "100% compliant with Qatari charitable regulations",
//             badges: [
//                 { id: 1, type: "ssl", label: "Secure Encryption" },
//                 { id: 2, type: "blockchain", label: "Blockchain Verified" },
//             ],
//         },
//     };


//     // Home Page — Donation Impact Data
//     const donationImpactData = {
//         badge: "Transparent Process",
//         heading: "How Your Donation Makes an Impact",
//         subtitle:
//             "Our platform ensures complete transparency from donation to distribution, with full integration to Qatar's Sandi system",
//         steps: [
//             {
//                 id: 1,
//                 number: 1,
//                 icon: "search",
//                 title: "Choose a Verified Campaign",
//                 description:
//                     "Browse RACA-approved campaigns from trusted charities in Qatar",
//                 bg: "bg-[#7B1E3C]",
//             },
//             {
//                 id: 2,
//                 number: 2,
//                 icon: "card",
//                 title: "Donate Securely",
//                 description:
//                     "Give easily via card, bank transfer, or digital wallet with encryption",
//                 bg: "bg-[#4A2E2B]",
//             },
//             {
//                 id: 3,
//                 number: 3,
//                 icon: "shield-check",
//                 title: "Track Your Impact",
//                 description:
//                     "Receive real-time updates on how your donation is being used",
//                 bg: "bg-[#7B1E3C]",
//             },
//         ],
//         transparency: {
//             title: "Complete Transparency with Sandi Integration",
//             description:
//                 "Our platform uses blockchain technology to create an immutable record of every transaction, ensuring complete transparency from donor to beneficiary while integrating with Qatar's national Sandi platform.",
//             bullets: [
//                 "Integrated with Sandi to prevent duplicate aid distribution",
//                 "RACA approved and monitored campaigns with full oversight",
//                 "Regular impact reports with photos, videos, and beneficiary stories",
//                 "Blockchain-verified transaction records for complete auditability",
//             ],
//             highlightCard: {
//                 value: "100%",
//                 title: "Transparent Donation Tracking",
//                 subtitle: "From donor to beneficiary",
//             },
//         },
//         cta: {
//             buttonText: "Start Donating Now",
//             buttonPath: "/donor",
//             disclaimer:
//                 "All donations are processed securely and are tax-deductible in Qatar",
//         },
//     };

//     // Home Page — Verified Campaigns Data
//     const verifiedCampaignsData = {
//         badge: "Verified Campaigns",
//         heading: "Make a Difference Today",
//         subtitle:
//             "Support RACA-approved campaigns from trusted charities in Qatar. All campaigns are integrated with Sandi for transparent impact.",
//         footnote: "Integrated with Sandi to prevent duplication",
//         cards: [
//             {
//                 id: 1,
//                 image: card1,
//                 category: "Health",
//                 categoryBg: "bg-[#FCE4E9]",
//                 categoryText: "text-[#A52655]",
//                 org: "Qatar Red Crescent",
//                 title: "Medical Support for Families",
//                 description:
//                     "Provide essential medical care and medication for low-income families across Qatar",
//                 raised: 450000,
//                 goal: 750000,
//                 donatePath: "/donor",
//             },
//             {
//                 id: 2,
//                 image: card2,
//                 category: "Education",
//                 categoryBg: "bg-[#E5EEFB]",
//                 categoryText: "text-[#3A6EA5]",
//                 org: "Education Above All",
//                 title: "Digital Learning for Students",
//                 description:
//                     "Supply tablets and internet access for students in need to continue their education",
//                 raised: 285000,
//                 goal: 500000,
//                 donatePath: "/donor",
//             },
//             {
//                 id: 3,
//                 image: card3,
//                 category: "Relief",
//                 categoryBg: "bg-[#FBF0D9]",
//                 categoryText: "text-[#8A6D1F]",
//                 org: "Qatar Charity",
//                 title: "Winter Aid Package Distribution",
//                 description:
//                     "Provide warm clothing, blankets and heating equipment for families during winter months",
//                 raised: 620000,
//                 goal: 800000,
//                 donatePath: "/donor",
//             },
//         ],
//         cta: {
//             buttonText: "View All Campaigns",
//             buttonPath: "/campaigns",
//             disclaimer: "All campaigns are RACA-approved and Sandi-integrated",
//         },
//     };


//     // Home Page — A Platform for Everyone + Seamless Sandi Integration Data
//     const platformSandiData = {
//         stakeholders: {
//             headingPrefix: "A Platform for ",
//             headingHighlight: "Everyone",
//             subtitle:
//                 "Designed to serve all stakeholders in Qatar's charitable ecosystem with transparency and efficiency",
//             cards: [
//                 {
//                     id: 1,
//                     icon: "donors",
//                     title: "Donors",
//                     description:
//                         "Individuals and corporates united to make a difference.",
//                     bullets: [
//                         "Give with confidence through transparent tracking",
//                         "Flexible payment options: bank transfer, QR code",
//                         "Receive instant confirmations and real-time impact updates",
//                         "Choose from health, education, relief campaigns",
//                     ],
//                     buttonText: "Start Donating",
//                     buttonPath: "/donor",
//                 },
//                 {
//                     id: 2,
//                     icon: "charities",
//                     title: "Charities",
//                     description:
//                         "Organizations managing campaigns and donations",
//                     bullets: [
//                         "Create and manage donation campaigns efficiently",
//                         "Upload legal documents and licenses for verification",
//                         "Track donations and distribution to beneficiaries",
//                         "Generate automated reports for RACA compliance",
//                     ],
//                     buttonText: "Register Your Charity",
//                     buttonPath: "/contact",
//                 },
//                 {
//                     id: 3,
//                     icon: "authority",
//                     title: "Authority (RACA)",
//                     description:
//                         "Regulatory body with oversight and compliance tools",
//                     bullets: [
//                         "Approve or reject charity campaigns",
//                         "View all donations and campaigns in real-time",
//                         "Receive automated compliance and financial reports",
//                         "Track performance through KPI dashboards",
//                     ],
//                     buttonText: "Learn About Oversight",
//                     buttonPath: "/about",
//                 },
//             ],
//         },
//         sandi: {
//             badge: "Integrated Solution",
//             heading: "Seamless Sandi Integration",
//             description:
//                 "Our platform integrates directly with Qatar's national Sandi platform to ensure coordinated aid distribution and prevention of duplicate assistance.",
//             bullets: [
//                 "Sync beneficiary data to prevent duplicate assistance",
//                 "Unified database combining Sandi and our platform",
//                 "Full visibility of all aid distribution in Qatar",
//             ],
//             highlight: {
//                 value: "100%",
//                 title: "Coordination Efficiency",
//                 subtitle: "No duplicate assistance",
//             },
//         },
//     };


//     // Home Page — Transforming Charitable Giving Stats
//     const transformingData = {
//         badge: "Qatar's Premier Charity Platform",
//         heading: "Transforming Charitable Giving in Qatar",
//         subtitle:
//             "A comprehensive digital platform integrating with Sandi to bring transparency, efficiency, and trust to charitable donations across Qatar.",
//         stats: [
//             {
//                 id: 1,
//                 value: "2.5M+",
//                 label: "Donations Processed",
//                 sublabel: "+15% this month",
//             },
//             {
//                 id: 2,
//                 value: "150+",
//                 label: "Charities Registered",
//                 sublabel: "Across Qatar",
//             },
//             {
//                 id: 3,
//                 value: "98%",
//                 label: "Donor Satisfaction",
//                 sublabel: "Based on 10k+ reviews",
//             },
//             {
//                 id: 4,
//                 value: "100%",
//                 label: "Regulatory Compliance",
//                 sublabel: "Zero violations",
//             },
//         ],
//     };

//     // Home Page — Platform Features Data
//     const platformFeaturesData = {
//         heading: "Platform Features",
//         subtitle:
//             "Advanced capabilities designed for all stakeholders in the charitable ecosystem",
//         categories: [
//             "All Features",
//             "Transparency",
//             "Security & Compliance",
//             "Sandi Integration",
//             "Management",
//             "Accessibility",
//         ],
//         features: [
//             {
//                 id: 1,
//                 icon: "chart-bars",
//                 title: "Real-time Tracking",
//                 description:
//                     "Follow your donation from start to finish with complete transparency.",
//                 category: "Transparency",
//             },
//             {
//                 id: 2,
//                 icon: "arrows",
//                 title: "Sandi Integration",
//                 description:
//                     "Seamless coordination with Qatar's national assistance platform to prevent duplication.",
//                 category: "Sandi Integration",
//             },
//             {
//                 id: 3,
//                 icon: "shield-check",
//                 title: "Blockchain Security",
//                 description:
//                     "Tamper-proof records of all transactions ensuring complete transparency.",
//                 category: "Security & Compliance",
//             },
//             {
//                 id: 4,
//                 icon: "phone",
//                 title: "Multi-platform Access",
//                 description:
//                     "Web and mobile apps available in both Arabic and English.",
//                 category: "Accessibility",
//             },
//             {
//                 id: 5,
//                 icon: "shield-check",
//                 title: "AML & Fraud Detection",
//                 description:
//                     "Advanced algorithms to detect and prevent suspicious activities.",
//                 category: "Security & Compliance",
//             },
//             {
//                 id: 6,
//                 icon: "file-chart",
//                 title: "Automated Reporting",
//                 description:
//                     "Generate compliance and financial reports with a single click.",
//                 category: "Management",
//             },
//             {
//                 id: 7,
//                 icon: "dashboard",
//                 title: "KPI Dashboards",
//                 description:
//                     "Monitor performance metrics for charities and campaigns.",
//                 category: "Management",
//             },
//             {
//                 id: 8,
//                 icon: "credit-card",
//                 title: "Multi-payment Options",
//                 description:
//                     "Credit cards, bank transfers, QR codes, and digital wallets.",
//                 category: "Accessibility",
//             },
//         ],
//     };


//     // Home Page — What Our Users Say + Join CTA Data
//     const usersSayData = {
//         heading: "What Our Users Say",
//         subtitle: "Hear from stakeholders across the charitable ecosystem",
//         testimonials: [
//             {
//                 id: 1,
//                 image: testimage2,
//                 name: "Ahmed Al-Thani",
//                 role: "Regular Donor",
//                 quote:
//                     "As a donor, I can now see exactly where my contribution goes, which makes me more confident in giving.",
//             },
//             {
//                 id: 2,
//                 image: testimage1,
//                 name: "Fatima Al-Attiyah",
//                 role: "Charity Administrator",
//                 quote:
//                     "The Sandi integration has eliminated duplicate aid distribution, making our operations much more efficient.",
//             },
//             {
//                 id: 3,
//                 image: testimage4,
//                 name: "Khalid Al-Sulaiti",
//                 role: "RACA Official",
//                 quote:
//                     "The compliance tools give us complete oversight while reducing our administrative workload significantly.",
//             },
//         ],
//         cta: {
//             heading: "Join Qatar's Trusted Charity Platform",
//             primaryButton: {
//                 text: "Register Your Charity",
//                 path: "/contact",
//             },
//             secondaryButton: {
//                 text: "Make a Donation",
//                 path: "/donor",
//             },
//         },
//     };


//     // FAQ Page / Section Data
//     const faqData = {
//         heading: "Frequently Asked Questions",
//         subtitle:
//             "Find answers to common questions about Qatar's premier charity management platform",
//         categories: [
//             {
//                 id: "general",
//                 label: "General Questions",
//                 icon: "📋",
//                 questions: [
//                     {
//                         id: 1,
//                         question: "What is the Qatar Charity Platform?",
//                         answer:
//                             "The Qatar Charity Platform is a comprehensive digital system for managing, monitoring, and regulating charitable donations and campaigns in Qatar. It integrates with the Sandi platform to ensure transparency, compliance, and efficient distribution of aid.",
//                     },
//                     {
//                         id: 2,
//                         question: "How does the platform ensure transparency?",
//                         answer:
//                             "We use blockchain technology to create tamper-proof records of all transactions. Donors can track their contributions in real-time from donation to distribution, with proof of spending provided by charities.",
//                     },
//                     {
//                         id: 3,
//                         question: "Is my personal information secure?",
//                         answer:
//                             "Yes, we employ bank-level security measures including encryption, secure servers, and compliance with Qatar data protection regulations. Your information is never shared without your consent.",
//                     },
//                     {
//                         id: 4,
//                         question: "What languages are supported?",
//                         answer:
//                             "The platform is fully available in both Arabic and English, with plans to add more languages in the future based on user needs.",
//                     },
//                 ],
//             },
//             {
//                 id: "donors",
//                 label: "For Donors",
//                 icon: "🤲",
//                 questions: [
//                     {
//                         id: 1,
//                         question: "How can I make a donation?",
//                         answer:
//                             "You can donate securely through our platform using credit card, bank transfer, QR code, or digital wallet. Simply choose a verified campaign, select an amount, and complete the payment.",
//                     },
//                     {
//                         id: 2,
//                         question: "Will I receive a receipt for my donation?",
//                         answer:
//                             "Yes, an official digital receipt is generated immediately after your donation and sent to your registered email. You can also download it from your donor dashboard at any time.",
//                     },
//                     {
//                         id: 3,
//                         question: "How can I track the impact of my donation?",
//                         answer:
//                             "Your donor dashboard shows real-time updates from the charity, including distribution reports, photos, and beneficiary impact stories linked to your contribution.",
//                     },
//                     {
//                         id: 4,
//                         question: "Can I set up recurring donations?",
//                         answer:
//                             "Yes, you can schedule weekly, monthly, or custom recurring donations from your account settings and pause or modify them at any time.",
//                     },
//                     {
//                         id: 5,
//                         question: "Are there any fees for donating?",
//                         answer:
//                             "There are no platform fees charged to donors. Standard payment processor fees may apply depending on your payment method.",
//                     },
//                 ],
//             },
//             {
//                 id: "charities",
//                 label: "For Charities",
//                 icon: "🏛️",
//                 questions: [
//                     {
//                         id: 1,
//                         question: "How can my organization register on the platform?",
//                         answer:
//                             "Submit your organization's official registration documents, licenses, and RACA approval through the charity registration form. Our compliance team reviews applications within a few business days.",
//                     },
//                     {
//                         id: 2,
//                         question: "What are the reporting requirements?",
//                         answer:
//                             "Charities must provide regular progress updates, spending breakdowns, and distribution evidence for each active campaign to maintain RACA compliance and platform verification.",
//                     },
//                     {
//                         id: 3,
//                         question: "How does the Sandi integration work?",
//                         answer:
//                             "Our platform syncs beneficiary and aid distribution records directly with Qatar's national Sandi system to prevent duplicate aid and ensure coordinated charitable support.",
//                     },
//                     {
//                         id: 4,
//                         question: "What support is available for charity administrators?",
//                         answer:
//                             "Charity administrators get access to onboarding guides, dedicated account managers, automated compliance reporting tools, and 24/7 technical support.",
//                     },
//                 ],
//             },
//             {
//                 id: "technical",
//                 label: "Technical Support",
//                 icon: "🔧",
//                 questions: [
//                     {
//                         id: 1,
//                         question: "What browsers are supported?",
//                         answer:
//                             "The platform supports all modern browsers including Chrome, Firefox, Safari, and Microsoft Edge on both desktop and mobile devices.",
//                     },
//                     {
//                         id: 2,
//                         question: "Is there a mobile app available?",
//                         answer:
//                             "Yes, native mobile applications are available for iOS and Android, offering full donation, tracking, and reporting capabilities on the go.",
//                     },
//                     {
//                         id: 3,
//                         question: "What if I encounter technical issues?",
//                         answer:
//                             "Contact our technical support team via the Contact page or support center. We aim to respond to all critical issues within 24 hours.",
//                     },
//                     {
//                         id: 4,
//                         question: "How often is the platform updated?",
//                         answer:
//                             "We release security and feature updates on a regular schedule, with continuous backend monitoring to ensure maximum uptime and reliability.",
//                     },
//                 ],
//             },
//         ],
//         cta: {
//             heading: "Still have questions?",
//             subtitle:
//                 "Our support team is ready to help you with any additional questions you might have about the platform.",
//             buttonText: "Contact Support",
//             buttonPath: "/contact",
//         },
//     };


//     // Home Page Slider Data
//     const sliderData = [
//         {
//             id: 1,
//             image: image1,
//             title: "Together for Humanity",
//             subtitle:
//                 "Stand with us to fight hunger and poverty, and spread compassion across the world.",
//         },
//         {
//             id: 2,
//             image: image2,
//             title: "Kindness Creates Change",
//             subtitle:
//                 "Every contribution supports education and healthcare, helping communities build a brighter future.",
//         },
//         {
//             id: 3,
//             image: image3,
//             title: "Give Hope, Save Lives",
//             subtitle:
//                 "Your small donation can bring food, shelter, and care to those who need it most.",
//         },
//     ];


//     // Campaign Page Hero Data
//     const campaignHeroData = {
//         icon: "handshake",
//         title: "Start Your Charity Campaign",
//         subtitle:
//             "Share your story, raise awareness, and inspire people to make a difference through collective support.",
//         backgroundImage: campaignHero,
//     };

//     // Campaign Page — How It Works Data
//     const campaignHowItWorksData = [
//         {
//             id: 1,
//             icon: "🤝",
//             title: "Choose a Campaign",
//             description:
//                 "Browse through various causes and select the campaign you'd like to support. Every campaign is transparent with clear goals.",
//         },
//         {
//             id: 2,
//             icon: "💲",
//             title: "Make a Donation",
//             description:
//                 "Contribute securely through our platform. Even the smallest amount can bring life-changing impact to someone in need.",
//         },
//         {
//             id: 3,
//             icon: "😊",
//             title: "See the Impact",
//             description:
//                 "Track the progress of campaigns you supported and witness the real change your contribution has created.",
//         },
//     ];

//     // Campaign Page — About Our Cause Data
//     const aboutCauseData = {
//         title: "About Our Cause",
//         image: campainabout,
//         paragraphs: [
//             "We are committed to making a difference by supporting vulnerable communities through education, healthcare, and emergency relief. Every campaign is designed to bring real change to those who need it most.",
//             "With your support, we've impacted thousands of lives, built schools, provided medical aid, and delivered relief during natural disasters. Together, we can continue to spread hope and kindness.",
//         ],
//     };



//     // Campaigns Page Data
//     const camcampaignsData = [
//         {
//             id: 1,
//             image: camcard1,
//             category: "Health",
//             title: "Medical Aid for Children",
//             description:
//                 "Providing medical assistance to underprivileged children in rural areas.",
//             goal: 100000,
//             raised: 65000,
//             startDate: "5/1/2023",
//             endDate: "12/31/2023",
//         },
//         {
//             id: 2,
//             image: camcard2,
//             category: "Education",
//             title: "Education for All",
//             description:
//                 "Building schools and providing educational materials for children in need.",
//             goal: 100000,
//             raised: 42000,
//             startDate: "6/15/2023",
//             endDate: "11/30/2023",
//         },
//         {
//             id: 3,
//             image: camcard3,
//             category: "Relief",
//             title: "Flood Relief Fund",
//             description:
//                 "Helping communities affected by recent floods with essential supplies and rebuilding efforts.",
//             goal: 200000,
//             raised: 176000,
//             startDate: "7/1/2023",
//             endDate: "10/31/2023",
//         },
//         {
//             id: 4,
//             image: camcard4,
//             category: "Hunger",
//             title: "Food for Families",
//             description:
//                 "Distributing food packages to low-income families to fight hunger.",
//             goal: 80000,
//             raised: 55000,
//             startDate: "8/1/2023",
//             endDate: "12/15/2023",
//         },
//         {
//             id: 5,
//             image: camcard5,
//             category: "Environment",
//             title: "Clean Water Project",
//             description:
//                 "Building wells and providing clean water to communities in need.",
//             goal: 120000,
//             raised: 90000,
//             startDate: "9/10/2023",
//             endDate: "2/28/2024",
//         },
//         {
//             id: 6,
//             image: camcard6,
//             category: "Food & Nutrition",
//             title: "Hunger Free Drive",
//             description:
//                 "Distributing meals and ration packs to homeless families and underprivileged communities to fight hunger and malnutrition.",
//             goal: 120000,
//             raised: 47000,
//             startDate: "9/1/2023",
//             endDate: "2/28/2024",
//         },
//     ];


//     // What People Say — Testimonials Data
//     const testimonialsData = [
//         {
//             id: 1,
//             image: testimage1,
//             quote:
//                 "Supporting campaigns here has been an amazing experience. I can actually see the change my donation makes.",
//             name: "Sarah Johnson",
//             role: "Donor",
//         },
//         {
//             id: 2,
//             image: testimage2,
//             quote:
//                 "Being a volunteer taught me the value of community support. This platform has transformed countless lives.",
//             name: "David Martinez",
//             role: "Volunteer",
//         },
//         {
//             id: 3,
//             image: testimage3,
//             quote:
//                 "Thanks to the donors, my village received clean water. This has truly changed our daily lives for the better.",
//             name: "Aisha Khan",
//             role: "Beneficiary",
//         },
//     ];

//     // Be Part of the Change Today — CTA Data
//     const changeCtaData = {
//         title: "Be Part of the Change Today",
//         subtitle:
//             "Your contribution can bring hope to communities in need. Start supporting a campaign now and help us create a better tomorrow.",
//         buttonText: "Donate Now",
//     };

//     // About Page Data

//     // About Page Hero Data
//     const aboutHeroData = {
//         titleLine1: "Join Us in Making",
//         titleLine2: "Donations Transparent",
//         subtitle:
//             "Be part of a trusted system backed by RACA & integrated with Sandi",
//         backgroundImage: image2,
//         primaryButton: {
//             text: "Donate Now",
//         },
//         secondaryButton: {
//             text: "Our Campaigns",
//         },
//         stats: [
//             { id: 1, value: "50K+", label: "Lives Impacted" },
//             { id: 2, value: "120+", label: "Campaigns" },
//             { id: 3, value: "100%", label: "Transparency" },
//             { id: 4, value: "24/7", label: "Support Hours" },
//         ],
//     };

//     // Who We Are Data
//     const whoWeAreData = [
//         {
//             id: 1,
//             icon: "shield",
//             title: "Security",
//             description:
//                 "Every donation is encrypted, monitored, and protected under Qatar’s compliance laws.",
//             image: security,
//         },
//         {
//             id: 2,
//             icon: "people",
//             title: "Transparency",
//             description:
//                 "Track your donations with complete visibility from donor to beneficiary.",
//             image: transparency,
//         },
//         {
//             id: 3,
//             icon: "heart-hands",
//             title: "Trust",
//             description:
//                 "Backed by RACA & integrated with Sandi for fairness and accountability.",
//             image: trust,
//         },
//     ];

//     // Our Mission Data
//     const missionData = {
//         title: "Our Mission",
//         description:
//             "To revolutionize charitable giving in Qatar by combining innovation, compliance, and compassion and ensuring every contribution reaches those in need with maximum impact.",
//         buttonText: "Learn More",
//     };

//     // What is Sandi? Data
//     const sandiData = {
//         headingPrefix: "What is ",
//         headingHighlight: "Sandi?",
//         description:
//             "Sandi is Qatar's national platform for charitable and social aid management. It ensures fairness, security, and transparency in donations by unifying data across organizations, preventing fraud, and building trust between donors, charities, and beneficiaries.",
//         buttonText: "Learn More",
//         image: scandi_image,
//         features: [
//             {
//                 id: 1,
//                 icon: "shield",
//                 title: "Fairness & Security",
//                 description:
//                     "Prevents duplicate beneficiaries, ensuring aid reaches those who truly need it.",
//                 image: fairness,
//             },
//             {
//                 id: 2,
//                 icon: "database",
//                 title: "Unified Records",
//                 description:
//                     "Maintains a centralized national database of all charitable transactions.",
//                 image: unified_records,
//             },
//             {
//                 id: 3,
//                 icon: "collaboration",
//                 title: "Collaboration",
//                 description:
//                     "Connects charities, government, and donors for more impactful giving.",
//                 image: collaborations,
//             },
//         ],
//     };


//     // Mission, Vision & Values Data
//     const missionVisionData = {
//         heading: "Mission, Vision & Values",
//         subtitle:
//             "Guided by integrity, innovation, and compliance, we're building Qatar's most trusted and impactful digital donation ecosystem.",
//         missionVisionCards: [
//             {
//                 id: 1,
//                 title: "Mission",
//                 description:
//                     "To provide a secure, transparent, and efficient digital donation system that ensures fairness and accountability across Qatar.",
//             },
//             {
//                 id: 2,
//                 title: "Vision",
//                 description:
//                     "To create a future where every donation is traceable, impactful, and trusted — driving social progress in Qatar and beyond.",
//             },
//         ],
//         values: [
//             {
//                 id: 1,
//                 icon: "target",
//                 title: "Compliance",
//                 description:
//                     "Strictly aligned with RACA regulations to ensure all donations are legitimate and ethical.",
//                 gradient: "from-[#8F1F49] via-[#B32D5B] to-[#D45A7C]",
//             },
//             {
//                 id: 2,
//                 icon: "eye",
//                 title: "Transparency",
//                 description:
//                     "Donors, charities, and regulators enjoy complete visibility into donation flows.",
//                 gradient: "from-[#7B1E3C] via-[#68172F] to-[#5A1229]",
//             },
//             {
//                 id: 3,
//                 icon: "lightbulb",
//                 title: "Innovation",
//                 description:
//                     "Integrating Blockchain, AI, and AR/VR to redefine digital giving in Qatar.",
//                 gradient: "from-[#7B1E3C] via-[#61152D] to-[#4B0E21]",
//             },
//         ],
//     };

//     // How It Works Data
//     const howItWorksData = {
//         heading: "How It Works",
//         steps: [
//             {
//                 id: 1,
//                 icon: "donor",
//                 title: "Donor",
//                 description: "Chooses a campaign and makes a secure donation.",
//             },
//             {
//                 id: 2,
//                 icon: "charity",
//                 title: "Charity",
//                 description: "Receives funds and manages aid distribution.",
//             },
//             {
//                 id: 3,
//                 icon: "sandi-sync",
//                 title: "Sandi Sync",
//                 description: "Ensures no duplicate beneficiaries.",
//             },
//             {
//                 id: 4,
//                 icon: "raca",
//                 title: "Authority (RACA)",
//                 description: "Monitors donations in real-time.",
//             },
//         ],
//     };




//     // Oversight & Compliance Data
//     const oversightData = [
//         {
//             id: 1,
//             icon: "file-check",
//             title: "Campaign Approval",
//             description:
//                 "Every campaign is reviewed and verified by RACA before launch.",
//             image: sliderapproval,
//         },
//         {
//             id: 2,
//             icon: "scales",
//             title: "Compliance",
//             description:
//                 "Strict financial monitoring & anti-fraud mechanisms ensure trust.",
//             image: slidercompliance,
//         },
//         {
//             id: 3,
//             icon: "shield-check",
//             title: "Transparency",
//             description:
//                 "Blockchain provides tamper-proof donation and fund tracking.",
//             image: slidertransparency
//             ,
//         },
//     ];

//     // Join CTA Banner Data
//     const ctaData = {
//         title: "Join us in making donations transparent and impactful",
//         subtitle: "Be part of a trusted system backed by RACA & integrated with Sandi",
//         backgroundImage: ctaImage,
//         primaryButton: {
//             text: "Donate Now"
//         },
//         secondaryButton: {
//             text: "Register as Charity",
//         },
//     };

//     // Donor Page Data
//     const donorData = {
//         title: "Become a Donor",
//         description: "Your contribution can change lives.",
//     };

//     // Corporate Sponsorship Data
//     const sponsorshipData = [
//         {
//             id: 1,
//             title: "Sponsorship Opportunities",
//             description:
//                 "Choose from tailored sponsorship packages that align with your company’s CSR goals while supporting life-changing community initiatives.",
//             icon: "🤝",
//         },
//         {
//             id: 2,
//             title: "Verified Impact Reports",
//             description:
//                 "Access transparent, data-driven reports that show the direct results of your contributions, ensuring accountability and trust.",
//             icon: "📈",
//         },
//         {
//             id: 3,
//             title: "Branding Visibility",
//             description:
//                 "Showcase your impact with recognition opportunities such as highlighting your company’s contribution and role in creating change.",
//             icon: "🏢",
//         },
//     ];

//     // Payment Methods Data
//     const paymentMethodsData = [
//         {
//             id: 1,
//             title: "Credit Card",
//             description:
//                 "Make fast and secure payments using your credit card online.",
//             icon: "credit-card",
//         },
//         {
//             id: 2,
//             title: "Bank Transfer",
//             description:
//                 "Easily transfer funds directly from your trusted bank account.",
//             icon: "bank",
//         },
//         {
//             id: 3,
//             title: "QR Code",
//             description:
//                 "Quickly scan a QR code to complete safe payments.",
//             icon: "qr-code",
//         },
//         {
//             id: 4,
//             title: "Digital Wallet",
//             description:
//                 "Pay conveniently with PayPal, Apple Pay, or Google Pay services.",
//             icon: "wallet",
//         },
//     ];


//     const activecampaignsData = [
//         {
//             id: 1,
//             image: card1,
//             title: "Education for All",
//             description:
//                 "Help underprivileged children get access to quality education.",
//             raised: 4500,
//             target: 10000,
//         },
//         {
//             id: 2,
//             image: card2,
//             title: "Clean Water Project",
//             description:
//                 "Providing clean and safe drinking water in rural areas.",
//             raised: 5200,
//             target: 8000,
//         },
//         {
//             id: 3,
//             image: card3,
//             title: "Medical Aid",
//             description:
//                 "Support critical medical treatments for those in need.",
//             raised: 9800,
//             target: 15000,
//         },
//         {
//             id: 4,
//             image: card4,
//             title: "Food for Families",
//             description:
//                 "Providing essential groceries to struggling families.",
//             raised: 7600,
//             target: 12000,
//         },
//         {
//             id: 5,
//             image: card2,
//             title: "Disaster Relief",
//             description:
//                 "Emergency aid for families affected by natural disasters.",
//             raised: 12400,
//             target: 20000,
//         },
//         {
//             id: 6,
//             image: card6,
//             title: "Housing Support",
//             description:
//                 "Helping homeless families with safe housing solutions.",
//             raised: 14700,
//             target: 25000,
//         },
//     ];


//     const transparencyData = [
//         {
//             id: 1,
//             icon: "donate",
//             title: "You Donate",
//             description:
//                 "Your contribution is securely received through our platform.",
//         },
//         {
//             id: 2,
//             icon: "allocation",
//             title: "Allocation",
//             description:
//                 "Funds are allocated to verified charity campaigns.",
//         },
//         {
//             id: 3,
//             icon: "distribution",
//             title: "Distribution",
//             description:
//                 "Money is distributed to provide food, shelter, or healthcare.",
//         },
//         {
//             id: 4,
//             icon: "impact",
//             title: "Impact",
//             description:
//                 "Donors receive updates with photos, stories, and real outcomes.",
//         },
//     ];

//     const impactVideosData = [
//         {
//             id: 1,
//             title: "Our Community Impact",
//             videoUrl: "https://www.youtube.com/embed/QaN6ibm5r-I",
//         },
//         {
//             id: 2,
//             title: "Changing Lives Together",
//             videoUrl: "https://www.youtube.com/embed/EPjhpXTpHjs",
//         },
//         {
//             id: 3,
//             title: "Stories of Hope",
//             videoUrl: "https://www.youtube.com/embed/bdBG5VO01e0",
//         },
//     ];

//     const chooseusData = [
//         {
//             id: 1,
//             icon: "transparency",
//             title: "Transparency",
//             description:
//                 "Powered by blockchain and real-time tracking for every donation.",
//         },
//         {
//             id: 2,
//             icon: "sandi integration",
//             title: "Sandi Integration",
//             description:
//                 "Ensures no duplication of donations and campaign validation.",
//         },
//         {
//             id: 3,
//             icon: "compilance",
//             title: "Compliance",
//             description:
//                 "Fully regulated under RACA guidelines for safe giving.",
//         },
//         {
//             id: 4,
//             icon: "security",
//             title: "Security",
//             description:
//                 "Advanced SSL encryption, AML monitoring & fraud detection.",
//         },
//     ];



//     // Contact Page Data
//     const contactData = {
//         title: "Contact Us",
//         description: "Get in touch with our team.",
//     };

//     // Footer Quick Links
//     const quickLinks = [
//         { name: "Home", path: "/" },
//         { name: "About Us", path: "/about" },
//         { name: "Our Campaigns", path: "/campaigns" },
//         { name: "Donor", path: "/donor" },
//         { name: "Contact", path: "/contact" },
//     ];

//     // Footer Resources
//     const resources = [
//         { name: "FAQ", path: "/faq" },
//         { name: "Blog & News", path: "/blog" },
//         { name: "Documentation", path: "/documentation" },
//         { name: "Support Center", path: "/support" },
//         { name: "Community", path: "/community" },
//     ];

//     // Footer Links
//     const footerLinks = [
//         { name: "Privacy Policy", path: "/privacy-policy" },
//         { name: "Terms of Service", path: "/terms" },
//         { name: "Cookie Policy", path: "/cookie-policy" },
//     ];

//     return (
//         <AppDataContext.Provider
//             value={{
//                 sliderData,
//                 homeHeroSliderData,
//                 trustedCommunityData,
//                 donationImpactData,
//                 verifiedCampaignsData,
//                 platformSandiData,
//                 transformingData,
//                 platformFeaturesData,
//                 usersSayData,
//                 faqData ,
//                 campaignHeroData,
//                 campaignHowItWorksData,
//                 camcampaignsData,
//                 testimonialsData,
//                 changeCtaData, aboutCauseData,
//                 aboutHeroData,
//                 whoWeAreData,
//                 missionData,
//                 sandiData,
//                 missionVisionData,
//                 howItWorksData,
//                 oversightData,
//                 ctaData,
//                 donorData,
//                 sponsorshipData,
//                 paymentMethodsData,
//                 activecampaignsData,
//                 transparencyData,
//                 impactVideosData,
//                 chooseusData,
//                 contactData,
//                 quickLinks,
//                 resources,
//                 footerLinks,
//             }}
//         >
//             {children}
//         </AppDataContext.Provider>
//     );
// };

// export { AppDataContext, AppDataProvider };




// import React, { createContext, useMemo } from "react";
// import { useTranslation } from "react-i18next";

// import enData from "../local/en/data";
// import arData from "../local/ar/data";

// const AppDataContext = createContext();

// const AppDataProvider = ({ children }) => {
//   const { i18n } = useTranslation();

//   const lang = (i18n.resolvedLanguage || i18n.language || "en").split("-")[0];

//   const value = useMemo(() => {
//     if (import.meta.env.DEV) {
//       const enKeys = Object.keys(enData).sort().join(",");
//       const arKeys = Object.keys(arData).sort().join(",");
//       if (enKeys !== arKeys) {
//         console.warn("[i18n] en/ar data shape mismatch — check local/en/data.js vs local/ar/data.js");
//       }
//     }
//     return lang === "ar" ? arData : enData;
//   }, [lang]);

//   return (
//     <AppDataContext.Provider value={value}>
//       {children}
//     </AppDataContext.Provider>
//   );
// };

// export { AppDataContext, AppDataProvider };



import React, { createContext, useMemo } from "react";
import { useTranslation } from "react-i18next";
import enData from "../local/en/data";
import arData from "../local/ar/data";

const AppDataContext = createContext();

const AppDataProvider = ({ children }) => {
  const { i18n } = useTranslation();
  const lang = (i18n.resolvedLanguage || i18n.language || "en").split("-")[0];
  const value = useMemo(() => (lang === "ar" ? arData : enData), [lang]);
  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
};

export { AppDataContext, AppDataProvider };