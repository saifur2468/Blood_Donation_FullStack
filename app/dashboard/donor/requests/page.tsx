// "use client";

// import React, { useEffect, useState } from "react";
// import { AlertCircle, CheckCircle, Droplet } from "lucide-react";
// import SharedTable from "@/components/ui/tabel"; 
// import StatusBadge from "@/components/ui/badge"; 
// import { usePagination } from "@/hooks/usePagination"; 
// import { FaPhoenixFramework, FaPhoneAlt } from "react-icons/fa";
// import { MdBloodtype } from "react-icons/md";

// interface Patient {
//   fullName: string;
//   phoneNumber: string;
//   email: string;
// }

// interface BloodRequest {
//   id: string;
//   bloodGroup: string;
//   bagsNeeded: number;
//   hospitalName: string;
//   hospitalAddress: string;
//   city: string;
//   urgency: string;
//   status: string;
//   contactNumber: string;
//   neededBy: string;
//   patient: Patient;
// }

// export default function DonorRequestsPage() {
//   const [requests, setRequests] = useState<BloodRequest[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);
//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");

//   const limit = 5; 
//   const [totalItemsCount, setTotalItemsCount] = useState(0);

 
//   const { currentPage, nextpage, prevPage, jumpToPage, totalPages } = usePagination(totalItemsCount, limit);

//   const fetchPendingRequests = async (page: number) => {
//     try {
//       setLoading(true);
//       const token = localStorage.getItem("accessToken");
//       const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

//       const res = await fetch(`${baseUrl}/api/v1/blood-request/pending-requests?page=${page}&limit=${limit}`, {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       const result = await res.json();
//       if (result.success) {
//         setRequests(result.data?.result || result.data || []);
        
//         // Backend theke jodi total item ba total page ashe seta set korbe
//         const totalCount = result.data?.meta?.total || (result.data?.result?.length || 0);
//         setTotalItemsCount(totalCount);
//       } else {
//         setError(result.message || "Failed to fetch blood requests");
//       }
//     } catch (err: any) {
//       setError(err.message || "Something went wrong while fetching requests");
//     } finally {
//       setLoading(false);
//     }
//   };


//   useEffect(() => {
//     fetchPendingRequests(currentPage);
//   }, [currentPage]);

//   const handleAcceptRequest = async (requestId: string) => {
//     setActionLoadingId(requestId);
//     setMessage("");
//     setError("");

//     try {
//       const token = localStorage.getItem("accessToken");
//       const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

//       const res = await fetch(`${baseUrl}/api/v1/blood-request/${requestId}/accept`, {
//         method: "PATCH",
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       const result = await res.json();
//       if (!res.ok || result.success === false) {
//         throw new Error(result.message || "Failed to accept blood request");
//       }

//       setMessage("Blood request accepted successfully!");
      
//       await fetchPendingRequests(currentPage);
//     } catch (err: any) {
//       setError(err.message || "Something went wrong while accepting request");
//     } finally {
//       setActionLoadingId(null);
//     }
//   };

//   const columns = [
//     {
//       header: "Hospital & Location",
//       accessor: "hospitalName",
//       render: (row: BloodRequest) => (
//         <div className="flex items-center gap-3">
//           <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-400 flex items-center justify-center font-extrabold border border-red-100 dark:border-red-900 shrink-0">
//            <MdBloodtype />
//           </div>
//           <div>
//             <p className="font-extrabold text-slate-900 dark:text-slate-100">{row.hospitalName}</p>
//             <p className="text-[11px] text-slate-500 dark:text-slate-400">{row.hospitalAddress}, {row.city}</p>
//           </div>
//         </div>
//       ),
//     },
//     {
//       header: "Blood Info",
//       accessor: "bloodGroup",
//       render: (row: BloodRequest) => (
//         <div>
//           <span className="font-extrabold text-red-600 dark:text-red-400 uppercase">
//             {row.bloodGroup?.replace("_POSITIVE", "+").replace("_NEGATIVE", "-")}
//           </span>
//           <p className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold">{row.bagsNeeded} Bags Required</p>
//         </div>
//       ),
//     },
//     {
//       header: "Patient Details",
//       accessor: "patient",
//       render: (row: BloodRequest) => (
//         <div className="space-y-0.5">
//           <p className="font-bold text-slate-800 dark:text-slate-200">{row.patient?.fullName || "N/A"}</p>
//           <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-2"> <FaPhoneAlt />{row.contactNumber || row.patient?.phoneNumber || "N/A"}</p>
//         </div>
//       ),
//     },
//     {
//       header: "Urgency",
//       accessor: "urgency",
//       render: (row: BloodRequest) => (
//         <span className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold uppercase ${
//           row.urgency === "CRITICAL" ? "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300" :
//           row.urgency === "URGENT" ? "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300" : "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
//         }`}>
//           {row.urgency}
//         </span>
//       ),
//     },
//     {
//       header: "Action",
//       accessor: "id",
//       render: (row: BloodRequest) => (
//         <button
//           onClick={() => handleAcceptRequest(row.id)}
//           disabled={actionLoadingId === row.id}
//           className="px-4 py-2 bg-red-600 text-white rounded-xl text-xs font-extrabold hover:bg-red-700 dark:hover:bg-red-500 transition disabled:opacity-50 cursor-pointer shadow-sm"
//         >
//           {actionLoadingId === row.id ? "Accepting..." : "Accept Request"}
//         </button>
//       ),
//     },
//   ];

//   return (
//     <div className="max-w-6xl mx-auto space-y-6 pb-12">
//       <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
//         <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">Pending Blood Requests</h2>
//         <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">
//           Browse emergency blood requirements from patients and accept requests to help save lives.
//         </p>
//       </div>

//       {message && (
//         <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-emerald-600 dark:text-emerald-400 rounded-xl text-xs font-bold flex items-center gap-2">
//           <CheckCircle className="w-4 h-4" /> {message}
//         </div>
//       )}

//       {error && (
//         <div className="p-4 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 rounded-xl text-xs font-bold flex items-center gap-2">
//           <AlertCircle className="w-4 h-4" /> {error}
//         </div>
//       )}

   
//       <SharedTable
//         columns={columns}
//         data={requests}
//         currentPage={currentPage}
//         totalPages={totalPages}
//         onPageChange={(page) => jumpToPage(page)}
//         loading={loading}
//       />
//     </div>
//   );
// }
















"use client";

import React, { useEffect, useState } from "react";
import { AlertCircle, CheckCircle } from "lucide-react";
import SharedTable from "@/components/ui/tabel";
import { usePagination } from "@/hooks/usePagination";
import { FaPhoneAlt, FaExclamationTriangle, FaCalendarAlt, FaTimes } from "react-icons/fa";
import { MdBloodtype } from "react-icons/md";
import { toast } from "sonner";

interface Patient {
  fullName: string;
  phoneNumber: string;
  email: string;
}

interface BloodRequest {
  id: string;
  bloodGroup: string;
  bagsNeeded: number;
  hospitalName: string;
  hospitalAddress: string;
  city: string;
  urgency: string;
  status: string;
  contactNumber: string;
  neededBy: string;
  patient: Patient;
}

const COOLDOWN_DAYS = 120; // ৪ মাস (১২০ দিন)

export default function DonorRequestsPage() {
  const [requests, setRequests] = useState<BloodRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // ৪ মাসের কুলডাউন Alert Modal & Notice স্টেট
  const [alertModalMsg, setAlertModalMsg] = useState<string | null>(null);
  const [lastDonatedAt, setLastDonatedAt] = useState<string | null>(null);

  const limit = 5;
  const [totalItemsCount, setTotalItemsCount] = useState(0);

  const { currentPage, jumpToPage, totalPages } = usePagination(totalItemsCount, limit);

  // লোকালস্টোরেজ বা প্রোফাইল থেকে lastDonatedAt লোড করা
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedDate = localStorage.getItem("donorLastDonatedAt");
      if (savedDate) {
        setLastDonatedAt(savedDate);
      }
    }
  }, []);

  const fetchPendingRequests = async (page: number) => {
    try {
      setLoading(true);
      const token = localStorage.getItem("accessToken");
      const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

      const res = await fetch(
        `${baseUrl}/api/v1/blood-request/pending-requests?page=${page}&limit=${limit}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await res.json();
      if (result.success) {
        setRequests(result.data?.result || result.data || []);
        const totalCount = result.data?.meta?.total || result.data?.result?.length || 0;
        setTotalItemsCount(totalCount);
      } else {
        setError(result.message || "Failed to fetch blood requests");
      }
    } catch (err: any) {
      setError(err.message || "Something went wrong while fetching requests");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingRequests(currentPage);
  }, [currentPage]);

  const handleAcceptRequest = async (requestId: string) => {
    setActionLoadingId(requestId);
    setMessage("");
    setError("");

    try {
      const token = localStorage.getItem("accessToken");
      const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

      const res = await fetch(`${baseUrl}/api/v1/blood-request/${requestId}/accept`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await res.json();
      if (!res.ok || result.success === false) {
        const msg =
          result.message ||
          "আপনি ৪ মাসের ভেতর রক্ত দিয়েছেন, তাই ৪ মাসের আগে নতুন রিকোয়েস্ট Accept করতে পারবেন না!";
        setAlertModalMsg(msg);
        setError(msg);
        toast.error(msg);
        return;
      }

      // Accept সফল হলে lastDonatedAt সেভ করা (Dashboard Overview-তে নোটিস দেখানোর জন্য)
      const donatedDateIso =
        result.data?.updatedDonor?.lastDonatedAt ||
        result.data?.cooldownNotice?.lastDonatedAt ||
        new Date().toISOString();

      setLastDonatedAt(donatedDateIso);
      if (typeof window !== "undefined") {
        localStorage.setItem("donorLastDonatedAt", donatedDateIso);
      }

      const noticeMsg =
        result.data?.cooldownNotice?.message ||
        "Blood request accepted successfully! আপনি আজ রক্ত দিয়েছেন—৪ মাসের আগে আর নতুন রিকোয়েস্ট Accept করতে পারবেন না।";

      setMessage(noticeMsg);
      toast.success("Blood request accepted successfully!");
      await fetchPendingRequests(currentPage);
    } catch (err: any) {
      const fallbackMsg = err.message || "Something went wrong while accepting request";
      setError(fallbackMsg);
      setAlertModalMsg(fallbackMsg);
    } finally {
      setActionLoadingId(null);
    }
  };

  // ৪ মাসের নোটিস ক্যালকুলেশন
  const renderCooldownNotice = () => {
    if (!lastDonatedAt) return null;

    const donatedDate = new Date(lastDonatedAt);
    if (Number.isNaN(donatedDate.getTime())) return null;

    const nextEligibleDate = new Date(donatedDate);
    nextEligibleDate.setDate(nextEligibleDate.getDate() + COOLDOWN_DAYS);

    const daysRemaining = Math.ceil(
      (nextEligibleDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24)
    );

    if (daysRemaining <= 0) return null;

    const formattedDonated = donatedDate.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
    const formattedEligible = nextEligibleDate.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    return (
      <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 flex items-start gap-3">
        <FaExclamationTriangle className="text-amber-600 dark:text-amber-400 text-lg shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="text-xs sm:text-sm font-extrabold text-amber-900 dark:text-amber-200">
            Notice: আপনি {formattedDonated} তারিখে রক্ত দিয়েছেন — ৪ মাসের আগে ({formattedEligible}-এর আগে) নতুন রিকোয়েস্ট Accept করতে পারবেন না।
          </p>
          <p className="text-[11px] font-semibold text-amber-700 dark:text-amber-400 flex items-center gap-1.5">
            <FaCalendarAlt /> Next eligible date: {formattedEligible} ({daysRemaining} days remaining)
          </p>
        </div>
      </div>
    );
  };

  const columns = [
    {
      header: "Hospital & Location",
      accessor: "hospitalName",
      render: (row: BloodRequest) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-400 flex items-center justify-center font-extrabold border border-red-100 dark:border-red-900 shrink-0">
            <MdBloodtype />
          </div>
          <div>
            <p className="font-extrabold text-slate-900 dark:text-slate-100">{row.hospitalName}</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {row.hospitalAddress}, {row.city}
            </p>
          </div>
        </div>
      ),
    },
    {
      header: "Blood Info",
      accessor: "bloodGroup",
      render: (row: BloodRequest) => (
        <div>
          <span className="font-extrabold text-red-600 dark:text-red-400 uppercase">
            {row.bloodGroup?.replace("_POSITIVE", "+").replace("_NEGATIVE", "-")}
          </span>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold">
            {row.bagsNeeded} Bags Required
          </p>
        </div>
      ),
    },
    {
      header: "Patient Details",
      accessor: "patient",
      render: (row: BloodRequest) => (
        <div className="space-y-0.5">
          <p className="font-bold text-slate-800 dark:text-slate-200">
            {row.patient?.fullName || "N/A"}
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-2">
            <FaPhoneAlt />
            {row.contactNumber || row.patient?.phoneNumber || "N/A"}
          </p>
        </div>
      ),
    },
    {
      header: "Urgency",
      accessor: "urgency",
      render: (row: BloodRequest) => (
        <span
          className={`px-2.5 py-1 rounded-xl text-[10px] font-extrabold uppercase ${
            row.urgency === "CRITICAL"
              ? "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300"
              : row.urgency === "URGENT"
              ? "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
              : "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
          }`}
        >
          {row.urgency}
        </span>
      ),
    },
    {
      header: "Action",
      accessor: "id",
      render: (row: BloodRequest) => (
        <button
          onClick={() => handleAcceptRequest(row.id)}
          disabled={actionLoadingId === row.id}
          className="px-4 py-2 bg-red-600 text-white rounded-xl text-xs font-extrabold hover:bg-red-700 dark:hover:bg-red-500 transition disabled:opacity-50 cursor-pointer shadow-sm"
        >
          {actionLoadingId === row.id ? "Accepting..." : "Accept Request"}
        </button>
      ),
    },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Alert Modal when donor tries to accept before 4 months */}
      {alertModalMsg && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-800 rounded-xl max-w-md w-full p-6 shadow-xl space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5 text-amber-600 dark:text-amber-400">
                <FaExclamationTriangle className="text-xl shrink-0" />
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  ৪ মাসের নিয়ম (Cooldown Alert)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setAlertModalMsg(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                <FaTimes />
              </button>
            </div>

            <p className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 leading-relaxed">
              {alertModalMsg}
            </p>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setAlertModalMsg(null)}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-extrabold transition cursor-pointer"
              >
                বুঝেছি (OK)
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
          Pending Blood Requests
        </h2>
        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">
          Browse emergency blood requirements from patients and accept requests to help save lives.
        </p>
      </div>

      {/* Cooldown Notice Banner */}
      {renderCooldownNotice()}

      {message && (
        <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-emerald-600 dark:text-emerald-400 rounded-xl text-xs font-bold flex items-center gap-2">
          <CheckCircle className="w-4 h-4 shrink-0" /> <span>{message}</span>
        </div>
      )}

      {error && !alertModalMsg && (
        <div className="p-4 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 rounded-xl text-xs font-bold flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" /> <span>{error}</span>
        </div>
      )}

      <SharedTable
        columns={columns}
        data={requests}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={(page) => jumpToPage(page)}
        loading={loading}
      />
    </div>
  );
}