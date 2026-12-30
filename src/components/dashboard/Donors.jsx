import React, { useState } from "react";
import { useDashboard } from "../../context/DashboardContext";

const Donors = () => {
    const { dashboardData, updateData } = useDashboard();
    const [showForm, setShowForm] = useState(false);
    const [newDonor, setNewDonor] = useState({
        name: "",
        type: "Individual",
        totalDonations: "0 QAR",
        engagementLevel: "Low",
    });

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
            lastDonation: new Date().toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
            }).replace(/ /g, "-"),
            engagementLevel: newDonor.engagementLevel,
        };

        updateData((prev) => ({
            ...prev,
            donors: [...prev.donors, donorObj],
        }));

        console.log("New Donor Added to localStorage:", donorObj);
        setNewDonor({
            name: "",
            type: "Individual",
            totalDonations: "0 QAR",
            engagementLevel: "Low",
        });
        setShowForm(false);
    };

    const handleExport = () => {
        console.log("Export Donor Report — Data:", dashboardData.donors);
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-[#4A2E2B]">Donors</h1>

            {/* Registered Donors */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="mb-5 text-lg font-medium text-gray-800">
                    Registered Donors
                </h2>

                <div className="overflow-x-auto rounded-xl">
                    <table className="w-full border-collapse text-left text-sm">
                        <thead>
                            <tr className="bg-[#6B2B2E] text-white">
                                <th className="px-4 py-3.5 font-semibold">ID</th>
                                <th className="px-4 py-3.5 font-semibold">Donor Name</th>
                                <th className="px-4 py-3.5 font-semibold">Type</th>
                                <th className="px-4 py-3.5 font-semibold">Total Donations</th>
                                <th className="px-4 py-3.5 font-semibold">Last Donation</th>
                                <th className="px-4 py-3.5 font-semibold">Engagement Level</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-300/60">
                            {dashboardData.donors.map((donor, idx) => (
                                <tr
                                    key={donor.id}
                                    className={idx % 2 === 0 ? "bg-[#F7F3F0]" : "bg-white"}
                                >
                                    <td className="px-4 py-4 text-gray-700">{donor.donorId}</td>
                                    <td className="px-4 py-4 text-gray-700">{donor.name}</td>
                                    <td className="px-4 py-4 text-gray-700">{donor.type}</td>
                                    <td className="px-4 py-4 text-gray-700">{donor.totalDonations}</td>
                                    <td className="px-4 py-4 text-gray-700">{donor.lastDonation}</td>
                                    <td className="px-4 py-4 text-gray-700">{donor.engagementLevel}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Donor Management */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="mb-4 text-lg font-medium text-gray-800">
                    Donor Management
                </h2>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <button
                        type="button"
                        onClick={() => setShowForm((v) => !v)}
                        className="w-full rounded-lg bg-[#6B2B2E] px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#552124]"
                    >
                        Add New Donor
                    </button>

                    <button
                        type="button"
                        onClick={handleExport}
                        className="w-full rounded-lg bg-[#0BA045] px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#098a3b]"
                    >
                        Export Donor Report
                    </button>
                </div>

                {showForm && (
                    <form
                        onSubmit={handleAddDonor}
                        className="mt-6 grid grid-cols-1 gap-4 rounded-xl bg-[#F7F3F0] p-5 sm:grid-cols-2"
                    >
                        <div>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                Donor Name
                            </label>
                            <input
                                type="text"
                                required
                                value={newDonor.name}
                                onChange={(e) =>
                                    setNewDonor({ ...newDonor, name: e.target.value })
                                }
                                placeholder="e.g. Al Jazeera Media"
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                Type
                            </label>
                            <select
                                value={newDonor.type}
                                onChange={(e) =>
                                    setNewDonor({ ...newDonor, type: e.target.value })
                                }
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                            >
                                <option value="Individual">Individual</option>
                                <option value="Corporate">Corporate</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                Total Donations
                            </label>
                            <input
                                type="text"
                                value={newDonor.totalDonations}
                                onChange={(e) =>
                                    setNewDonor({ ...newDonor, totalDonations: e.target.value })
                                }
                                placeholder="e.g. 50,000 QAR"
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                Engagement Level
                            </label>
                            <select
                                value={newDonor.engagementLevel}
                                onChange={(e) =>
                                    setNewDonor({
                                        ...newDonor,
                                        engagementLevel: e.target.value,
                                    })
                                }
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                            >
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                                <option value="Very High">Very High</option>
                            </select>
                        </div>

                        <div className="sm:col-span-2">
                            <button
                                type="submit"
                                className="rounded-lg bg-[#6B2B2E] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#552124]"
                            >
                                Save Donor
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};

export default Donors;