import React, { useState } from "react";
import { useDashboard } from "../../context/DashboardContext";
import StatCard from "./StatCard";

const Charities = () => {
    const { dashboardData, updateData } = useDashboard();
    const [file, setFile] = useState(null);

    const { stats, campaigns, documents } = dashboardData.charities;

    const handleUpload = (e) => {
        e.preventDefault();
        if (!file) {
            console.log("No file selected for upload.");
            return;
        }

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

        console.log("Uploaded Document:", {
            fileName: file.name,
            allDocuments: updatedDocuments,
        });

        setFile(null);
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-[#4A2E2B]">
                Charity Management
            </h1>

            {/* Stats */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                {stats.map((stat) => (
                    <StatCard key={stat.id} label={stat.label} value={stat.value} />
                ))}
            </div>

            {/* Registered Campaigns */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="mb-5 text-lg font-medium text-gray-800">
                    Registered Campaigns
                </h2>

                <div className="overflow-x-auto rounded-xl">
                    <table className="w-full border-collapse text-left text-sm">
                        <thead>
                            <tr className="bg-[#6B2B2E] text-white">
                                <th className="px-4 py-3.5 font-semibold">Campaign</th>
                                <th className="px-4 py-3.5 font-semibold">Category</th>
                                <th className="px-4 py-3.5 font-semibold">Raised</th>
                                <th className="px-4 py-3.5 font-semibold">Goal</th>
                                <th className="px-4 py-3.5 font-semibold">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-300/60">
                            {campaigns.map((c, idx) => (
                                <tr
                                    key={c.id}
                                    className={idx % 2 === 0 ? "bg-[#F7F3F0]" : "bg-white"}
                                >
                                    <td className="px-4 py-4 text-gray-700">{c.campaign}</td>
                                    <td className="px-4 py-4 text-gray-700">{c.category}</td>
                                    <td className="px-4 py-4 text-gray-700">{c.raised}</td>
                                    <td className="px-4 py-4 text-gray-700">{c.goal}</td>
                                    <td className="px-4 py-4 text-gray-700">{c.status}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Legal Documents & Licenses */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="mb-2 text-lg font-medium text-gray-800">
                    Legal Documents & Licenses
                </h2>

                <p className="mb-5 text-sm text-gray-600">
                    Upload your organization's registration documents, licenses, and
                    compliance reports for Authority review.
                </p>

                <form onSubmit={handleUpload} className="space-y-4">
                    <input
                        type="file"
                        onChange={(e) => setFile(e.target.files?.[0] || null)}
                        className="block w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-700 file:mr-4 file:rounded-md file:border-0 file:bg-gray-100 file:px-3 file:py-1.5 file:text-sm file:font-medium"
                    />

                    <button
                        type="submit"
                        className="rounded-lg bg-[#6B2B2E] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#552124]"
                    >
                        Upload Document
                    </button>
                </form>

                {documents.length > 0 && (
                    <div className="mt-5">
                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                            Uploaded Documents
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