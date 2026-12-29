// // src/i18n.js
// import i18n from "i18next";
// import { initReactI18next } from "react-i18next";
// import LanguageDetector from "i18next-browser-languagedetector";

// import enNavbar from "./local/en/navbar";
// import arNavbar from "./local/ar/navbar";

// const resources = {
//   en: { navbar: enNavbar },
//   ar: { navbar: arNavbar },
// };

// i18n
//   .use(LanguageDetector)
//   .use(initReactI18next)
//   .init({
//     resources,
//     fallbackLng: "en",
//     supportedLngs: ["en", "ar"],
//     ns: ["navbar"],
//     defaultNS: "navbar",
//     interpolation: { escapeValue: false },
//     initImmediate: false,
//     detection: {
//       order: ["localStorage", "navigator"],
//       caches: ["localStorage"],
//     },
//   })
//   .then(() => {
//     const normalize = (lng) => (lng || "en").split("-")[0];
//     const updateDirection = (language) => {
//       const lng = normalize(language || i18n.language);
//       document.documentElement.dir = i18n.dir(lng); // 'rtl' for ar
//       document.documentElement.lang = lng;
//     };
//     updateDirection(i18n.language);
//     i18n.on("languageChanged", updateDirection);
//   });

// export default i18n;




// src/i18n.js
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import enNavbar from "./local/en/navbar";
import arNavbar from "./local/ar/navbar";
import enCampaigns from "./local/en/campaigns";
import arCampaigns from "./local/ar/campaigns";

const resources = {
  en: {
    navbar: enNavbar,
    campaigns: enCampaigns,
  },
  ar: {
    navbar: arNavbar,
    campaigns: arCampaigns,
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    supportedLngs: ["en", "ar"],
    ns: ["navbar", "campaigns"],
    defaultNS: "navbar",
    interpolation: { escapeValue: false },
    initImmediate: false,
    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
    },
  })
  .then(() => {
    const normalize = (lng) => (lng || "en").split("-")[0];

    const updateDirection = (language) => {
      const lng = normalize(language || i18n.language);
      document.documentElement.dir = i18n.dir(lng); // 'rtl' for ar
      document.documentElement.lang = lng;
    };

    updateDirection(i18n.language);
    i18n.on("languageChanged", updateDirection);
  });

export default i18n;