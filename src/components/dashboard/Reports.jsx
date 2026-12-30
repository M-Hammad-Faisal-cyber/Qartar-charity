// src/components/dashboard/Reports.jsx
import React from "react";
import { useDashboard } from "../../context/DashboardContext";

const Reports = () => {
    const { dashboardData } = useDashboard();

    const handleLogReport = () => {
        console.log("Reports Data:", {
            donations: dashboardData.donations,
            campaigns: dashboardData.campaigns,
            beneficiaries: dashboardData.beneficiaries,
        });
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-[#4A2E2B]">Reports</h1>

            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="mb-3 text-lg font-medium text-gray-800">
                    Platform Reports
                </h2>
                <p className="text-sm text-gray-600">
                    Generate and log compliance, donation, and campaign reports from localStorage.
                </p>

                <button
                    type="button"
                    onClick={handleLogReport}
                    className="mt-5 rounded-lg bg-[#6B2B2E] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#552124]"
                >
                    Log Full Report to Console
                </button>
            </div>
        </div>
    );
};

export default Reports;