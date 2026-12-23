import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import AOS from "aos";

const Dashboard = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        AOS.refreshHard();
    }, [pathname]);

    return (
        <div>
            <h1>Dashboard</h1>
        </div>
    );
};

export default Dashboard;