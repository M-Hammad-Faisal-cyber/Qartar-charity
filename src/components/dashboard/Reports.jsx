// import React from "react";
// import { useTranslation } from "react-i18next";
// import { useDashboard } from "../../context/DashboardContext";

// const Reports = () => {
//     const { dashboardData } = useDashboard();
//     const { t } = useTranslation("dashboard");

//     const handleLogReport = () => {
//         console.log("Reports Data:", {
//             donations: dashboardData.donations,
//             campaigns: dashboardData.campaigns,
//             beneficiaries: dashboardData.beneficiaries,
//         });
//     };

//     return (
//         <div className="space-y-6">
//             <h1 className="text-2xl font-bold text-[#4A2E2B]">{t("reports_title")}</h1>

//             <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
//                 <h2 className="mb-3 text-lg font-medium text-gray-800">
//                     {t("platform_reports")}
//                 </h2>
//                 <p className="text-sm text-gray-600">{t("platform_reports_desc")}</p>

//                 <button
//                     type="button"
//                     onClick={handleLogReport}
//                     className="mt-5 rounded-lg bg-[#6B2B2E] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#552124]"
//                 >
//                     {t("log_report_btn")}
//                 </button>
//             </div>
//         </div>
//     );
// };

// export default Reports;



import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useDashboard } from "../../context/DashboardContext";

const Reports = () => {
    const { dashboardData, updateData } = useDashboard();
    const { t } = useTranslation("dashboard");

    const reports = dashboardData.reports || [];
    const campaigns = dashboardData.campaigns || [];

    const [campaign, setCampaign] = useState(campaigns[0]?.campaign || "Health Aid");
    const [reportType, setReportType] = useState("Financial");

    // Convert a data value to a translation key slug: "Health Aid" → "health_aid"
    const translateValue = (val) => {
        if (!val) return "";
        const slug = val
            .toLowerCase()
            .replace(/\s+/g, "_")
            .replace(/[^a-z0-9_]/g, "");
        return t(`values.${slug}`, val);
    };

    const handleGenerate = (e) => {
        e.preventDefault();

        const nextNum = reports.length + 1;
        const today = new Date().toISOString().split("T")[0];

        const newReport = {
            id: Date.now(),
            reportId: `#RPT-${String(nextNum).padStart(3, "0")}`,
            campaign,
            generatedOn: today,
            type: reportType,
            status: "In Progress",
        };

        updateData((prev) => ({
            ...prev,
            reports: [...(prev.reports || []), newReport],
        }));

        console.log("Report Generated (saved to localStorage):", newReport);
    };

    const handleDownloadPDF = () => {
        console.log("Download PDF — Reports:", reports);
    };

    const handleExportExcel = () => {
        console.log("Export Excel — Reports:", reports);
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-[#4A2E2B]">
                {t("reports_title")}
            </h1>

            {/* Generate New Report */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="mb-5 text-lg font-medium text-gray-800">
                    {t("generate_new_report")}
                </h2>

                <form
                    onSubmit={handleGenerate}
                    className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr_auto] lg:items-end"
                >
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            {t("campaign")}
                        </label>
                        <select
                            value={campaign}
                            onChange={(e) => setCampaign(e.target.value)}
                            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                        >
                            {campaigns.map((c) => (
                                <option key={c.id} value={c.campaign}>
                                    {translateValue(c.campaign)}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            {t("report_type")}
                        </label>
                        <select
                            value={reportType}
                            onChange={(e) => setReportType(e.target.value)}
                            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                        >
                            <option value="Financial">
                                {translateValue("Financial")}
                            </option>
                            <option value="Compliance">
                                {translateValue("Compliance")}
                            </option>
                            <option value="Audit">
                                {translateValue("Audit")}
                            </option>
                        </select>
                    </div>

                    <button
                        type="submit"
                        className="rounded-lg bg-[#6B2B2E] px-10 py-2.5 text-sm font-semibold text-white transition hover:bg-[#552124]"
                    >
                        {t("generate_btn")}
                    </button>
                </form>
            </div>

            {/* Generated Reports */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="mb-5 text-lg font-medium text-gray-800">
                    {t("generated_reports")}
                </h2>

                <div className="overflow-x-auto rounded-xl">
                    <table className="w-full border-collapse text-left text-sm">
                        <thead>
                            <tr className="bg-[#6B2B2E] text-white">
                                <th className="px-4 py-3.5 font-semibold">
                                    {t("report_id")}
                                </th>
                                <th className="px-4 py-3.5 font-semibold">
                                    {t("campaign")}
                                </th>
                                <th className="px-4 py-3.5 font-semibold">
                                    {t("generated_on")}
                                </th>
                                <th className="px-4 py-3.5 font-semibold">
                                    {t("report_type")}
                                </th>
                                <th className="px-4 py-3.5 font-semibold">
                                    {t("status")}
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-300/60">
                            {reports.map((r, idx) => (
                                <tr
                                    key={r.id}
                                    className={
                                        idx % 2 === 0 ? "bg-[#F7F3F0]" : "bg-white"
                                    }
                                >
                                    <td className="px-4 py-4 text-gray-700">
                                        {r.reportId}
                                    </td>
                                    <td className="px-4 py-4 text-gray-700">
                                        {translateValue(r.campaign)}
                                    </td>
                                    <td className="px-4 py-4 text-gray-700">
                                        {r.generatedOn}
                                    </td>
                                    <td className="px-4 py-4 text-gray-700">
                                        {translateValue(r.type)}
                                    </td>
                                    <td className="px-4 py-4 text-gray-700">
                                        {translateValue(r.status)}
                                    </td>
                                </tr>
                            ))}

                            {reports.length === 0 && (
                                <tr>
                                    <td
                                        colSpan="5"
                                        className="px-4 py-6 text-center text-gray-500"
                                    >
                                        {t("no_reports")}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="mt-5 flex justify-end gap-4">
                    <button
                        type="button"
                        onClick={handleDownloadPDF}
                        className="rounded-lg bg-[#1D63ED] px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
                    >
                        {t("download_pdf")}
                    </button>

                    <button
                        type="button"
                        onClick={handleExportExcel}
                        className="rounded-lg bg-[#0BA045] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#098a3b]"
                    >
                        {t("export_excel")}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Reports;