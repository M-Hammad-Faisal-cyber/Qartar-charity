import React from "react";
import { useDashboard } from "../../context/DashboardContext";
import StatCard from "./StatCard";

const DonationTrendsChart = ({ data }) => {
    const width = 600;
    const height = 300;
    const padding = { top: 20, right: 30, bottom: 40, left: 60 };

    const chartW = width - padding.left - padding.right;
    const chartH = height - padding.top - padding.bottom;
    const maxVal = 60000;

    const points = data.map((d, i) => {
        const x = padding.left + (i / (data.length - 1)) * chartW;
        const y = padding.top + chartH - (d.value / maxVal) * chartH;
        return { x, y, ...d };
    });

    // Smooth cubic bezier path for the trend line
    const buildPath = (pts) => {
        if (pts.length === 0) return "";
        let path = `M ${pts[0].x} ${pts[0].y}`;
        for (let i = 0; i < pts.length - 1; i++) {
            const p0 = pts[i];
            const p1 = pts[i + 1];
            const cx1 = p0.x + (p1.x - p0.x) / 2;
            const cy1 = p0.y;
            const cx2 = p0.x + (p1.x - p0.x) / 2;
            const cy2 = p1.y;
            path += ` C ${cx1} ${cy1}, ${cx2} ${cy2}, ${p1.x} ${p1.y}`;
        }
        return path;
    };

    const yTicks = [0, 15000, 30000, 45000, 60000];

    return (
        <svg
            viewBox={`0 0 ${width} ${height}`}
            className="h-auto w-full"
            role="img"
            aria-label="Donation trends chart"
        >
            {/* Horizontal dashed grid lines */}
            {yTicks.map((tick) => {
                const y = padding.top + chartH - (tick / maxVal) * chartH;
                return (
                    <g key={tick}>
                        <line
                            x1={padding.left}
                            x2={width - padding.right}
                            y1={y}
                            y2={y}
                            stroke="#E5E7EB"
                            strokeDasharray="4 4"
                            strokeWidth="1"
                        />
                        <text
                            x={padding.left - 10}
                            y={y + 4}
                            textAnchor="end"
                            className="fill-gray-600"
                            fontSize="12"
                        >
                            {tick}
                        </text>
                    </g>
                );
            })}

            {/* Vertical dashed grid lines */}
            {points.map((p) => (
                <line
                    key={p.month}
                    x1={p.x}
                    x2={p.x}
                    y1={padding.top}
                    y2={padding.top + chartH}
                    stroke="#E5E7EB"
                    strokeDasharray="4 4"
                    strokeWidth="1"
                />
            ))}

            {/* Axes */}
            <line
                x1={padding.left}
                y1={padding.top}
                x2={padding.left}
                y2={padding.top + chartH}
                stroke="#9CA3AF"
                strokeWidth="1.5"
            />
            <line
                x1={padding.left}
                y1={padding.top + chartH}
                x2={width - padding.right}
                y2={padding.top + chartH}
                stroke="#9CA3AF"
                strokeWidth="1.5"
            />

            {/* Curve */}
            <path
                d={buildPath(points)}
                fill="none"
                stroke="#6B2B2E"
                strokeWidth="3"
            />

            {/* Points + X labels */}
            {points.map((p) => (
                <g key={p.month}>
                    <circle
                        cx={p.x}
                        cy={p.y}
                        r="4.5"
                        fill="#FFFFFF"
                        stroke="#6B2B2E"
                        strokeWidth="2.5"
                    />
                    <text
                        x={p.x}
                        y={height - 10}
                        textAnchor="middle"
                        className="fill-gray-700"
                        fontSize="13"
                    >
                        {p.month}
                    </text>
                </g>
            ))}
        </svg>
    );
};

const Overview = () => {
    const { dashboardData } = useDashboard();
    const { stats, donationTrends, topCampaigns } = dashboardData.overview;

    return (
        <div className="space-y-6">
            {/* 4 STAT CARDS */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <StatCard key={stat.id} label={stat.label} value={stat.value} />
                ))}
            </div>

            {/* TRENDS + TOP CAMPAIGNS */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.5fr_1fr]">
                {/* Donation Trends */}
                <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                    <h3 className="mb-4 text-lg font-medium text-gray-800">
                        Donation Trends
                    </h3>
                    <DonationTrendsChart data={donationTrends} />
                </div>

                {/* Top Campaigns */}
                <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                    <h3 className="mb-5 text-lg font-medium text-gray-800">
                        Top Campaigns
                    </h3>

                    <ul className="space-y-4">
                        {topCampaigns.map((campaign) => (
                            <li
                                key={campaign.id}
                                className="flex items-center justify-between text-sm text-gray-800 sm:text-base"
                            >
                                <span>{campaign.name}</span>
                                <span className="font-medium">{campaign.amount}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Overview;