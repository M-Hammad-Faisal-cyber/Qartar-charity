import React from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";

const renderNavIcon = (icon) => {
    const cls = "h-5 w-5 shrink-0";
    switch (icon) {
        case "home":
            return (
                <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10Z" />
                </svg>
            );
        case "heart":
            return (
                <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
                </svg>
            );
        case "donors":
            return (
                <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M12 21s-6-4.35-9-7.5C.5 11 1.5 7 5 7c2 0 3.5 1.2 4 2.5C9.5 8.2 11 7 13 7c3.5 0 4.5 4 2 6.5-3 3.15-9 7.5-9 7.5Z" />
                    <path d="M12 10v6M9 13h6" />
                </svg>
            );
        case "charities":
            return (
                <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <circle cx="9" cy="8" r="3" />
                    <circle cx="16.5" cy="9" r="2.3" />
                    <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
                    <path d="M15.5 14.3c2.4.4 4.3 2.4 4.3 5.7" />
                </svg>
            );
        case "campaigns":
            return (
                <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M14 2.5H6.5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8L14 2.5Z" />
                    <path d="M14 2.5V8h5.5M8 13h8M8 17h6" />
                </svg>
            );
        case "authority":
            return (
                <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
                </svg>
            );
        case "beneficiaries":
            return (
                <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <ellipse cx="12" cy="6" rx="7" ry="3" />
                    <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
                    <path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
                </svg>
            );
        case "reports":
            return (
                <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M14 2.5H6.5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8L14 2.5Z" />
                    <path d="M14 2.5V8h5.5M8 16v-3M12 16V9M16 16v-5" />
                </svg>
            );
        case "settings":
            return (
                <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.2a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.2a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3h.1a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.2a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8v.1a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.2a1.6 1.6 0 0 0-1.4 1Z" />
                </svg>
            );
        default:
            return null;
    }
};

const DashboardLayout = () => {
    const location = useLocation();
    const { t, i18n } = useTranslation("dashboard");

    const navItems = [
        { name: t("nav_overview"), path: "/dashboard", icon: "home" },
        { name: t("nav_donations"), path: "/dashboard/donations", icon: "heart" },
        { name: t("nav_donors"), path: "/dashboard/donors", icon: "donors" },
        { name: t("nav_charities"), path: "/dashboard/charities", icon: "charities" },
        { name: t("nav_campaigns"), path: "/dashboard/campaigns", icon: "campaigns" },
        { name: t("nav_authority"), path: "/dashboard/authority", icon: "authority" },
        { name: t("nav_beneficiaries"), path: "/dashboard/beneficiaries", icon: "beneficiaries" },
        { name: t("nav_reports"), path: "/dashboard/reports", icon: "reports" },
        { name: t("nav_settings"), path: "/dashboard/settings", icon: "settings" },
    ];

    const getPageTitle = () => {
        if (location.pathname === "/dashboard") return t("dashboard");
        const found = navItems.find(
            (n) => n.path !== "/dashboard" && location.pathname.startsWith(n.path)
        );
        return found ? found.name : t("dashboard");
    };

    const toggleLanguage = () => {
        i18n.changeLanguage(i18n.resolvedLanguage === "en" ? "ar" : "en");
    };

    return (
        <div className="flex h-screen w-full overflow-hidden bg-[#F4EFEA]">
            <aside className="fixed left-0 top-0 z-30 flex h-screen w-64 shrink-0 flex-col overflow-y-auto bg-[#6B2B2E] text-white">
                <div className="px-6 pt-7 pb-8">
                    <h1 className="text-2xl font-bold tracking-tight">{t("dashboard")}</h1>
                </div>

                <nav className="flex-1 space-y-2 px-4 pb-8">
                    {navItems.map((item) => {
                        const isActive =
                            item.path === "/dashboard"
                                ? location.pathname === "/dashboard"
                                : location.pathname.startsWith(item.path);

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === "/dashboard"}
                                className={`flex items-center gap-3.5 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                                    isActive
                                        ? "bg-white text-[#6B2B2E] shadow-sm"
                                        : "text-white/90 hover:bg-white/10"
                                }`}
                            >
                                {renderNavIcon(item.icon)}
                                <span>{item.name}</span>
                            </NavLink>
                        );
                    })}
                </nav>
            </aside>

            <div className="ml-64 flex min-w-0 flex-1 flex-col">
                <header className="fixed left-64 right-0 top-0 z-20 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6 lg:px-8">
                    <h2 className="text-lg font-medium text-gray-800">{getPageTitle()}</h2>

                    <div className="flex items-center gap-4">
                        <button
                            type="button"
                            onClick={toggleLanguage}
                            className="rounded-lg border border-gray-300 px-3 py-1 text-sm font-medium text-gray-800 hover:bg-gray-50"
                        >
                            {t("lang_btn")}
                        </button>

                        <button
                            type="button"
                            aria-label={t("notifications")}
                            className="relative text-gray-700 hover:text-[#6B2B2E]"
                        >
                            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                                <path d="M13.7 21a2 2 0 0 1-3.4 0" />
                            </svg>
                            <span className="absolute -end-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-red-500" />
                        </button>

                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#6B2B2E] text-sm font-semibold text-white">
                            A
                        </div>
                    </div>
                </header>

                <main className="mt-16 min-h-0 flex-1 overflow-y-auto p-6 lg:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;