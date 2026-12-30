import React, { useState } from "react";
import { useDashboard } from "../../context/DashboardContext";

const Donations = () => {
    const { dashboardData, updateData } = useDashboard();
    const [filter, setFilter] = useState("All");

    const filteredDonations =
        filter === "All"
            ? dashboardData.donations
            : dashboardData.donations.filter((d) => d.status === filter);

    const handleFilter = (status) => {
        const nextFilter = filter === status ? "All" : status;
        setFilter(nextFilter);

        const result =
            nextFilter === "All"
                ? dashboardData.donations
                : dashboardData.donations.filter((d) => d.status === nextFilter);

        console.log(`Donation filter applied: ${nextFilter}`, result);
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-[#4A2E2B]">Donations</h1>

            {/* Donation Transactions Table */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="mb-5 text-lg font-medium text-gray-800">
                    Donation Transactions
                </h2>

                <div className="overflow-x-auto rounded-xl">
                    <table className="w-full border-collapse text-left text-sm">
                        <thead>
                            <tr className="bg-[#6B2B2E] text-white">
                                <th className="px-4 py-3.5 font-semibold">Txn ID</th>
                                <th className="px-4 py-3.5 font-semibold">Donor Name</th>
                                <th className="px-4 py-3.5 font-semibold">Campaign</th>
                                <th className="px-4 py-3.5 font-semibold">Amount</th>
                                <th className="px-4 py-3.5 font-semibold">Payment Method</th>
                                <th className="px-4 py-3.5 font-semibold">Date</th>
                                <th className="px-4 py-3.5 font-semibold">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-300/60">
                            {filteredDonations.map((txn, idx) => (
                                <tr
                                    key={txn.id}
                                    className={idx % 2 === 0 ? "bg-[#F7F3F0]" : "bg-white"}
                                >
                                    <td className="px-4 py-4 text-gray-700">{txn.txnId}</td>
                                    <td className="px-4 py-4 text-gray-700">{txn.donorName}</td>
                                    <td className="px-4 py-4 text-gray-700">{txn.campaign}</td>
                                    <td className="px-4 py-4 text-gray-700">{txn.amount}</td>
                                    <td className="px-4 py-4 text-gray-700">{txn.paymentMethod}</td>
                                    <td className="px-4 py-4 text-gray-700">{txn.date}</td>
                                    <td className="px-4 py-4 text-gray-700">{txn.status}</td>
                                </tr>
                            ))}
                            {filteredDonations.length === 0 && (
                                <tr>
                                    <td colSpan="7" className="px-4 py-6 text-center text-gray-500">
                                        No donations match this filter.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Filter Donations */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="mb-4 text-lg font-medium text-gray-800">
                    Filter Donations
                </h2>

                <div className="flex flex-wrap gap-4">
                    <button
                        type="button"
                        onClick={() => handleFilter("Completed")}
                        className={`rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition ${
                            filter === "Completed"
                                ? "bg-[#1D63ED] ring-2 ring-[#1D63ED] ring-offset-2"
                                : "bg-[#1D63ED] hover:opacity-90"
                        }`}
                    >
                        Show Completed
                    </button>

                    <button
                        type="button"
                        onClick={() => handleFilter("Pending")}
                        className={`rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition ${
                            filter === "Pending"
                                ? "bg-[#F5B400] ring-2 ring-[#F5B400] ring-offset-2"
                                : "bg-[#F5B400] hover:opacity-90"
                        }`}
                    >
                        Show Pending
                    </button>

                    <button
                        type="button"
                        onClick={() => handleFilter("Failed")}
                        className={`rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition ${
                            filter === "Failed"
                                ? "bg-[#E11D1D] ring-2 ring-[#E11D1D] ring-offset-2"
                                : "bg-[#E11D1D] hover:opacity-90"
                        }`}
                    >
                        Show Failed
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Donations;