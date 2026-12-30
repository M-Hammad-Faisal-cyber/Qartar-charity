import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useDashboard } from "../../context/DashboardContext";

const Donations = () => {
    const { dashboardData } = useDashboard();
    const { t } = useTranslation("dashboard");
    const [filter, setFilter] = useState("All");

    const donations =
        filter === "All"
            ? dashboardData.donations
            : dashboardData.donations.filter((donation) => donation.status === filter);

    const tv = (value) =>
        value
            ? t(`values.${value.toLowerCase().replace(/\s+/g, "_")}`, {
                  defaultValue: value,
              })
            : "";

    const handleFilter = (status) => {
        setFilter((currentFilter) => (currentFilter === status ? "All" : status));
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-[#4A2E2B]">
                {t("donations_title")}
            </h1>

            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="mb-5 text-lg font-medium text-gray-800">
                    {t("donation_transactions")}
                </h2>

                <div className="overflow-x-auto rounded-xl">
                    <table className="w-full border-collapse text-start text-sm">
                        <thead>
                            <tr className="bg-[#6B2B2E] text-white">
                                <th className="px-4 py-3.5 font-semibold">{t("txn_id")}</th>
                                <th className="px-4 py-3.5 font-semibold">{t("donor_name")}</th>
                                <th className="px-4 py-3.5 font-semibold">{t("campaign")}</th>
                                <th className="px-4 py-3.5 font-semibold">{t("amount")}</th>
                                <th className="px-4 py-3.5 font-semibold">{t("payment_method")}</th>
                                <th className="px-4 py-3.5 font-semibold">{t("date")}</th>
                                <th className="px-4 py-3.5 font-semibold">{t("status")}</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-300/60">
                            {donations.map((donation, index) => (
                                <tr
                                    key={donation.id}
                                    className={index % 2 === 0 ? "bg-[#F7F3F0]" : "bg-white"}
                                >
                                    <td className="px-4 py-4 text-gray-700">{donation.txnId}</td>
                                    <td className="px-4 py-4 text-gray-700">{tv(donation.donorName)}</td>
                                    <td className="px-4 py-4 text-gray-700">{tv(donation.campaign)}</td>
                                    <td className="px-4 py-4 text-gray-700">{donation.amount}</td>
                                    <td className="px-4 py-4 text-gray-700">{tv(donation.paymentMethod)}</td>
                                    <td className="px-4 py-4 text-gray-700">{donation.date}</td>
                                    <td className="px-4 py-4 text-gray-700">{tv(donation.status)}</td>
                                </tr>
                            ))}
                            {donations.length === 0 && (
                                <tr>
                                    <td colSpan="7" className="px-4 py-6 text-center text-gray-500">
                                        {t("no_donations")}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="mb-4 text-lg font-medium text-gray-800">
                    {t("filter_donations")}
                </h2>

                <div className="flex flex-wrap gap-4">
                    {[
                        { status: "Completed", label: "show_completed", color: "bg-[#1D63ED]", ring: "ring-[#1D63ED]" },
                        { status: "Pending", label: "show_pending", color: "bg-[#F5B400]", ring: "ring-[#F5B400]" },
                        { status: "Failed", label: "show_failed", color: "bg-[#E11D1D]", ring: "ring-[#E11D1D]" },
                    ].map(({ status, label, color, ring }) => (
                        <button
                            key={status}
                            type="button"
                            onClick={() => handleFilter(status)}
                            aria-pressed={filter === status}
                            className={`rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition ${color} ${
                                filter === status ? `ring-2 ring-offset-2 ${ring}` : "hover:opacity-90"
                            }`}
                        >
                            {t(label)}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Donations;
