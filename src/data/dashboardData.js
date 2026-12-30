// src/data/dashboardData.js

export const initialDashboardData = {
    overview: {
        stats: [
            { id: 1, label: "Total Donations", value: "$1.2M" },
            { id: 2, label: "Active Campaigns", value: "45" },
            { id: 3, label: "Registered Charities", value: "120" },
            { id: 4, label: "Beneficiaries", value: "8,540" },
        ],
        donationTrends: [
            { month: "Jan", value: 20000 },
            { month: "Feb", value: 35000 },
            { month: "Mar", value: 28000 },
            { month: "Apr", value: 42000 },
            { month: "May", value: 52000 },
        ],
        topCampaigns: [
            { id: 1, name: "Health Aid", amount: "$250K" },
            { id: 2, name: "Education Fund", amount: "$180K" },
            { id: 3, name: "Relief Packages", amount: "$120K" },
        ],
    },

    donations: [
        {
            id: 1,
            txnId: "TXN-1001",
            donorName: "Qatar Airways",
            campaign: "Education for All",
            amount: "500,000 QAR",
            paymentMethod: "Bank Transfer",
            date: "30-Aug-2025",
            status: "Completed",
        },
        {
            id: 2,
            txnId: "TXN-1002",
            donorName: "Mohammed Abdullah",
            campaign: "Orphan Support",
            amount: "10,000 QAR",
            paymentMethod: "Credit Card",
            date: "28-Aug-2025",
            status: "Pending",
        },
        {
            id: 3,
            txnId: "TXN-1003",
            donorName: "Vodafone Qatar",
            campaign: "Healthcare Aid",
            amount: "1,200,000 QAR",
            paymentMethod: "Mobile Wallet",
            date: "15-Aug-2025",
            status: "Completed",
        },
        {
            id: 4,
            txnId: "TXN-1004",
            donorName: "Fatima Zahra",
            campaign: "Food Distribution",
            amount: "2,000 QAR",
            paymentMethod: "Debit Card",
            date: "01-Sep-2025",
            status: "Failed",
        },
    ],

    donors: [
        {
            id: 1,
            donorId: "DNR-001",
            name: "Qatar Airways",
            type: "Corporate",
            totalDonations: "1,200,000 QAR",
            lastDonation: "15-Aug-2025",
            engagementLevel: "High",
        },
        {
            id: 2,
            donorId: "DNR-002",
            name: "Mohammed Abdullah",
            type: "Individual",
            totalDonations: "25,000 QAR",
            lastDonation: "28-Jul-2025",
            engagementLevel: "Medium",
        },
        {
            id: 3,
            donorId: "DNR-003",
            name: "Vodafone Qatar",
            type: "Corporate",
            totalDonations: "3,500,000 QAR",
            lastDonation: "10-Aug-2025",
            engagementLevel: "Very High",
        },
        {
            id: 4,
            donorId: "DNR-004",
            name: "Fatima Zahra",
            type: "Individual",
            totalDonations: "5,000 QAR",
            lastDonation: "01-Sep-2025",
            engagementLevel: "Low",
        },
    ],

    charities: {
        stats: [
            { id: 1, label: "Total Campaigns", value: "12" },
            { id: 2, label: "Funds Raised", value: "$150,000" },
            { id: 3, label: "Documents Verified", value: "Yes" },
        ],
        campaigns: [
            {
                id: 1,
                campaign: "Health Aid",
                category: "Medical",
                raised: "$25,000",
                goal: "$50,000",
                status: "Approved",
            },
            {
                id: 2,
                campaign: "Education Fund",
                category: "Education",
                raised: "$18,500",
                goal: "$40,000",
                status: "Pending",
            },
            {
                id: 3,
                campaign: "Relief Packages",
                category: "Emergency",
                raised: "$12,000",
                goal: "$20,000",
                status: "Rejected",
            },
        ],
        documents: ["registration_license.pdf"],
    },

    campaigns: [
        {
            id: 1,
            campaign: "Health Aid",
            category: "Medical",
            goal: "$50,000",
            raised: "$25,000",
            status: "Approved",
        },
        {
            id: 2,
            campaign: "Education Fund",
            category: "Education",
            goal: "$40,000",
            raised: "$18,500",
            status: "Pending",
        },
        {
            id: 3,
            campaign: "Relief Packages",
            category: "Emergency",
            goal: "$20,000",
            raised: "$12,000",
            status: "Rejected",
        },
    ],

    authority: {
        stats: [
            { id: 1, label: "Total Donations", value: "$1.2M" },
            { id: 2, label: "Active Campaigns", value: "45" },
            { id: 3, label: "Registered Charities", value: "120" },
            { id: 4, label: "Alerts", value: "3" },
        ],
        approvals: [
            {
                id: 1,
                campaign: "Health Aid",
                charity: "Qatar Red Crescent",
                category: "Medical",
                raised: "$25,000",
                status: "Pending Approval",
            },
            {
                id: 2,
                campaign: "Education Fund",
                charity: "Education Qatar",
                category: "Education",
                raised: "$18,500",
                status: "Approved",
            },
            {
                id: 3,
                campaign: "Relief Packages",
                charity: "Relief Qatar",
                category: "Emergency",
                raised: "$12,000",
                status: "Rejected",
            },
        ],
        alerts: [
            {
                id: 1,
                type: "danger",
                message: "Unusual spike in donations detected for Relief Packages.",
            },
            {
                id: 2,
                type: "warning",
                message: "Delayed reporting by Education Fund campaign.",
            },
        ],
    },

    beneficiaries: [
        {
            id: 1,
            code: "BNF-001",
            name: "Ahmed Khan",
            nationalId: "QA123456789",
            campaign: "Health Aid",
            aidReceived: "Yes",
            status: "Approved",
        },
        {
            id: 2,
            code: "BNF-002",
            name: "Fatima Ali",
            nationalId: "QA987654321",
            campaign: "Education Fund",
            aidReceived: "No",
            status: "Pending",
        },
        {
            id: 3,
            code: "BNF-003",
            name: "Mohammed Saad",
            nationalId: "QA555666777",
            campaign: "Relief Packages",
            aidReceived: "Yes",
            status: "Duplicate Flagged",
        },


    ],


    reports: [
        {
            id: 1,
            reportId: "#RPT-001",
            campaign: "Health Aid",
            generatedOn: "2025-08-01",
            type: "Financial",
            status: "Completed",
        },
        {
            id: 2,
            reportId: "#RPT-002",
            campaign: "Education Fund",
            generatedOn: "2025-08-05",
            type: "Compliance",
            status: "Completed",
        },
        {
            id: 3,
            reportId: "#RPT-003",
            campaign: "Relief Packages",
            generatedOn: "2025-08-10",
            type: "Financial",
            status: "In Progress",
        },
    ],

    settings: {
        profile: {
            fullName: "",
            email: "",
            phone: "",
        },
        preferences: {
            darkMode: false,
            emailNotifications: true,
            smsAlerts: false,
        },
    },
};