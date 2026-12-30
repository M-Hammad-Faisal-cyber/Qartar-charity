// src/components/dashboard/Settings.jsx
import React from "react";
import { useDashboard } from "../../context/DashboardContext";

const Settings = () => {
    const { resetDashboardData } = useDashboard();

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-[#4A2E2B]">Settings</h1>

            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="mb-3 text-lg font-medium text-gray-800">
                    Dashboard Data Settings
                </h2>
                <p className="mb-5 text-sm text-gray-600">
                    Reset all localStorage changes back to the initial data from{" "}
                    <code className="rounded bg-gray-100 px-1.5 py-0.5 text-xs">
                        dashboardData.js
                    </code>.
                </p>

                <button
                    type="button"
                    onClick={resetDashboardData}
                    className="rounded-lg bg-[#E11D1D] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#c41616]"
                >
                    Reset Dashboard Data
                </button>
            </div>
        </div>
    );
};

export default Settings;