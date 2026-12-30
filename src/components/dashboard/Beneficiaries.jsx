import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useDashboard } from "../../context/DashboardContext";

// Fixed option lists — dropdowns in add/edit modal
const CAMPAIGN_OPTIONS = ["Health Aid", "Education Fund", "Relief Packages"];
const AID_OPTIONS = ["Yes", "No"];
const STATUS_OPTIONS = ["Approved", "Pending", "Duplicate Flagged"];

const Beneficiaries = () => {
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

    const beneficiaries = dashboardData.beneficiaries || [];

    // ---------------- Search pipeline ----------------
    const filteredBeneficiaries = !searchQuery.trim()
        ? beneficiaries
        : beneficiaries.filter((b) => {
              const q = searchQuery.trim().toLowerCase();
              const fields = [
                  b.code,
                  b.name,
                  tv(b.name),
                  b.nationalId,
                  b.campaign,
                  tv(b.campaign),
                  b.aidReceived,
                  tv(b.aidReceived),
                  b.status,
                  tv(b.status),
              ];
              return fields.some((f) => String(f).toLowerCase().includes(q));
          });

    const isFiltering = searchQuery.trim() !== "";
    const handleClearSearch = () => setSearchQuery("");

    // ---------------- Modal handlers ----------------
    const openAdd = () =>
        setModal({
            mode: "add",
            data: {
                name: "",
                nationalId: "",
                campaign: "Health Aid",
                aidReceived: "No",
            },
        });

    const openView = (b) => setModal({ mode: "view", data: b });
    const openEdit = (b) => setModal({ mode: "edit", data: { ...b } });
    const openDelete = (b) => setModal({ mode: "delete", data: b });
    const closeModal = () => setModal({ mode: null, data: null });

    const updateField = (field, value) => {
        setModal((m) => ({ ...m, data: { ...m.data, [field]: value } }));
    };

    // ---------------- Actions ----------------
    const handleSaveAdd = (e) => {
        e.preventDefault();
        if (!modal.data.name.trim() || !modal.data.nationalId.trim()) return;

        const nextNum = dashboardData.beneficiaries.length + 1;
        const newBeneficiary = {
            id: Date.now(),
            code: `BNF-${String(nextNum).padStart(3, "0")}`,
            name: modal.data.name,
            nationalId: modal.data.nationalId,
            campaign: modal.data.campaign,
            aidReceived: modal.data.aidReceived,
            status: "Pending",
        };

        updateData((prev) => ({
            ...prev,
            beneficiaries: [...prev.beneficiaries, newBeneficiary],
        }));

        console.log("New Beneficiary Added to localStorage:", newBeneficiary);
        closeModal();
    };

    const handleSaveEdit = () => {
        updateData((prev) => ({
            ...prev,
            beneficiaries: prev.beneficiaries.map((b) =>
                b.id === modal.data.id ? modal.data : b
            ),
        }));
        console.log("Beneficiary updated (saved to localStorage):", modal.data);
        closeModal();
    };

    const handleConfirmDelete = () => {
        const id = modal.data.id;
        updateData((prev) => ({
            ...prev,
            beneficiaries: prev.beneficiaries.filter((b) => b.id !== id),
        }));
        console.log("Beneficiary deleted (removed from localStorage), id:", id);
        closeModal();
    };

    const handleSync = () => {
        console.log("Syncing with Sandi:", dashboardData.beneficiaries);
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-[#4A2E2B]">
                {t("beneficiaries_title")}
            </h1>

            {/* ==========================================================
                BRANDED QATAR CHARITY BANNER — matches Manage Campaigns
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
                                <path d="M12 21s-6-4.35-9-7.5C.5 11 1.5 7 5 7c2 0 3.5 1.2 4 2.5C9.5 8.2 11 7 13 7c3.5 0 4.5 4 2 6.5-3 3.15-9 7.5-9 7.5Z" />
                            </svg>
                            {t("banner_badge", "Qatar Charity")}
                        </span>

                        {/* Heading */}
                        <h2 className="mt-3 text-xl font-bold leading-tight sm:text-2xl lg:text-3xl">
                            {t(
                                "beneficiary_banner_heading",
                                "Bring Hope to Those Who Need It Most."
                            )}
                        </h2>

                        {/* Description */}
                        <p className="mt-2.5 text-sm leading-6 text-white/85 sm:text-base sm:leading-7">
                            {t(
                                "beneficiary_banner_description",
                                "Every beneficiary you register is verified through Qatar's national Sandi platform, ensuring aid reaches those who truly need it most."
                            )}{" "}
                            <span className="font-semibold text-white">
                                {t(
                                    "beneficiary_banner_description_strong",
                                    "Together, let's ensure no family is left behind."
                                )}
                            </span>
                        </p>
                    </div>

                    {/* CTA buttons */}
                    <div className="flex shrink-0 flex-col gap-3 sm:flex-row">

                        {/* Primary — Add New Beneficiary */}
                        <button
                            type="button"
                            onClick={openAdd}
                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#6B2B2E] shadow-md transition hover:bg-gray-50 hover:shadow-lg sm:text-base"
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
                            {t("add_new_beneficiary")}
                        </button>

                        {/* Secondary — Sync with Sandi */}
                        <button
                            type="button"
                            onClick={handleSync}
                            className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white/60 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 sm:text-base"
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
                                <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
                                <path d="M21 3v5h-5" />
                            </svg>
                            {t("sync_sandi")}
                        </button>

                    </div>

                </div>
            </div>

            {/* ---------------- SANDI SYNCED BENEFICIARIES ---------------- */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

                {/* Header row — heading + search */}
                <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <h2 className="text-lg font-medium text-gray-800">
                        {t("sandi_synced")}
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
                            placeholder={t("search_beneficiaries", "Search beneficiaries...")}
                            aria-label={t("search_beneficiaries", "Search beneficiaries...")}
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
                            shown: filteredBeneficiaries.length,
                            total: beneficiaries.length,
                        })}
                    </p>
                )}

                <div className="overflow-x-auto rounded-xl">
                    <table className="w-full border-collapse text-start text-sm">
                        <thead>
                            <tr className="bg-[#6B2B2E] text-white">
                                <th className="px-4 py-3.5 font-semibold">{t("id")}</th>
                                <th className="px-4 py-3.5 font-semibold">{t("name")}</th>
                                <th className="px-4 py-3.5 font-semibold">{t("national_id")}</th>
                                <th className="px-4 py-3.5 font-semibold">{t("campaign")}</th>
                                <th className="px-4 py-3.5 font-semibold">{t("aid_received")}</th>
                                <th className="px-4 py-3.5 font-semibold">{t("status")}</th>
                                <th className="px-4 py-3.5 text-center font-semibold">
                                    {t("actions", "Actions")}
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-300/60">
                            {filteredBeneficiaries.map((b, idx) => (
                                <tr
                                    key={b.id}
                                    className={idx % 2 === 0 ? "bg-[#F7F3F0]" : "bg-white"}
                                >
                                    <td className="px-4 py-4 text-gray-700">{b.code}</td>
                                    <td className="px-4 py-4 text-gray-700">{tv(b.name)}</td>
                                    <td className="px-4 py-4 text-gray-700">{b.nationalId}</td>
                                    <td className="px-4 py-4 text-gray-700">{tv(b.campaign)}</td>
                                    <td className="px-4 py-4 text-gray-700">{tv(b.aidReceived)}</td>
                                    <td className="px-4 py-4 text-gray-700">{tv(b.status)}</td>

                                    {/* Actions */}
                                    <td className="px-4 py-4">
                                        <div className="flex items-center justify-center gap-1">
                                            {/* View */}
                                            <button
                                                type="button"
                                                onClick={() => openView(b)}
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
                                                onClick={() => openEdit(b)}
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
                                                onClick={() => openDelete(b)}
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

                            {filteredBeneficiaries.length === 0 && (
                                <tr>
                                    <td colSpan="7" className="px-4 py-6 text-center text-gray-500">
                                        {t("no_beneficiaries_search", "No beneficiaries match your search.")}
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
                                    t("beneficiary_details", "Beneficiary Details")}
                                {modal.mode === "edit" &&
                                    t("edit_beneficiary", "Edit Beneficiary")}
                                {modal.mode === "add" && t("add_new_beneficiary")}
                                {modal.mode === "delete" &&
                                    t("delete_beneficiary", "Delete Beneficiary")}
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
                                    { label: t("id"), value: modal.data.code },
                                    { label: t("name"), value: tv(modal.data.name) },
                                    { label: t("national_id"), value: modal.data.nationalId },
                                    { label: t("campaign"), value: tv(modal.data.campaign) },
                                    { label: t("aid_received"), value: tv(modal.data.aidReceived) },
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

                        {/* ADD / EDIT */}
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
                                {modal.mode === "edit" && (
                                    <div className="rounded-lg bg-gray-50 px-4 py-2 text-xs text-gray-500">
                                        {t("id")}:{" "}
                                        <span className="font-semibold text-gray-700">
                                            {modal.data.code}
                                        </span>
                                    </div>
                                )}

                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        {t("full_name")}
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={modal.data.name}
                                        onChange={(e) => updateField("name", e.target.value)}
                                        placeholder={t("placeholder_full_name")}
                                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                                    />
                                </div>

                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        {t("national_id")}
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={modal.data.nationalId}
                                        onChange={(e) =>
                                            updateField("nationalId", e.target.value)
                                        }
                                        placeholder={t("placeholder_nid")}
                                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                                    />
                                </div>

                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        {t("campaign")}
                                    </label>
                                    <select
                                        value={modal.data.campaign}
                                        onChange={(e) =>
                                            updateField("campaign", e.target.value)
                                        }
                                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                                    >
                                        {CAMPAIGN_OPTIONS.map((opt) => (
                                            <option key={opt} value={opt}>
                                                {tv(opt)}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        {t("aid_received")}
                                    </label>
                                    <select
                                        value={modal.data.aidReceived}
                                        onChange={(e) =>
                                            updateField("aidReceived", e.target.value)
                                        }
                                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                                    >
                                        {AID_OPTIONS.map((opt) => (
                                            <option key={opt} value={opt}>
                                                {tv(opt)}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {modal.mode === "edit" && (
                                    <div>
                                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                            {t("status")}
                                        </label>
                                        <select
                                            value={modal.data.status}
                                            onChange={(e) =>
                                                updateField("status", e.target.value)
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
                                )}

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
                                            ? t("save_beneficiary")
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
                                                "delete_confirmation_beneficiary",
                                                "Are you sure you want to delete this beneficiary?"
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
                                                {t("id")}
                                            </div>
                                            <div className="col-span-2 font-semibold text-gray-800">
                                                {modal.data.code}
                                            </div>

                                            <div className="col-span-1 text-gray-500">
                                                {t("name")}
                                            </div>
                                            <div className="col-span-2 font-semibold text-gray-800">
                                                {tv(modal.data.name)}
                                            </div>

                                            <div className="col-span-1 text-gray-500">
                                                {t("national_id")}
                                            </div>
                                            <div className="col-span-2 font-semibold text-gray-800">
                                                {modal.data.nationalId}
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

export default Beneficiaries;


