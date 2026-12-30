import React from "react";

const StatCard = ({ label, value }) => {
    return (
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-gray-500">{label}</p>
            <p className="mt-2 text-2xl font-bold text-[#6B2B2E] sm:text-3xl">
                {value}
            </p>
        </div>
    );
};

export default StatCard;