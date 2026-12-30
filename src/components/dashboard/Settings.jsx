// import React from "react";
// import { useTranslation } from "react-i18next";
// import { useDashboard } from "../../context/DashboardContext";

// const Settings = () => {
//     const { resetDashboardData } = useDashboard();
//     const { t } = useTranslation("dashboard");

//     return (
//         <div className="space-y-6">
//             <h1 className="text-2xl font-bold text-[#4A2E2B]">{t("settings_title")}</h1>

//             <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
//                 <h2 className="mb-3 text-lg font-medium text-gray-800">
//                     {t("data_settings")}
//                 </h2>
//                 <p className="mb-5 text-sm text-gray-600">
//                     {t("data_settings_desc_1")}{" "}
//                     <code className="rounded bg-gray-100 px-1.5 py-0.5 text-xs">
//                         dashboardData.js
//                     </code>
//                     {t("data_settings_desc_2")}
//                 </p>

//                 <button
//                     type="button"
//                     onClick={resetDashboardData}
//                     className="rounded-lg bg-[#E11D1D] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#c41616]"
//                 >
//                     {t("reset_btn")}
//                 </button>
//             </div>
//         </div>
//     );
// };

// export default Settings;



import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useDashboard } from "../../context/DashboardContext";

const Settings = () => {
    const { dashboardData, updateData, resetDashboardData } = useDashboard();
    const { t } = useTranslation("dashboard");

    const settings = dashboardData.settings || {
        profile: { fullName: "", email: "", phone: "" },
        preferences: {
            darkMode: false,
            emailNotifications: true,
            smsAlerts: false,
        },
    };

    // Profile form
    const [profile, setProfile] = useState({
        fullName: settings.profile?.fullName || "",
        email: settings.profile?.email || "",
        phone: settings.profile?.phone || "",
    });

    // Password form
    const [password, setPassword] = useState({
        current: "",
        next: "",
        confirm: "",
    });

    // Keep form in sync if dashboard data changes externally (e.g. after reset)
    useEffect(() => {
        setProfile({
            fullName: settings.profile?.fullName || "",
            email: settings.profile?.email || "",
            phone: settings.profile?.phone || "",
        });
    }, [settings.profile?.fullName, settings.profile?.email, settings.profile?.phone]);

    const handleProfileSave = (e) => {
        e.preventDefault();

        updateData((prev) => ({
            ...prev,
            settings: {
                ...(prev.settings || {}),
                profile,
            },
        }));

        console.log("Profile Settings Saved (localStorage):", profile);
    };

    const handlePasswordUpdate = (e) => {
        e.preventDefault();

        if (password.next !== password.confirm) {
            console.log("Password mismatch — update cancelled");
            return;
        }

        console.log("Password Update Request:", {
            current: "***",
            new: "***",
            status: "success",
        });

        setPassword({ current: "", next: "", confirm: "" });
    };

    const handleTogglePreference = (key) => {
        const nextPreferences = {
            ...settings.preferences,
            [key]: !settings.preferences[key],
        };

        updateData((prev) => ({
            ...prev,
            settings: {
                ...(prev.settings || {}),
                preferences: nextPreferences,
            },
        }));

        console.log(`Preference "${key}" changed to:`, nextPreferences[key]);
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-[#4A2E2B]">
                {t("settings_title")}
            </h1>

            {/* PROFILE SETTINGS */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="mb-5 text-lg font-medium text-gray-800">
                    {t("profile_settings")}
                </h2>

                <form onSubmit={handleProfileSave} className="space-y-4">
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            {t("full_name")}
                        </label>
                        <input
                            type="text"
                            value={profile.fullName}
                            onChange={(e) =>
                                setProfile({ ...profile, fullName: e.target.value })
                            }
                            placeholder={t("placeholder_profile_name")}
                            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                        />
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            {t("email")}
                        </label>
                        <input
                            type="email"
                            value={profile.email}
                            onChange={(e) =>
                                setProfile({ ...profile, email: e.target.value })
                            }
                            placeholder={t("placeholder_email")}
                            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                        />
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            {t("phone")}
                        </label>
                        <input
                            type="text"
                            value={profile.phone}
                            onChange={(e) =>
                                setProfile({ ...profile, phone: e.target.value })
                            }
                            placeholder="+974 1234 5678"
                            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                        />
                    </div>

                    <button
                        type="submit"
                        className="rounded-lg bg-[#6B2B2E] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#552124]"
                    >
                        {t("save_changes")}
                    </button>
                </form>
            </div>

            {/* SECURITY SETTINGS */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="mb-5 text-lg font-medium text-gray-800">
                    {t("security_settings")}
                </h2>

                <form onSubmit={handlePasswordUpdate} className="space-y-4">
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            {t("current_password")}
                        </label>
                        <input
                            type="password"
                            value={password.current}
                            onChange={(e) =>
                                setPassword({ ...password, current: e.target.value })
                            }
                            placeholder={t("placeholder_current_password")}
                            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                        />
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            {t("new_password")}
                        </label>
                        <input
                            type="password"
                            value={password.next}
                            onChange={(e) =>
                                setPassword({ ...password, next: e.target.value })
                            }
                            placeholder={t("placeholder_new_password")}
                            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                        />
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            {t("confirm_new_password")}
                        </label>
                        <input
                            type="password"
                            value={password.confirm}
                            onChange={(e) =>
                                setPassword({ ...password, confirm: e.target.value })
                            }
                            placeholder={t("placeholder_confirm_password")}
                            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                        />
                    </div>

                    <button
                        type="submit"
                        className="rounded-lg bg-[#1D63ED] px-6 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
                    >
                        {t("update_password")}
                    </button>
                </form>
            </div>

            {/* PREFERENCES */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="mb-5 text-lg font-medium text-gray-800">
                    {t("preferences")}
                </h2>

                <div className="space-y-4">
                    <label className="flex cursor-pointer items-center justify-between">
                        <span className="text-sm text-gray-700">
                            {t("enable_dark_mode")}
                        </span>
                        <input
                            type="checkbox"
                            checked={settings.preferences.darkMode}
                            onChange={() => handleTogglePreference("darkMode")}
                            className="h-5 w-5 cursor-pointer accent-[#1D63ED]"
                        />
                    </label>

                    <label className="flex cursor-pointer items-center justify-between">
                        <span className="text-sm text-gray-700">
                            {t("email_notifications")}
                        </span>
                        <input
                            type="checkbox"
                            checked={settings.preferences.emailNotifications}
                            onChange={() => handleTogglePreference("emailNotifications")}
                            className="h-5 w-5 cursor-pointer accent-[#1D63ED]"
                        />
                    </label>

                    <label className="flex cursor-pointer items-center justify-between">
                        <span className="text-sm text-gray-700">
                            {t("sms_alerts")}
                        </span>
                        <input
                            type="checkbox"
                            checked={settings.preferences.smsAlerts}
                            onChange={() => handleTogglePreference("smsAlerts")}
                            className="h-5 w-5 cursor-pointer accent-[#1D63ED]"
                        />
                    </label>
                </div>
            </div>

            {/* DATA SETTINGS — kept from your original component */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="mb-3 text-lg font-medium text-gray-800">
                    {t("data_settings")}
                </h2>
                <p className="mb-5 text-sm text-gray-600">
                    {t("data_settings_desc_1")}{" "}
                    <code className="rounded bg-gray-100 px-1.5 py-0.5 text-xs">
                        dashboardData.js
                    </code>
                    {t("data_settings_desc_2")}
                </p>

                <button
                    type="button"
                    onClick={resetDashboardData}
                    className="rounded-lg bg-[#E11D1D] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#c41616]"
                >
                    {t("reset_btn")}
                </button>
            </div>
        </div>
    );
};

export default Settings;