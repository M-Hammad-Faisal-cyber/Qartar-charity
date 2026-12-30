import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useDashboard } from "../../context/DashboardContext";
import StatCard from "./StatCard";

const Charities = () => {
    const { dashboardData, updateData } = useDashboard();
    const { t } = useTranslation("dashboard");
    const [file, setFile] = useState(null);

    const tv = (val) =>
        val ? t(`values.${val.toLowerCase().replace(/\s+/g, "_")}`, { defaultValue: val }) : "";

    const { stats, campaigns, documents } = dashboardData.charities;

    const handleUpload = (e) => {
        e.preventDefault();
        if (!file) return;

        const updatedDocuments = [...documents, file.name];

        updateData((prev) => ({
            ...prev,
            charities: {
                ...prev.charities,
                documents: updatedDocuments,
                stats: prev.charities.stats.map((s) =>
                    s.label === "Documents Verified" ? { ...s, value: "Yes" } : s
                ),
            },
        }));

        setFile(null);
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-[#4A2E2B]">{t("charity_management")}</h1>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                {stats.map((stat) => (
                    <StatCard key={stat.id} label={tv(stat.label)} value={tv(stat.value)} />
                ))}
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="mb-5 text-lg font-medium text-gray-800">
                    {t("registered_campaigns")}
                </h2>

                <div className="overflow-x-auto rounded-xl">
                    <table className="w-full border-collapse text-start text-sm">
                        <thead>
                            <tr className="bg-[#6B2B2E] text-white">
                                <th className="px-4 py-3.5 font-semibold">{t("campaign")}</th>
                                <th className="px-4 py-3.5 font-semibold">{t("category")}</th>
                                <th className="px-4 py-3.5 font-semibold">{t("raised")}</th>
                                <th className="px-4 py-3.5 font-semibold">{t("goal")}</th>
                                <th className="px-4 py-3.5 font-semibold">{t("status")}</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-300/60">
                            {campaigns.map((c, idx) => (
                                <tr key={c.id} className={idx % 2 === 0 ? "bg-[#F7F3F0]" : "bg-white"}>
                                    <td className="px-4 py-4 text-gray-700">{tv(c.campaign)}</td>
                                    <td className="px-4 py-4 text-gray-700">{tv(c.category)}</td>
                                    <td className="px-4 py-4 text-gray-700">{c.raised}</td>
                                    <td className="px-4 py-4 text-gray-700">{c.goal}</td>
                                    <td className="px-4 py-4 text-gray-700">{tv(c.status)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="mb-2 text-lg font-medium text-gray-800">{t("legal_docs")}</h2>
                <p className="mb-5 text-sm text-gray-600">{t("legal_docs_desc")}</p>

                <form onSubmit={handleUpload} className="space-y-4">
                    <input
                        type="file"
                        onChange={(e) => setFile(e.target.files?.[0] || null)}
                        className="block w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-700 file:me-4 file:rounded-md file:border-0 file:bg-gray-100 file:px-3 file:py-1.5 file:text-sm file:font-medium"
                    />

                    <button
                        type="submit"
                        className="rounded-lg bg-[#6B2B2E] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#552124]"
                    >
                        {t("upload_doc")}
                    </button>
                </form>

                {documents.length > 0 && (
                    <div className="mt-5">
                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                            {t("uploaded_docs")}
                        </p>
                        <ul className="mt-2 flex flex-wrap gap-2">
                            {documents.map((doc, idx) => (
                                <li
                                    key={idx}
                                    className="rounded-full bg-[#F7F3F0] px-3 py-1 text-xs font-medium text-[#6B2B2E]"
                                >
                                    {doc}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Charities;