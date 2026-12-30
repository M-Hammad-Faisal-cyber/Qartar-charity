import React, { useState } from "react";
import { useDashboard } from "../../context/DashboardContext";
import StatCard from "./StatCard";

const Authority = () => {
    const { dashboardData, updateData } = useDashboard();
    const { stats, approvals, alerts } = dashboardData.authority;

    const [selectedIds, setSelectedIds] = useState([]);

    const toggleSelect = (id) => {
        setSelectedIds((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
        );
    };

    const applyDecision = (decision) => {
        if (selectedIds.length === 0) {
            console.log("No campaigns selected for:", decision);
            return;
        }

        const updatedApprovals = approvals.map((item) =>
            selectedIds.includes(item.id) ? { ...item, status: decision } : item
        );

        updateData((prev) => ({
            ...prev,
            authority: {
                ...prev.authority,
                approvals: updatedApprovals,
            },
        }));

        console.log(`Authority ${decision} applied to IDs:`, selectedIds);
        console.log("Updated approvals:", updatedApprovals);

        setSelectedIds([]);
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-[#4A2E2B]">
                Authority Dashboard
            </h1>

            {/* Stats */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <StatCard key={stat.id} label={stat.label} value={stat.value} />
                ))}
            </div>

            {/* Campaign Approvals */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="mb-5 text-lg font-medium text-gray-800">
                    Campaign Approvals
                </h2>

                <div className="overflow-x-auto rounded-xl">
                    <table className="w-full border-collapse text-left text-sm">
                        <thead>
                            <tr className="bg-[#6B2B2E] text-white">
                                <th className="px-4 py-3.5 font-semibold w-10"></th>
                                <th className="px-4 py-3.5 font-semibold">Campaign</th>
                                <th className="px-4 py-3.5 font-semibold">Charity</th>
                                <th className="px-4 py-3.5 font-semibold">Category</th>
                                <th className="px-4 py-3.5 font-semibold">Raised</th>
                                <th className="px-4 py-3.5 font-semibold">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-300/60">
                            {approvals.map((item, idx) => (
                                <tr
                                    key={item.id}
                                    className={idx % 2 === 0 ? "bg-[#F7F3F0]" : "bg-white"}
                                >
                                    <td className="px-4 py-4">
                                        <input
                                            type="checkbox"
                                            checked={selectedIds.includes(item.id)}
                                            onChange={() => toggleSelect(item.id)}
                                            className="h-4 w-4 accent-[#6B2B2E]"
                                        />
                                    </td>
                                    <td className="px-4 py-4 text-gray-700">{item.campaign}</td>
                                    <td className="px-4 py-4 text-gray-700">{item.charity}</td>
                                    <td className="px-4 py-4 text-gray-700">{item.category}</td>
                                    <td className="px-4 py-4 text-gray-700">{item.raised}</td>
                                    <td className="px-4 py-4 text-gray-700">{item.status}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="mt-5 flex justify-end gap-4">
                    <button
                        type="button"
                        onClick={() => applyDecision("Approved")}
                        className="rounded-lg bg-[#0BA045] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#098a3b]"
                    >
                        Approve Selected
                    </button>

                    <button
                        type="button"
                        onClick={() => applyDecision("Rejected")}
                        className="rounded-lg bg-[#E11D1D] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#c41616]"
                    >
                        Reject Selected
                    </button>
                </div>
            </div>

            {/* Suspicious Activity Alerts */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="mb-4 text-lg font-medium text-gray-800">
                    Suspicious Activity Alerts
                </h2>

                <div className="space-y-3">
                    {alerts.map((alert) => (
                        <div
                            key={alert.id}
                            className={`rounded-lg px-4 py-3.5 text-sm ${
                                alert.type === "danger"
                                    ? "bg-[#FCE4E6] text-[#9E1C24]"
                                    : "bg-[#FCF4CE] text-[#8A6D1F]"
                            }`}
                        >
                            {alert.message}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Authority;