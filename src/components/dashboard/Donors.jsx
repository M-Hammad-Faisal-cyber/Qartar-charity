import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useDashboard } from "../../context/DashboardContext";

// Fixed option lists for dropdowns
const TYPE_OPTIONS = ["Individual", "Corporate"];
const ENGAGEMENT_OPTIONS = ["Low", "Medium", "High", "Very High"];

const Donors = () => {
    const { dashboardData, updateData } = useDashboard();
    const { t } = useTranslation("dashboard");

    const [searchQuery, setSearchQuery] = useState("");

    // Modal state — "add" | "view" | "edit" | "delete" | null
    const [modal, setModal] = useState({ mode: null, data: null });

    const tv = (value) =>
        value
            ? t(`values.${value.toLowerCase().replace(/\s+/g, "_")}`, {
                  defaultValue: value,
              })
            : "";

    //  Search pipeline 
    const donors = !searchQuery.trim()
        ? dashboardData.donors
        : dashboardData.donors.filter((donor) => {
              const q = searchQuery.trim().toLowerCase();
              const fields = [
                  donor.donorId,
                  donor.name,
                  tv(donor.name),
                  donor.type,
                  tv(donor.type),
                  donor.totalDonations,
                  donor.lastDonation,
                  donor.engagementLevel,
                  tv(donor.engagementLevel),
              ];
              return fields.some((f) => String(f).toLowerCase().includes(q));
          });

    const isFiltering = searchQuery.trim() !== "";

    const handleClearSearch = () => setSearchQuery("");

    //  Modal handlers 
    const openAdd = () =>
        setModal({
            mode: "add",
            data: {
                name: "",
                type: "Individual",
                totalDonations: "0 QAR",
                engagementLevel: "Low",
            },
        });

    const openView = (donor) => setModal({ mode: "view", data: donor });
    const openEdit = (donor) => setModal({ mode: "edit", data: { ...donor } });
    const openDelete = (donor) => setModal({ mode: "delete", data: donor });
    const closeModal = () => setModal({ mode: null, data: null });

    const updateField = (field, value) => {
        setModal((m) => ({ ...m, data: { ...m.data, [field]: value } }));
    };

    //  Actions 
    const handleSaveAdd = (e) => {
        e.preventDefault();
        if (!modal.data.name.trim()) return;

        const nextNum = dashboardData.donors.length + 1;
        const donorObj = {
            id: Date.now(),
            donorId: `DNR-${String(nextNum).padStart(3, "0")}`,
            name: modal.data.name,
            type: modal.data.type,
            totalDonations: modal.data.totalDonations || "0 QAR",
            lastDonation: new Date()
                .toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                })
                .replace(/ /g, "-"),
            engagementLevel: modal.data.engagementLevel,
        };

        updateData((prev) => ({
            ...prev,
            donors: [...prev.donors, donorObj],
        }));

        console.log("New Donor Added to localStorage:", donorObj);
        closeModal();
    };

    const handleSaveEdit = () => {
        updateData((prev) => ({
            ...prev,
            donors: prev.donors.map((d) =>
                d.id === modal.data.id ? modal.data : d
            ),
        }));
        console.log("Donor updated (saved to localStorage):", modal.data);
        closeModal();
    };

    const handleConfirmDelete = () => {
        const id = modal.data.id;
        updateData((prev) => ({
            ...prev,
            donors: prev.donors.filter((d) => d.id !== id),
        }));
        console.log("Donor deleted (removed from localStorage), id:", id);
        closeModal();
    };

    const handleExport = () => {
        console.log("Export Donor Report — Data:", dashboardData.donors);
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-[#4A2E2B]">
                {t("donors_title")}
            </h1>

            {/* ---------------- DONOR MANAGEMENT ---------------- */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="mb-4 text-lg font-medium text-gray-800">
                    {t("donor_management")}
                </h2>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <button
                        type="button"
                        onClick={openAdd}
                        className="w-full rounded-lg bg-[#6B2B2E] px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#552124]"
                    >
                        {t("add_new_donor")}
                    </button>

                    <button
                        type="button"
                        onClick={handleExport}
                        className="w-full rounded-lg bg-[#0BA045] px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#098a3b]"
                    >
                        {t("export_donor_report")}
                    </button>
                </div>
            </div>

            {/* REGISTERED DONORS TABLE  */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

                {/* Header row — heading + search */}
                <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <h2 className="text-lg font-medium text-gray-800">
                        {t("registered_donors")}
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
                            placeholder={t("search_donors", "Search donors...")}
                            aria-label={t("search_donors", "Search donors...")}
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
                            shown: donors.length,
                            total: dashboardData.donors.length,
                        })}
                    </p>
                )}

                <div className="overflow-x-auto rounded-xl">
                    <table className="w-full border-collapse text-left text-sm">
                        <thead>
                            <tr className="bg-[#6B2B2E] text-white">
                                <th className="px-4 py-3.5 font-semibold">{t("id")}</th>
                                <th className="px-4 py-3.5 font-semibold">{t("donor_name")}</th>
                                <th className="px-4 py-3.5 font-semibold">{t("type")}</th>
                                <th className="px-4 py-3.5 font-semibold">{t("total_donations")}</th>
                                <th className="px-4 py-3.5 font-semibold">{t("last_donation")}</th>
                                <th className="px-4 py-3.5 font-semibold">{t("engagement_level")}</th>
                                <th className="px-4 py-3.5 text-center font-semibold">
                                    {t("actions", "Actions")}
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-300/60">
                            {donors.map((donor, idx) => (
                                <tr
                                    key={donor.id}
                                    className={idx % 2 === 0 ? "bg-[#F7F3F0]" : "bg-white"}
                                >
                                    <td className="px-4 py-4 text-gray-700">{donor.donorId}</td>
                                    <td className="px-4 py-4 text-gray-700">{tv(donor.name)}</td>
                                    <td className="px-4 py-4 text-gray-700">{tv(donor.type)}</td>
                                    <td className="px-4 py-4 text-gray-700">{donor.totalDonations}</td>
                                    <td className="px-4 py-4 text-gray-700">{donor.lastDonation}</td>
                                    <td className="px-4 py-4 text-gray-700">{tv(donor.engagementLevel)}</td>

                                    {/* Actions */}
                                    <td className="px-4 py-4">
                                        <div className="flex items-center justify-center gap-1">

                                            {/* View */}
                                            <button
                                                type="button"
                                                onClick={() => openView(donor)}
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
                                                onClick={() => openEdit(donor)}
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
                                                onClick={() => openDelete(donor)}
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
                            {donors.length === 0 && (
                                <tr>
                                    <td colSpan="7" className="px-4 py-6 text-center text-gray-500">
                                        {t("no_donors", "No donors match your search.")}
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
                        // Backdrop closes view + delete only (not edit/add — avoid losing changes)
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
                                    t("donor_details", "Donor Details")}
                                {modal.mode === "edit" &&
                                    t("edit_donor", "Edit Donor")}
                                {modal.mode === "add" && t("add_new_donor")}
                                {modal.mode === "delete" &&
                                    t("delete_donor", "Delete Donor")}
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
                                    { label: t("id"), value: modal.data.donorId },
                                    { label: t("donor_name"), value: tv(modal.data.name) },
                                    { label: t("type"), value: tv(modal.data.type) },
                                    { label: t("total_donations"), value: modal.data.totalDonations },
                                    { label: t("last_donation"), value: modal.data.lastDonation },
                                    { label: t("engagement_level"), value: tv(modal.data.engagementLevel) },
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
                                {modal.mode === "edit" && (
                                    <div className="rounded-lg bg-gray-50 px-4 py-2 text-xs text-gray-500">
                                        {t("id")}:{" "}
                                        <span className="font-semibold text-gray-700">
                                            {modal.data.donorId}
                                        </span>
                                    </div>
                                )}

                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        {t("donor_name")}
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={modal.data.name}
                                        onChange={(e) => updateField("name", e.target.value)}
                                        placeholder={t("placeholder_donor_name")}
                                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                                    />
                                </div>

                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        {t("type")}
                                    </label>
                                    <select
                                        value={modal.data.type}
                                        onChange={(e) => updateField("type", e.target.value)}
                                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                                    >
                                        {TYPE_OPTIONS.map((opt) => (
                                            <option key={opt} value={opt}>
                                                {tv(opt)}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        {t("total_donations")}
                                    </label>
                                    <input
                                        type="text"
                                        value={modal.data.totalDonations}
                                        onChange={(e) =>
                                            updateField("totalDonations", e.target.value)
                                        }
                                        placeholder={t("placeholder_total_donations")}
                                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                                    />
                                </div>

                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        {t("engagement_level")}
                                    </label>
                                    <select
                                        value={modal.data.engagementLevel}
                                        onChange={(e) =>
                                            updateField("engagementLevel", e.target.value)
                                        }
                                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#6B2B2E]"
                                    >
                                        {ENGAGEMENT_OPTIONS.map((opt) => (
                                            <option key={opt} value={opt}>
                                                {tv(opt)}
                                            </option>
                                        ))}
                                    </select>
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
                                            ? t("save_donor")
                                            : t("save", "Save")}
                                    </button>
                                </div>
                            </form>
                        )}

                        {/* DELETE confirmation */}
                        {modal.mode === "delete" && (
                            <>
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

                                    {/* Title + warning */}
                                    <div className="text-center">
                                        <p className="text-base font-semibold text-gray-800">
                                            {t(
                                                "delete_confirmation_donor",
                                                "Are you sure you want to delete this donor?"
                                            )}
                                        </p>
                                        <p className="mt-1.5 text-sm text-gray-500">
                                            {t(
                                                "delete_warning",
                                                "This action cannot be undone."
                                            )}
                                        </p>
                                    </div>

                                    {/* Summary box */}
                                    <div className="rounded-lg bg-gray-50 p-4">
                                        <div className="grid grid-cols-3 gap-3 text-sm">
                                            <div className="col-span-1 text-gray-500">
                                                {t("id")}
                                            </div>
                                            <div className="col-span-2 font-semibold text-gray-800">
                                                {modal.data.donorId}
                                            </div>

                                            <div className="col-span-1 text-gray-500">
                                                {t("donor_name")}
                                            </div>
                                            <div className="col-span-2 font-semibold text-gray-800">
                                                {tv(modal.data.name)}
                                            </div>

                                            <div className="col-span-1 text-gray-500">
                                                {t("type")}
                                            </div>
                                            <div className="col-span-2 font-semibold text-gray-800">
                                                {tv(modal.data.type)}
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

                        {/* Footer — close for view */}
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

export default Donors;