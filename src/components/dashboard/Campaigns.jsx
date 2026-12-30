import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useDashboard } from "../../context/DashboardContext";

const CATEGORY_OPTIONS = ["Medical", "Education", "Emergency", "Food Relief"];
const STATUS_OPTIONS = ["Approved", "Pending", "Rejected"];

const Campaigns = () => {
    const { dashboardData, updateData } = useDashboard();
    const { t } = useTranslation("dashboard");

    const [searchQuery, setSearchQuery] = useState("");

    // Modal state — "add" | "view" | "edit" | "delete" | null
    const [modal, setModal] = useState({ mode: null, data: null });

    const tv = (val) =>
        val
            ? t(`values.${val.toLowerCase().replace(/\s+/g, "_")}`, {
                  defaultValue: val,
              })
            : "";

    const campaigns = dashboardData.campaigns || [];

    // ---------------- Search pipeline ----------------
    const filteredCampaigns = !searchQuery.trim()
        ? campaigns
        : campaigns.filter((c) => {
              const q = searchQuery.trim().toLowerCase();
              const fields = [
                  c.campaign,
                  tv(c.campaign),
                  c.category,
                  tv(c.category),
                  c.goal,
                  c.raised,
                  c.status,
                  tv(c.status),
              ];
              return fields.some((f) => String(f).toLowerCase().includes(q));
          });

    const isFiltering = searchQuery.trim() !== "";
    const handleClearSearch = () => setSearchQuery("");

    // ---------------- Modal handlers ----------------
    const openAdd = () =>
        setModal({
            mode: "add",
            data: { name: "", category: "Medical", goal: "" },
        });

    const openView = (c) => setModal({ mode: "view", data: c });
    const openEdit = (c) => setModal({ mode: "edit", data: { ...c } });
    const openDelete = (c) => setModal({ mode: "delete", data: c });
    const closeModal = () => setModal({ mode: null, data: null });

    const updateField = (field, value) => {
        setModal((m) => ({ ...m, data: { ...m.data, [field]: value } }));
    };

    // ---------------- Actions ----------------
    const handleSaveAdd = (e) => {
        e.preventDefault();
        if (!modal.data.name.trim() || !modal.data.goal) return;

        const formattedGoal = `$${Number(modal.data.goal).toLocaleString("en-US")}`;
        const newCampaign = {
            id: Date.now(),
            campaign: modal.data.name,
            category: modal.data.category,
            goal: formattedGoal,
            raised: "$0",
            status: "Pending",
        };

        updateData((prev) => ({
            ...prev,
            campaigns: [...prev.campaigns, newCampaign],
        }));

        console.log("New Campaign Created (saved to localStorage):", newCampaign);
        closeModal();
    };

    const handleSaveEdit = () => {
        updateData((prev) => ({
            ...prev,
            campaigns: prev.campaigns.map((c) =>
                c.id === modal.data.id ? modal.data : c
            ),
        }));
        console.log("Campaign updated (saved to localStorage):", modal.data);
        closeModal();
    };

    const handleConfirmDelete = () => {
        const id = modal.data.id;
        updateData((prev) => ({
            ...prev,
            campaigns: prev.campaigns.filter((c) => c.id !== id),
        }));
        console.log("Campaign deleted (removed from localStorage), id:", id);
        closeModal();
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-[#4A2E2B]">
                {t("manage_campaigns")}
            </h1>

            {/* ==========================================================
                BRANDED QATAR CHARITY NOTE — replaces old form
               ========================================================== */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#6B2B2E] via-[#7D2B2E] to-[#4A2E2B] p-6 text-white shadow-lg sm:p-8">

                {/* Decorative circles */}
                <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/5" />
                <div className="pointer-events-none absolute -bottom-14 -left-10 h-36 w-36 rounded-full bg-white/5" />
                <div className="pointer-events-none absolute right-1/3 top-1/2 h-24 w-24 rounded-full bg-white/[0.04]" />

                <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

                    <div className="max-w-2xl">

                        {/* Badge */}
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
                            <svg
                                className="h-3.5 w-3.5"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
                                <circle cx="12" cy="12" r="3.5" />
                            </svg>
                            {t("banner_badge", "Qatar Charity")}
                        </span>

                        {/* Heading */}
                        <h2 className="mt-3 text-xl font-bold leading-tight sm:text-2xl lg:text-3xl">
                            {t(
                                "banner_heading",
                                "Amplify Your Mission. Ignite Hope."
                            )}
                        </h2>

                        {/* Description */}
                        <p className="mt-2.5 text-sm leading-6 text-white/85 sm:text-base sm:leading-7">
                            {t(
                                "banner_description",
                                "Every campaign you launch reaches thousands of verified donors across Qatar through RACA-approved, Sandi-integrated channels."
                            )}{" "}
                            <span className="font-semibold text-white">
                                {t(
                                    "banner_description_strong",
                                    "Together, let's build a more generous tomorrow."
                                )}
                            </span>
                        </p>
                    </div>

                    {/* CTA — Create New Campaign */}
                    <button
                        type="button"
                        onClick={openAdd}
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#6B2B2E] shadow-md transition hover:bg-gray-50 hover:shadow-lg sm:text-base"
                    >
                        <svg
                            className="h-4 w-4"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M12 5v14M5 12h14" />
                        </svg>
                        {t("create_new_campaign")}
                    </button>

                </div>
            </div>

            {/* ==========================================================
                EXISTING CAMPAIGNS — search + actions
               ========================================================== */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

                {/* Header row — heading + search */}
                <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <h2 className="text-lg font-medium text-gray-800">
                        {t("existing_campaigns")}
                    </h2>

                    {/* Search bar */}
                    <div className="relative w-full sm:w-72">
                        <svg
                            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <circle cx="11" cy="11" r="7" />
                            <path d="m20 20-3.5-3.5" />
                        </svg>

                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder={t("search_campaigns", "Search campaigns...")}
                            aria-label={t("search_campaigns", "Search campaigns...")}
                            className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-9 pr-9 text-sm outline-none focus:border-[#6B2B2E]"
                        />

                        {searchQuery && (
                            <button
                                type="button"
                                onClick={handleClearSearch}
                                aria-label={t("clear_search", "Clear search")}
                                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                            >
                                <svg
                                    className="h-4 w-4"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M18 6 6 18M6 6l12 12" />
                                </svg>
                            </button>
                        )}
                    </div>
                </div>

                {/* Results counter */}
                {isFiltering && (
                    <p className="mb-4 text-xs font-medium text-gray-500">
                        {t("showing_results", "Showing {{shown}} of {{total}} results", {
                            shown: filteredCampaigns.length,
                            total: campaigns.length,
                        })}
                    </p>
                )}

                <div className="overflow-x-auto rounded-xl">
                    <table className="w-full border-collapse text-start text-sm">
                        <thead>
                            <tr className="bg-[#6B2B2E] text-white">
                                <th className="px-4 py-3.5 font-semibold">{t("campaign")}</th>
                                <th className="px-4 py-3.5 font-semibold">{t("category")}</th>
                                <th className="px-4 py-3.5 font-semibold">{t("goal")}</th>
                                <th className="px-4 py-3.5 font-semibold">{t("raised")}</th>
                                <th className="px-4 py-3.5 font-semibold">{t("status")}</th>
                                <th className="px-4 py-3.5 text-center font-semibold">
                                    {t("actions", "Actions")}
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-300/60">
                            {filteredCampaigns.map((c, idx) => (
                                <tr
                                    key={c.id}
                                    className={idx % 2 === 0 ? "bg-[#F7F3F0]" : "bg-white"}
                                >
                                    <td className="px-4 py-4 text-gray-700">{tv(c.campaign)}</td>
                                    <td className="px-4 py-4 text-gray-700">{tv(c.category)}</td>
                                    <td className="px-4 py-4 text-gray-700">{c.goal}</td>
                                    <td className="px-4 py-4 text-gray-700">{c.raised}</td>
                                    <td className="px-4 py-4 text-gray-700">{tv(c.status)}</td>

                                    {/* Actions */}
                                    <td className="px-4 py-4">
                                        <div className="flex items-center justify-center gap-1">

                                            {/* View */}
                                            <button
                                                type="button"
                                                onClick={() => openView(c)}
                                                title={t("view", "View")}
                                                aria-label={t("view", "View")}
                                                className="rounded-lg p-2 text-gray-500 transition hover:bg-blue-50 hover:text-blue-600"
                                            >
                                                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
                                                    <circle cx="12" cy="12" r="3" />
                                                </svg>
                                            </button>

                                            {/* Edit */}
                                            <button
                                                type="button"
                                                onClick={() => openEdit(c)}
                                                title={t("edit", "Edit")}
                                                aria-label={t("edit", "Edit")}
                                                className="rounded-lg p-2 text-gray-500 transition hover:bg-amber-50 hover:text-amber-600"
                                            >
                                                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M12 20h9" />
                                                    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z" />
                                                </svg>
                                            </button>

                                            {/* Delete */}
                                            <button
                                                type="button"
                                                onClick={() => openDelete(c)}
                                                title={t("delete", "Delete")}
                                                aria-label={t("delete", "Delete")}
                                                className="rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600"
                                            >
                                                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M3 6h18" />
                                                    <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
                                                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                                                    <path d="M10 11v6M14 11v6" />
                                                </svg>
                                            </button>

                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {filteredCampaigns.length === 0 && (
                                <tr>
                                    <td colSpan="6" className="px-4 py-6 text-center text-gray-500">
                                        {t("no_campaigns_search", "No campaigns match your search.")}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* ==========================================================
                MODAL — add | view | edit | delete
               ========================================================== */}
            {modal.mode && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
                    role="dialog"
                    aria-modal="true"
                    onClick={(e) => {
                        if (
                            (modal.mode === "view" || modal.mode === "delete") &&
                            e.target === e.currentTarget
                        ) {
                            closeModal();
                        }
                    }}
                >
                    <div
                        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Header */}
                        <div className="mb-5 flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-[#4A2E2B]">
                                {modal.mode === "view" &&
                                    t("campaign_details", "Campaign Details")}
                                {modal.mode === "edit" &&
                                    t("edit_campaign", "Edit Campaign")}
                                {modal.mode === "add" &&
                                    t("create_new_campaign")}
                                {modal.mode === "delete" &&
                                    t("delete_campaign", "Delete Campaign")}
                            </h3>

                            <button
                                type="button"
                                onClick={closeModal}
                                aria-label={t("close", "Close")}
                                className="rounded-lg p-1 text-gray-500 transition hover:bg-gray-100 hover:text-gray-800"
                            >
                                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M18 6 6 18M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        {/* VIEW */}
                        {modal.mode === "view" && (
                            <div className="space-y-3">
                                {[
                                    { label: t("campaign"), value: tv(modal.data.campaign) },
                                    { label: t("category"), value: tv(modal.data.category) },
                                    { label: t("goal"), value: modal.data.goal },
                                    { label: t("raised"), value: modal.data.raised },
                                    { label: t("status"), value: tv(modal.data.status) },
                                ].map((row, i) => (
                                    <div
                                        key={i}
                                        className="flex items-center justify-between border-b border-gray-100 pb-3 last:border-0 last:pb-0"
                                    >
                                        <span className="text-sm font-medium text-gray-500">
                                            {row.label}
                                        </span>
                                        <span className="text-sm font-medium text-gray-800">
                                            {row.value}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* ADD / EDIT — same form */}
                        {(modal.mode === "add" || modal.mode === "edit") && (
                            <form
                                onSubmit={
                                    modal.mode === "add"
                                        ? handleSaveAdd
                                        : (e) => {
                                              e.preventDefault();
                                              handleSaveEdit();
                                          }
                                }
                                className="space-y-4"
                            >
                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        {t("campaign_name")}
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={modal.data.name ?? modal.data.campaign ?? ""}
                                        onChange={(e) =>
                                            updateField(
                                                modal.mode === "add" ? "name" : "campaign",
                                                e.target.value
                                            )
                                        }
                                        placeholder={t("placeholder_campaign")}
                                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                                    />
                                </div>

                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        {t("category")}
                                    </label>
                                    <select
                                        value={modal.data.category}
                                        onChange={(e) =>
                                            updateField("category", e.target.value)
                                        }
                                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                                    >
                                        {CATEGORY_OPTIONS.map((opt) => (
                                            <option key={opt} value={opt}>
                                                {tv(opt)}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        {t("goal_amount")}
                                    </label>
                                    <input
                                        type="number"
                                        required
                                        value={
                                            modal.mode === "add"
                                                ? modal.data.goal
                                                : String(modal.data.goal || "").replace(/[^0-9]/g, "")
                                        }
                                        onChange={(e) =>
                                            updateField("goal", e.target.value)
                                        }
                                        placeholder="50000"
                                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                                    />
                                </div>

                                <div className="flex justify-end gap-3 pt-2">
                                    <button
                                        type="button"
                                        onClick={closeModal}
                                        className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                                    >
                                        {t("cancel", "Cancel")}
                                    </button>
                                    <button
                                        type="submit"
                                        className="rounded-lg bg-[#6B2B2E] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#552124]"
                                    >
                                        {modal.mode === "add"
                                            ? t("create_campaign")
                                            : t("save", "Save")}
                                    </button>
                                </div>
                            </form>
                        )}

                        {/* DELETE confirmation */}
                        {modal.mode === "delete" && (
                            <>
                                <div className="space-y-4">
                                    <div className="flex justify-center">
                                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-[#E11D1D]">
                                            <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M3 6h18" />
                                                <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
                                                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                                                <path d="M10 11v6M14 11v6" />
                                            </svg>
                                        </div>
                                    </div>

                                    <div className="text-center">
                                        <p className="text-base font-semibold text-gray-800">
                                            {t(
                                                "delete_confirmation_campaign",
                                                "Are you sure you want to delete this campaign?"
                                            )}
                                        </p>
                                        <p className="mt-1.5 text-sm text-gray-500">
                                            {t(
                                                "delete_warning",
                                                "This action cannot be undone."
                                            )}
                                        </p>
                                    </div>

                                    <div className="rounded-lg bg-gray-50 p-4">
                                        <div className="grid grid-cols-3 gap-3 text-sm">
                                            <div className="col-span-1 text-gray-500">
                                                {t("campaign")}
                                            </div>
                                            <div className="col-span-2 font-semibold text-gray-800">
                                                {tv(modal.data.campaign)}
                                            </div>

                                            <div className="col-span-1 text-gray-500">
                                                {t("category")}
                                            </div>
                                            <div className="col-span-2 font-semibold text-gray-800">
                                                {tv(modal.data.category)}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-6 flex justify-end gap-3">
                                    <button
                                        type="button"
                                        onClick={closeModal}
                                        className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                                    >
                                        {t("cancel", "Cancel")}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleConfirmDelete}
                                        className="rounded-lg bg-[#E11D1D] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#c41616]"
                                    >
                                        {t("delete", "Delete")}
                                    </button>
                                </div>
                            </>
                        )}

                        {/* Footer — Close (view) */}
                        {modal.mode === "view" && (
                            <div className="mt-6 flex justify-end">
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="rounded-lg bg-[#6B2B2E] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#552124]"
                                >
                                    {t("close", "Close")}
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Campaigns;