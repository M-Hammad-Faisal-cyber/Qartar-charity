import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useDashboard } from "../../context/DashboardContext";

const Campaigns = () => {
    const { dashboardData, updateData } = useDashboard();
    const { t } = useTranslation("dashboard");

    const [form, setForm] = useState({
        name: "",
        category: "Medical",
        goal: "",
    });

    const tv = (val) =>
        val ? t(`values.${val.toLowerCase().replace(/\s+/g, "_")}`, { defaultValue: val }) : "";

    const handleCreate = (e) => {
        e.preventDefault();
        if (!form.name.trim() || !form.goal) return;

        const formattedGoal = `$${Number(form.goal).toLocaleString("en-US")}`;
        const newCampaign = {
            id: Date.now(),
            campaign: form.name,
            category: form.category,
            goal: formattedGoal,
            raised: "$0",
            status: "Pending",
        };

        updateData((prev) => ({
            ...prev,
            campaigns: [...prev.campaigns, newCampaign],
        }));

        setForm({ name: "", category: "Medical", goal: "" });
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-[#4A2E2B]">{t("manage_campaigns")}</h1>

            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="mb-5 text-lg font-medium text-gray-800">
                    {t("create_new_campaign")}
                </h2>

                <form onSubmit={handleCreate} className="space-y-4">
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            {t("campaign_name")}
                        </label>
                        <input
                            type="text"
                            required
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            placeholder={t("placeholder_campaign")}
                            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                        />
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            {t("category")}
                        </label>
                        <select
                            value={form.category}
                            onChange={(e) => setForm({ ...form, category: e.target.value })}
                            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                        >
                            <option value="Medical">{tv("Medical")}</option>
                            <option value="Education">{tv("Education")}</option>
                            <option value="Emergency">{tv("Emergency")}</option>
                            <option value="Food Relief">{tv("Food Relief")}</option>
                        </select>
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            {t("goal_amount")}
                        </label>
                        <input
                            type="number"
                            required
                            value={form.goal}
                            onChange={(e) => setForm({ ...form, goal: e.target.value })}
                            placeholder="50000"
                            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                        />
                    </div>

                    <button
                        type="submit"
                        className="rounded-lg bg-[#6B2B2E] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#552124]"
                    >
                        {t("create_campaign")}
                    </button>
                </form>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="mb-5 text-lg font-medium text-gray-800">
                    {t("existing_campaigns")}
                </h2>

                <div className="overflow-x-auto rounded-xl">
                    <table className="w-full border-collapse text-start text-sm">
                        <thead>
                            <tr className="bg-[#6B2B2E] text-white">
                                <th className="px-4 py-3.5 font-semibold">{t("campaign")}</th>
                                <th className="px-4 py-3.5 font-semibold">{t("category")}</th>
                                <th className="px-4 py-3.5 font-semibold">{t("goal")}</th>
                                <th className="px-4 py-3.5 font-semibold">{t("raised")}</th>
                                <th className="px-4 py-3.5 font-semibold">{t("status")}</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-300/60">
                            {dashboardData.campaigns.map((c, idx) => (
                                <tr key={c.id} className={idx % 2 === 0 ? "bg-[#F7F3F0]" : "bg-white"}>
                                    <td className="px-4 py-4 text-gray-700">{tv(c.campaign)}</td>
                                    <td className="px-4 py-4 text-gray-700">{tv(c.category)}</td>
                                    <td className="px-4 py-4 text-gray-700">{c.goal}</td>
                                    <td className="px-4 py-4 text-gray-700">{c.raised}</td>
                                    <td className="px-4 py-4 text-gray-700">{tv(c.status)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Campaigns;