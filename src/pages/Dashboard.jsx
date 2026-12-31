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
            
        </div>
    );
};

export default Dashboard;