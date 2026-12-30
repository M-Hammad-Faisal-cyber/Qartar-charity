import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useDashboard } from "../../context/DashboardContext";

const Donors = () => {
    const { dashboardData, updateData } = useDashboard();
    const { t } = useTranslation("dashboard");
    const [showForm, setShowForm] = useState(false);
    const [newDonor, setNewDonor] = useState({
        name: "",
        type: "Individual",
        totalDonations: "0 QAR",
        engagementLevel: "Low",
    });

    const tv = (val) =>
        val ? t(`values.${val.toLowerCase().replace(/\s+/g, "_")}`, { defaultValue: val }) : "";

    const handleAddDonor = (e) => {
        e.preventDefault();
        if (!newDonor.name.trim()) return;

        const nextIdNum = dashboardData.donors.length + 1;
        const donorObj = {
            id: Date.now(),
            donorId: `DNR-${String(nextIdNum).padStart(3, "0")}`,
            name: newDonor.name,
            type: newDonor.type,
            totalDonations: newDonor.totalDonations || "0 QAR",
            lastDonation: new Date()
                .toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })
                .replace(/ /g, "-"),
            engagementLevel: newDonor.engagementLevel,
        };

        updateData((prev) => ({
            ...prev,
            donors: [...prev.donors, donorObj],
        }));

        setNewDonor({
            name: "",
            type: "Individual",
            totalDonations: "0 QAR",
            engagementLevel: "Low",
        });
        setShowForm(false);
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-[#4A2E2B]">{t("donors_title")}</h1>

            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="mb-5 text-lg font-medium text-gray-800">
                    {t("registered_donors")}
                </h2>

                <div className="overflow-x-auto rounded-xl">
                    <table className="w-full border-collapse text-start text-sm">
                        <thead>
                            <tr className="bg-[#6B2B2E] text-white">
                                <th className="px-4 py-3.5 font-semibold">{t("id")}</th>
                                <th className="px-4 py-3.5 font-semibold">{t("donor_name")}</th>
                                <th className="px-4 py-3.5 font-semibold">{t("type")}</th>
                                <th className="px-4 py-3.5 font-semibold">{t("total_donations")}</th>
                                <th className="px-4 py-3.5 font-semibold">{t("last_donation")}</th>
                                <th className="px-4 py-3.5 font-semibold">{t("engagement_level")}</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-300/60">
                            {dashboardData.donors.map((donor, idx) => (
                                <tr key={donor.id} className={idx % 2 === 0 ? "bg-[#F7F3F0]" : "bg-white"}>
                                    <td className="px-4 py-4 text-gray-700">{donor.donorId}</td>
                                    <td className="px-4 py-4 text-gray-700">{donor.name}</td>
                                    <td className="px-4 py-4 text-gray-700">{tv(donor.type)}</td>
                                    <td className="px-4 py-4 text-gray-700">{donor.totalDonations}</td>
                                    <td className="px-4 py-4 text-gray-700">{donor.lastDonation}</td>
                                    <td className="px-4 py-4 text-gray-700">{tv(donor.engagementLevel)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="mb-4 text-lg font-medium text-gray-800">
                    {t("donor_management")}
                </h2>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <button
                        type="button"
                        onClick={() => setShowForm((v) => !v)}
                        className="w-full rounded-lg bg-[#6B2B2E] px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#552124]"
                    >
                        {t("add_new_donor")}
                    </button>

                    <button
                        type="button"
                        onClick={() => console.log("Export Donor Report:", dashboardData.donors)}
                        className="w-full rounded-lg bg-[#0BA045] px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#098a3b]"
                    >
                        {t("export_donor_report")}
                    </button>
                </div>

                {showForm && (
                    <form
                        onSubmit={handleAddDonor}
                        className="mt-6 grid grid-cols-1 gap-4 rounded-xl bg-[#F7F3F0] p-5 sm:grid-cols-2"
                    >
                        <div>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                {t("donor_name")}
                            </label>
                            <input
                                type="text"
                                required
                                value={newDonor.name}
                                onChange={(e) => setNewDonor({ ...newDonor, name: e.target.value })}
                                placeholder={t("placeholder_donor_name")}
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                {t("type")}
                            </label>
                            <select
                                value={newDonor.type}
                                onChange={(e) => setNewDonor({ ...newDonor, type: e.target.value })}
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                            >
                                <option value="Individual">{tv("Individual")}</option>
                                <option value="Corporate">{tv("Corporate")}</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                {t("total_donations")}
                            </label>
                            <input
                                type="text"
                                value={newDonor.totalDonations}
                                onChange={(e) =>
                                    setNewDonor({ ...newDonor, totalDonations: e.target.value })
                                }
                                placeholder={t("placeholder_total_donations")}
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                {t("engagement_level")}
                            </label>
                            <select
                                value={newDonor.engagementLevel}
                                onChange={(e) =>
                                    setNewDonor({ ...newDonor, engagementLevel: e.target.value })
                                }
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                            >
                                <option value="Low">{tv("Low")}</option>
                                <option value="Medium">{tv("Medium")}</option>
                                <option value="High">{tv("High")}</option>
                                <option value="Very High">{tv("Very High")}</option>
                            </select>
                        </div>

                        <div className="sm:col-span-2">
                            <button
                                type="submit"
                                className="rounded-lg bg-[#6B2B2E] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#552124]"
                            >
                                {t("save_donor")}
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};

export default Donors;