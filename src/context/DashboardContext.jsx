// src/context/DashboardContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";
import { initialDashboardData } from "../data/dashboardData";

const STORAGE_KEY = "qatar_charity_dashboard_data";

const DashboardContext = createContext();

export const DashboardProvider = ({ children }) => {
    const [dashboardData, setDashboardData] = useState(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                return JSON.parse(saved);
            }
        } catch (err) {
            console.error("Failed to parse dashboard data:", err);
        }
        // Seed localStorage with initial data from data.js
        localStorage.setItem(STORAGE_KEY, JSON.stringify(initialDashboardData));
        return initialDashboardData;
    });

    // Persist & log whenever data changes
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(dashboardData));
        console.log("Dashboard Data Updated (localStorage synced):", dashboardData);
    }, [dashboardData]);

    const updateData = (updater) => {
        setDashboardData((prev) => {
            const next = typeof updater === "function" ? updater(prev) : updater;
            return next;
        });
    };

    const resetDashboardData = () => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(initialDashboardData));
        setDashboardData(initialDashboardData);
        console.log("Dashboard data reset to initial:", initialDashboardData);
    };

    return (
        <DashboardContext.Provider
            value={{
                dashboardData,
                updateData,
                resetDashboardData,
            }}
        >
            {children}
        </DashboardContext.Provider>
    );
};

export const useDashboard = () => useContext(DashboardContext);