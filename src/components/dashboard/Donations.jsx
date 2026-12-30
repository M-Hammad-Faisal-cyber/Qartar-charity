import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useDashboard } from "../../context/DashboardContext";

// Fixed option lists — used in the edit modal dropdowns
const STATUS_OPTIONS = ["Completed", "Pending", "Failed"];
const PAYMENT_OPTIONS = ["Bank Transfer", "Credit Card", "Mobile Wallet", "Debit Card"];

const Donations = () => {
    const { dashboardData, updateData } = useDashboard();
    const { t } = useTranslation("dashboard");

    const [filter, setFilter] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");

    // Modal state — now supports "view" | "edit" | "delete" modes
    const [modal, setModal] = useState({ mode: null, data: null });

    const tv = (value) =>
        value
            ? t(`values.${value.toLowerCase().replace(/\s+/g, "_")}`, {
                  defaultValue: value,
              })
            : "";

    //  Filter + Search

    // Step 1: filter by status
    const statusFiltered =
        filter === "All"
            ? dashboardData.donations
            : dashboardData.donations.filter((d) => d.status === filter);

    // Step 2: apply search on top of the status filter
    const donations = !searchQuery.trim()
        ? statusFiltered
        : statusFiltered.filter((donation) => {
              const q = searchQuery.trim().toLowerCase();
              const fields = [
                  donation.txnId,
                  donation.donorName,
                  tv(donation.donorName),
                  donation.campaign,
                  tv(donation.campaign),
                  donation.amount,
                  donation.paymentMethod,
                  tv(donation.paymentMethod),
                  donation.date,
                  donation.status,
                  tv(donation.status),
              ];
              return fields.some((f) => String(f).toLowerCase().includes(q));
          });

    const isFiltering = searchQuery.trim() !== "" || filter !== "All";

    //  Handlers

    const handleFilter = (status) => {
        setFilter((currentFilter) => (currentFilter === status ? "All" : status));
    };

    const handleClearSearch = () => setSearchQuery("");

    const openView = (donation) => setModal({ mode: "view", data: donation });
    const openEdit = (donation) => setModal({ mode: "edit", data: { ...donation } });
    const openDelete = (donation) => setModal({ mode: "delete", data: donation });
    const closeModal = () => setModal({ mode: null, data: null });

    const updateEditField = (field, value) => {
        setModal((m) => ({ ...m, data: { ...m.data, [field]: value } }));
    };

    const handleSaveEdit = () => {
        updateData((prev) => ({
            ...prev,
            donations: prev.donations.map((d) =>
                d.id === modal.data.id ? modal.data : d
            ),
        }));
        console.log("Donation updated (saved to localStorage):", modal.data);
        closeModal();
    };

    // Delete now fires from the confirmation modal
    const handleConfirmDelete = () => {
        const id = modal.data.id;

        updateData((prev) => ({
            ...prev,
            donations: prev.donations.filter((d) => d.id !== id),
        }));

        console.log("Donation deleted (removed from localStorage), id:", id);
        closeModal();
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-[#4A2E2B]">
                {t("donations_title")}
            </h1>

            {/* ---------------- FILTERS ---------------- */}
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
                                filter === status
                                    ? `ring-2 ring-offset-2 ${ring}`
                                    : "hover:opacity-90"
                            }`}
                        >
                            {t(label)}
                        </button>
                    ))}
                </div>
            </div>

            {/*  TABLE CARD */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

                {/* Header row — heading + search input */}
                <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <h2 className="text-lg font-medium text-gray-800">
                        {t("donation_transactions")}
                    </h2>

                    {/* Search bar */}
                    <div className="relative w-full sm:w-72">
                        {/* Search icon */}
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
                            placeholder={t("search_placeholder", "Search transactions...")}
                            aria-label={t("search_placeholder", "Search transactions...")}
                            className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-9 pr-9 text-sm outline-none focus:border-[#6B2B2E]"
                        />

                        {/* Clear (×) button — only when there's text */}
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

                {/* Results counter — only when search/filter is active */}
                {isFiltering && (
                    <p className="mb-4 text-xs font-medium text-gray-500">
                        {t("showing_results", "Showing {{shown}} of {{total}} results", {
                            shown: donations.length,
                            total: dashboardData.donations.length,
                        })}
                    </p>
                )}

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
                                <th className="px-4 py-3.5 text-center font-semibold">
                                    {t("actions", "Actions")}
                                </th>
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

                                    {/* Actions */}
                                    <td className="px-4 py-4">
                                        <div className="flex items-center justify-center gap-1">

                                            {/* View */}
                                            <button
                                                type="button"
                                                onClick={() => openView(donation)}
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
                                                onClick={() => openEdit(donation)}
                                                title={t("edit", "Edit")}
                                                aria-label={t("edit", "Edit")}
                                                className="rounded-lg p-2 text-gray-500 transition hover:bg-amber-50 hover:text-amber-600"
                                            >
                                                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M12 20h9" />
                                                    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z" />
                                                </svg>
                                            </button>

                                            {/* Delete — opens confirm modal */}
                                            <button
                                                type="button"
                                                onClick={() => openDelete(donation)}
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
                            {donations.length === 0 && (
                                <tr>
                                    <td colSpan="8" className="px-4 py-6 text-center text-gray-500">
                                        {t("no_donations")}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* MODAL (view + edit + delete) */}
            {modal.mode && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
                    role="dialog"
                    aria-modal="true"
                    onClick={(e) => {
                        // Backdrop click closes view + delete (safe), but not edit (avoid losing changes)
                        if (modal.mode !== "edit" && e.target === e.currentTarget) {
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
                                    t("donation_details", "Donation Details")}
                                {modal.mode === "edit" &&
                                    t("edit_donation", "Edit Donation")}
                                {modal.mode === "delete" &&
                                    t("delete_donation", "Delete Donation")}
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

                        {/* Body — VIEW */}
                        {modal.mode === "view" && (
                            <div className="space-y-3">
                                {[
                                    { label: t("txn_id"), value: modal.data.txnId },
                                    { label: t("donor_name"), value: tv(modal.data.donorName) },
                                    { label: t("campaign"), value: tv(modal.data.campaign) },
                                    { label: t("amount"), value: modal.data.amount },
                                    { label: t("payment_method"), value: tv(modal.data.paymentMethod) },
                                    { label: t("date"), value: modal.data.date },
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

                        {/* Body — EDIT */}
                        {modal.mode === "edit" && (
                            <div className="space-y-4">
                                <div className="rounded-lg bg-gray-50 px-4 py-2 text-xs text-gray-500">
                                    {t("txn_id")}:{" "}
                                    <span className="font-semibold text-gray-700">
                                        {modal.data.txnId}
                                    </span>
                                </div>

                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        {t("donor_name")}
                                    </label>
                                    <input
                                        type="text"
                                        value={modal.data.donorName}
                                        onChange={(e) =>
                                            updateEditField("donorName", e.target.value)
                                        }
                                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                                    />
                                </div>

                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        {t("campaign")}
                                    </label>
                                    <input
                                        type="text"
                                        value={modal.data.campaign}
                                        onChange={(e) =>
                                            updateEditField("campaign", e.target.value)
                                        }
                                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                                    />
                                </div>

                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        {t("amount")}
                                    </label>
                                    <input
                                        type="text"
                                        value={modal.data.amount}
                                        onChange={(e) =>
                                            updateEditField("amount", e.target.value)
                                        }
                                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                                    />
                                </div>

                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        {t("payment_method")}
                                    </label>
                                    <select
                                        value={modal.data.paymentMethod}
                                        onChange={(e) =>
                                            updateEditField("paymentMethod", e.target.value)
                                        }
                                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                                    >
                                        {PAYMENT_OPTIONS.map((opt) => (
                                            <option key={opt} value={opt}>
                                                {tv(opt)}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        {t("date")}
                                    </label>
                                    <input
                                        type="text"
                                        value={modal.data.date}
                                        onChange={(e) =>
                                            updateEditField("date", e.target.value)
                                        }
                                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                                    />
                                </div>

                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        {t("status")}
                                    </label>
                                    <select
                                        value={modal.data.status}
                                        onChange={(e) =>
                                            updateEditField("status", e.target.value)
                                        }
                                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                                    >
                                        {STATUS_OPTIONS.map((opt) => (
                                            <option key={opt} value={opt}>
                                                {tv(opt)}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        )}

                        {/* Body — DELETE (confirmation) */}
                        {modal.mode === "delete" && (
                            <div className="space-y-4">
                                {/* Warning icon */}
                                <div className="flex justify-center">
                                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-[#E11D1D]">
                                        <svg
                                            className="h-7 w-7"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="M3 6h18" />
                                            <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
                                            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                                            <path d="M10 11v6M14 11v6" />
                                        </svg>
                                    </div>
                                </div>

                                {/* Title + description */}
                                <div className="text-center">
                                    <p className="text-base font-semibold text-gray-800">
                                        {t(
                                            "delete_confirmation",
                                            "Are you sure you want to delete this donation?"
                                        )}
                                    </p>
                                    <p className="mt-1.5 text-sm text-gray-500">
                                        {t(
                                            "delete_warning",
                                            "This action cannot be undone."
                                        )}
                                    </p>
                                </div>

                                {/* Donation details being deleted */}
                                <div className="rounded-lg bg-gray-50 p-4">
                                    <div className="grid grid-cols-3 gap-3 text-sm">
                                        <div className="col-span-1 text-gray-500">
                                            {t("txn_id")}
                                        </div>
                                        <div className="col-span-2 font-semibold text-gray-800">
                                            {modal.data.txnId}
                                        </div>

                                        <div className="col-span-1 text-gray-500">
                                            {t("donor_name")}
                                        </div>
                                        <div className="col-span-2 font-semibold text-gray-800">
                                            {tv(modal.data.donorName)}
                                        </div>

                                        <div className="col-span-1 text-gray-500">
                                            {t("amount")}
                                        </div>
                                        <div className="col-span-2 font-semibold text-gray-800">
                                            {modal.data.amount}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Footer — EDIT: Save / Cancel */}
                        {modal.mode === "edit" && (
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
                                    onClick={handleSaveEdit}
                                    className="rounded-lg bg-[#6B2B2E] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#552124]"
                                >
                                    {t("save", "Save")}
                                </button>
                            </div>
                        )}

                        {/* Footer — VIEW: Close */}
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

                        {/* Footer — DELETE: Cancel / Delete */}
                        {modal.mode === "delete" && (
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
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Donations;