import React, { useState } from "react";
import { useDashboard } from "../../context/DashboardContext";

const Beneficiaries = () => {
    const { dashboardData, updateData } = useDashboard();
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({
        name: "",
        nationalId: "",
        campaign: "Health Aid",
        aidReceived: "No",
    });

    const handleAdd = (e) => {
        e.preventDefault();
        if (!form.name.trim() || !form.nationalId.trim()) return;

        const nextNum = dashboardData.beneficiaries.length + 1;
        const newBeneficiary = {
            id: Date.now(),
            code: `BNF-${String(nextNum).padStart(3, "0")}`,
            name: form.name,
            nationalId: form.nationalId,
            campaign: form.campaign,
            aidReceived: form.aidReceived,
            status: "Pending",
        };

        updateData((prev) => ({
            ...prev,
            beneficiaries: [...prev.beneficiaries, newBeneficiary],
        }));

        console.log("New Beneficiary Added to localStorage:", newBeneficiary);

        setForm({ name: "", nationalId: "", campaign: "Health Aid", aidReceived: "No" });
        setShowForm(false);
    };

    const handleSync = () => {
        console.log("Syncing beneficiaries with Sandi:", dashboardData.beneficiaries);
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-[#4A2E2B]">Beneficiaries</h1>

            {/* Sandi Synced Beneficiaries */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="mb-5 text-lg font-medium text-gray-800">
                    Sandi Synced Beneficiaries
                </h2>

                <div className="overflow-x-auto rounded-xl">
                    <table className="w-full border-collapse text-left text-sm">
                        <thead>
                            <tr className="bg-[#6B2B2E] text-white">
                                <th className="px-4 py-3.5 font-semibold">ID</th>
                                <th className="px-4 py-3.5 font-semibold">Name</th>
                                <th className="px-4 py-3.5 font-semibold">National ID</th>
                                <th className="px-4 py-3.5 font-semibold">Campaign</th>
                                <th className="px-4 py-3.5 font-semibold">Aid Received</th>
                                <th className="px-4 py-3.5 font-semibold">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-300/60">
                            {dashboardData.beneficiaries.map((b, idx) => (
                                <tr
                                    key={b.id}
                                    className={idx % 2 === 0 ? "bg-[#F7F3F0]" : "bg-white"}
                                >
                                    <td className="px-4 py-4 text-gray-700">{b.code}</td>
                                    <td className="px-4 py-4 text-gray-700">{b.name}</td>
                                    <td className="px-4 py-4 text-gray-700">{b.nationalId}</td>
                                    <td className="px-4 py-4 text-gray-700">{b.campaign}</td>
                                    <td className="px-4 py-4 text-gray-700">{b.aidReceived}</td>
                                    <td className="px-4 py-4 text-gray-700">{b.status}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Manage Beneficiaries */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="mb-4 text-lg font-medium text-gray-800">
                    Manage Beneficiaries
                </h2>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <button
                        type="button"
                        onClick={() => setShowForm((v) => !v)}
                        className="w-full rounded-lg bg-[#6B2B2E] px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#552124]"
                    >
                        Add New Beneficiary
                    </button>

                    <button
                        type="button"
                        onClick={handleSync}
                        className="w-full rounded-lg bg-[#0BA045] px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#098a3b]"
                    >
                        Sync with Sandi
                    </button>
                </div>

                {showForm && (
                    <form
                        onSubmit={handleAdd}
                        className="mt-6 grid grid-cols-1 gap-4 rounded-xl bg-[#F7F3F0] p-5 sm:grid-cols-2"
                    >
                        <div>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                Full Name
                            </label>
                            <input
                                type="text"
                                required
                                value={form.name}
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                                placeholder="e.g. Omar Hassan"
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                National ID
                            </label>
                            <input
                                type="text"
                                required
                                value={form.nationalId}
                                onChange={(e) =>
                                    setForm({ ...form, nationalId: e.target.value })
                                }
                                placeholder="QA123456789"
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                Campaign
                            </label>
                            <select
                                value={form.campaign}
                                onChange={(e) =>
                                    setForm({ ...form, campaign: e.target.value })
                                }
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                            >
                                <option value="Health Aid">Health Aid</option>
                                <option value="Education Fund">Education Fund</option>
                                <option value="Relief Packages">Relief Packages</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                Aid Received
                            </label>
                            <select
                                value={form.aidReceived}
                                onChange={(e) =>
                                    setForm({ ...form, aidReceived: e.target.value })
                                }
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                            >
                                <option value="No">No</option>
                                <option value="Yes">Yes</option>
                            </select>
                        </div>

                        <div className="sm:col-span-2">
                            <button
                                type="submit"
                                className="rounded-lg bg-[#6B2B2E] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#552124]"
                            >
                                Save Beneficiary
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};

export default Beneficiaries;