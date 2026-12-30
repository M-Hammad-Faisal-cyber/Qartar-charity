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