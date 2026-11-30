"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  CheckCircle,
  Clock,
  FileText,
  ChevronLeft,
  ChevronRight,
  Search,
  Copy,
  Check,
} from "lucide-react";

interface DonationHistoryItem {
  id: string;
  paymentStatus: string;
  receiptUrl?: string;
  donatedAt?: string;
  createdAt?: string;
  request?: {
    hospitalName?: string;
    bloodGroup?: string;
  };
}

const PAGE_SIZE_OPTIONS = [5, 10, 20];

const formatBloodGroup = (bg?: string) =>
  bg ? bg.replace("_POSITIVE", "+").replace("_NEGATIVE", "-") : "-";

const formatDate = (item: DonationHistoryItem) => {
  const raw = item.donatedAt || item.createdAt;
  if (!raw) return "-";
  return new Date(raw).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// Page number list with ellipsis, e.g. [1, "...", 4, 5, 6, "...", 12]
const getPageNumbers = (current: number, total: number): (number | "...")[] => {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const pages: (number | "...")[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) pages.push("...");
  for (let i = start; i <= end; i++) pages.push(i);
  if (end < total - 1) pages.push("...");
  pages.push(total);

  return pages;
};

export default function PatientPaymentHistoryPage() {
  const [history, setHistory] = useState<DonationHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGroup, setSelectedGroup] = useState<string>("All");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const token = localStorage.getItem("accessToken");
        const baseUrl =
          process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

        const res = await fetch(`${baseUrl}/api/v1/payment/my-history`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const result = await res.json();

        if (result.success) {
          setHistory(result.data || []);
        }
      } catch (err) {
        console.error("Error fetching history:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  const bloodGroups = useMemo(() => {
    const groups = new Set<string>();
    history.forEach((item) => {
      const formatted = formatBloodGroup(item.request?.bloodGroup);
      if (formatted && formatted !== "-") {
        groups.add(formatted);
      }
    });
    return ["All", ...Array.from(groups)];
  }, [history]);

  const filteredHistory = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return history.filter((item) => {
      const bg = formatBloodGroup(item.request?.bloodGroup);
      if (selectedGroup !== "All" && bg !== selectedGroup) {
        return false;
      }
      if (!q) return true;

      const hospital = (item.request?.hospitalName || "Emergency Support").toLowerCase();
      const dateStr = formatDate(item).toLowerCase();
      const idStr = item.id.toLowerCase();
      return (
        hospital.includes(q) ||
        dateStr.includes(q) ||
        idStr.includes(q) ||
        bg.toLowerCase().includes(q)
      );
    });
  }, [history, searchQuery, selectedGroup]);

  const paidCount = useMemo(
    () =>
      history.filter((item) => (item.paymentStatus || "PAID") === "PAID")
        .length,
    [history]
  );

  const latestDate = useMemo(() => {
    if (history.length === 0) return "-";
    return formatDate(history[0]);
  }, [history]);

  const totalItems = filteredHistory.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  // Page size bodlale ba data kome gele page out-of-range hole thik kore dey
  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const paginated = useMemo(() => {
    const startIdx = (page - 1) * pageSize;
    return filteredHistory.slice(startIdx, startIdx + pageSize);
  }, [filteredHistory, page, pageSize]);

  const showingFrom = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
  const showingTo = Math.min(page * pageSize, totalItems);

  const handleCopyId = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 1500);
    } catch (err) {
      console.error("Failed to copy ID:", err);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-12 text-xs font-bold text-slate-500 dark:text-slate-400">
        Loading payment history...
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      {/* Header */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
          Payment <span className="font-serif font-normal italic">&amp;</span>{" "}
          Receipt History
        </h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          View your payment statuses and download PDF receipts.
        </p>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800">
        <div className="px-5 py-4">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Total Records
          </p>
          <p className="mt-1.5 text-lg font-extrabold font-mono text-slate-900 dark:text-slate-100">
            {history.length} {history.length === 1 ? "Receipt" : "Receipts"}
          </p>
        </div>

        <div className="px-5 py-4">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Settlement Status
          </p>
          <p className="mt-1.5 text-lg font-extrabold font-mono text-emerald-600 dark:text-emerald-400">
            {paidCount} / {history.length} PAID
          </p>
        </div>

        <div className="px-5 py-4">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Latest Transaction
          </p>
          <p className="mt-1.5 text-lg font-extrabold font-mono text-slate-900 dark:text-slate-100">
            {latestDate}
          </p>
        </div>
      </div>

      {history.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 p-8 rounded-xl border border-slate-200 dark:border-slate-800 text-center text-xs font-semibold text-slate-500 dark:text-slate-400">
          No payment history found.
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
          {/* Toolbar: Search + Blood Group Filter */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 px-5 py-4 border-b border-slate-200 dark:border-slate-800">
            <div className="relative w-full md:max-w-sm">
              <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Search hospital, date, or record ID..."
                className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200 dark:focus:ring-slate-700"
              />
            </div>

            <div className="flex items-center gap-1 overflow-x-auto pb-0.5 md:pb-0">
              {bloodGroups.map((group) => {
                const active = selectedGroup === group;
                return (
                  <button
                    key={group}
                    type="button"
                    onClick={() => {
                      setSelectedGroup(group);
                      setPage(1);
                    }}
                    className={`notranslate px-2.5 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
                        : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-800 dark:hover:text-slate-200"
                    }`}
                  >
                    {group}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Table */}
          {totalItems === 0 ? (
            <div className="p-8 text-center text-xs font-semibold text-slate-500 dark:text-slate-400">
              No matching records found.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                  <tr>
                    <th className="px-5 py-3 font-medium w-14">SL</th>
                    <th className="px-5 py-3 font-medium">Hospital</th>
                    <th className="px-5 py-3 font-medium">Blood group</th>
                    <th className="px-5 py-3 font-medium">Date</th>
                    <th className="px-5 py-3 font-medium">Record ID</th>
                    <th className="px-5 py-3 font-medium">Status</th>
                    <th className="px-5 py-3 font-medium text-right">Receipt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                  {paginated.map((item, idx) => {
                    const isPaid = (item.paymentStatus || "PAID") === "PAID";
                    const isCopied = copiedId === item.id;
                    return (
                      <tr
                        key={item.id}
                        className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                      >
                        <td className="px-5 py-4 font-mono text-slate-400 dark:text-slate-500">
                          {(page - 1) * pageSize + idx + 1}
                        </td>

                        <td className="px-5 py-4 font-medium text-slate-900 dark:text-slate-100">
                          {item.request?.hospitalName || "Emergency Support"}
                        </td>

                        <td className="px-5 py-4">
                          <span className="notranslate font-mono font-bold text-red-600 dark:text-red-400">
                            {formatBloodGroup(item.request?.bloodGroup)}
                          </span>
                        </td>

                        <td className="px-5 py-4 font-mono text-slate-600 dark:text-slate-300 whitespace-nowrap">
                          {formatDate(item)}
                        </td>

                        <td className="px-5 py-4">
                          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                            <span title={item.id}>{item.id.slice(0, 8)}...</span>
                            <button
                              type="button"
                              onClick={() => handleCopyId(item.id)}
                              title="Copy Record ID"
                              aria-label="Copy Record ID"
                              className="text-slate-400 hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-200 transition-colors cursor-pointer"
                            >
                              {isCopied ? (
                                <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold ${
                              isPaid
                                ? "text-emerald-600 dark:text-emerald-400"
                                : "text-amber-600 dark:text-amber-400"
                            }`}
                          >
                            {isPaid ? (
                              <CheckCircle className="w-3.5 h-3.5" />
                            ) : (
                              <Clock className="w-3.5 h-3.5" />
                            )}
                            {item.paymentStatus || "PAID"}
                          </span>
                        </td>

                        <td className="px-5 py-4 text-right">
                          {item.receiptUrl ? (
                            <a
                              href={item.receiptUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-slate-50 dark:bg-slate-800/70 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-lg font-medium transition-colors whitespace-nowrap"
                            >
                              <FileText className="w-3.5 h-3.5 text-red-500 dark:text-red-400" />
                              View PDF
                            </a>
                          ) : (
                            <span className="text-slate-400 dark:text-slate-500 text-[10px] italic whitespace-nowrap">
                              Receipt generating...
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination footer */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-3 px-5 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 text-xs">
            <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400 font-semibold">
              <span>
                Showing {showingFrom}-{showingTo} of {totalItems}
              </span>
              <label className="flex items-center gap-1.5">
                Rows:
                <select
                  value={pageSize}
                  onChange={(e) => {
                    setPageSize(Number(e.target.value));
                    setPage(1);
                  }}
                  className="border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold focus:outline-none focus:ring-2 focus:ring-red-200 dark:focus:ring-red-900"
                >
                  {PAGE_SIZE_OPTIONS.map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                aria-label="Previous page"
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {getPageNumbers(page, totalPages).map((p, i) =>
                p === "..." ? (
                  <span
                    key={`dots-${i}`}
                    className="px-2 text-slate-400 dark:text-slate-500"
                  >
                    ...
                  </span>
                ) : (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    aria-current={p === page ? "page" : undefined}
                    className={`min-w-8 h-8 px-2 rounded-lg border font-bold transition-colors ${
                      p === page
                        ? "bg-red-600 text-white border-red-600"
                        : "bg-white text-slate-600 border-slate-200 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700 dark:hover:bg-slate-700"
                    }`}
                  >
                    {p}
                  </button>
                )
              )}

              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                aria-label="Next page"
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}