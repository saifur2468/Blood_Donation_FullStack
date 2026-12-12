// "use client";

// import React, { useState, useEffect } from "react";
// import Link from "next/link";
// import axios from "axios";
// import {
//   ResponsiveContainer,
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   CartesianGrid,
//   PieChart,
//   Pie,
//   Cell,
// } from "recharts";

// const BLUE = "#2f8bff";
// const YELLOW = "#fdd98a";
// const PURPLE = "#c9bdfc";
// const RED = "#f87171";

// // Recharts-er color gulo CSS variable theke ashe, jate dark mode-e auto change hoy
// const tooltipStyles = {
//   contentStyle: {
//     background: "var(--chart-tip-bg)",
//     border: "1px solid var(--chart-tip-border)",
//     borderRadius: 8,
//     color: "var(--chart-tip-text)",
//   },
//   labelStyle: { color: "var(--chart-tip-text)" },
//   itemStyle: { color: "var(--chart-tip-text)" },
// };

// const BLOOD_LABEL: Record<string, string> = {
//   A_POSITIVE: "A+",
//   A_NEGATIVE: "A-",
//   B_POSITIVE: "B+",
//   B_NEGATIVE: "B-",
//   AB_POSITIVE: "AB+",
//   AB_NEGATIVE: "AB-",
//   O_POSITIVE: "O+",
//   O_NEGATIVE: "O-",
// };
// const label = (bg?: string | null) => (bg ? BLOOD_LABEL[bg] || bg : "N/A");

// const urgencyStyle = (u: string) =>
//   u === "CRITICAL"
//     ? "bg-red-50 text-red-600 border-red-200 dark:bg-red-950/50 dark:text-red-300 dark:border-red-900"
//     : u === "URGENT"
//     ? "bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-900"
//     : "bg-slate-50 text-slate-500 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700";

// export default function DonorOverviewPage() {
//   const [profile, setProfile] = useState<any>(null);
//   const [requests, setRequests] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     const load = async () => {
//       try {
//         const token = localStorage.getItem("accessToken");
//         const backendUrl =
//           process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";
//         const headers = token ? { Authorization: `Bearer ${token}` } : {};

//         const [meRes, reqRes] = await Promise.allSettled([
//           axios.get(`${backendUrl}/api/v1/user/me`, { headers }),
//           axios.get(`${backendUrl}/api/v1/blood-request/pending-requests`, { headers }),
//         ]);

//         if (meRes.status === "fulfilled") setProfile(meRes.value.data.data);
//         if (reqRes.status === "fulfilled") setRequests(reqRes.value.data.data || []);

//         const failed = [meRes, reqRes].find((r) => r.status === "rejected") as
//           | PromiseRejectedResult
//           | undefined;
//         if (failed) {
//           setError(failed.reason?.response?.data?.message || failed.reason?.message || "Failed to load data");
//         }
//       } finally {
//         setLoading(false);
//       }
//     };
//     load();
//   }, []);

//   if (loading) {
//     return (
//       <div className="flex h-64 items-center justify-center text-xs font-semibold text-slate-500 dark:text-slate-400">
//         Loading your donor overview...
//       </div>
//     );
//   }

//   const myGroup = profile?.bloodGroup;
//   const myCity = profile?.city;

//   const totalPending = requests.length;
//   const matchingGroup = requests.filter((r) => r.bloodGroup === myGroup).length;
//   const criticalCount = requests.filter((r) => r.urgency === "CRITICAL").length;
//   const urgentCount = requests.filter((r) => r.urgency === "URGENT").length;
//   const otherCount = Math.max(totalPending - criticalCount - urgentCount, 0);

//   const daysSince = profile?.lastDonatedAt
//     ? Math.floor((Date.now() - new Date(profile.lastDonatedAt).getTime()) / 86400000)
//     : null;

//   // Chart: pending requests per blood group
//   const groupCounts: Record<string, number> = {};
//   requests.forEach((r) => {
//     const k = label(r.bloodGroup);
//     groupCounts[k] = (groupCounts[k] || 0) + 1;
//   });
//   const chartData = Object.entries(groupCounts).map(([name, count]) => ({ name, count }));

//   const donutData = [
//     { name: "Critical", value: criticalCount, color: RED },
//     { name: "Urgent", value: urgentCount, color: YELLOW },
//     { name: "Normal", value: otherCount, color: BLUE },
//   ];

//   const cards = [
//     { label: "PENDING REQUESTS", value: totalPending },
//     { label: `MATCHING ${label(myGroup)}`, value: matchingGroup },
//     { label: "CRITICAL REQUESTS", value: criticalCount },
//     {
//       label: "LAST DONATION",
//       value: daysSince === null ? "Never" : `${daysSince}d ago`,
//     },
//   ];

//   const latest = [...requests]
//     .sort((a, b) => (a.bloodGroup === myGroup ? -1 : 0) - (b.bloodGroup === myGroup ? -1 : 0))
//     .slice(0, 5);

//   return (
//     <div className="w-full space-y-5 font-sans [--chart-grid:#eef2f7] [--chart-cursor:#f8fafc] [--chart-tip-bg:#ffffff] [--chart-tip-border:#e2e8f0] [--chart-tip-text:#0f172a] dark:[--chart-grid:#1e293b] dark:[--chart-cursor:#1e293b] dark:[--chart-tip-bg:#0f172a] dark:[--chart-tip-border:#334155] dark:[--chart-tip-text:#f1f5f9]">
//       <div className="flex items-center justify-between">
//         <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100">Overview</h1>
//         {error ? (
//           <span className="rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-bold text-red-600 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300">
//             {error}
//           </span>
//         ) : (
//           <span
//             className={`rounded-full border px-3 py-1 text-xs font-bold ${
//               profile?.isAvailable
//                 ? "border-emerald-200 bg-emerald-50 text-emerald-600 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-400"
//                 : "border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400"
//             }`}
//           >
//             {profile?.isAvailable ? "Available to donate" : "Currently unavailable"}
//           </span>
//         )}
//       </div>

//       {/* Top row */}
//       <div className="grid grid-cols-1 gap-5 xl:grid-cols-5">
//         <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 xl:col-span-3">
//           <h3 className="mb-4 text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">
//             Pending requests by blood group
//           </h3>
//           <div className="h-64 w-full">
//             {chartData.length === 0 ? (
//               <div className="flex h-full items-center justify-center text-xs text-slate-400 dark:text-slate-500">
//                 No pending requests right now.
//               </div>
//             ) : (
//               <ResponsiveContainer width="100%" height="100%">
//                 <BarChart data={chartData} barSize={32}>
//                   <CartesianGrid strokeDasharray="0" vertical={false} stroke="var(--chart-grid)" />
//                   <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
//                   <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} allowDecimals={false} />
//                   <Tooltip cursor={{ fill: "var(--chart-cursor)" }} {...tooltipStyles} />
//                   <Bar dataKey="count" name="Requests" radius={[6, 6, 0, 0]}>
//                     {chartData.map((d) => (
//                       <Cell key={d.name} fill={d.name === label(myGroup) ? RED : BLUE} />
//                     ))}
//                   </Bar>
//                 </BarChart>
//               </ResponsiveContainer>
//             )}
//           </div>
//           {myGroup && (
//             <p className="mt-2 text-[11px] font-medium text-slate-400 dark:text-slate-500">
//               Your blood group ({label(myGroup)}) is highlighted in red.
//             </p>
//           )}
//         </div>

//         <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:col-span-2">
//           {cards.map((c) => (
//             <div
//               key={c.label}
//               className="flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
//             >
//               <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">{c.label}</p>
//               <h3 className="mt-3 text-3xl font-black text-slate-900 dark:text-slate-100">{c.value}</h3>
//               <p className="mt-3 border-t border-slate-100 pt-3 text-[11px] font-medium text-slate-400 dark:border-slate-800 dark:text-slate-500">
//                 {myCity ? `Based in ${myCity}` : "Live from your account"}
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Bottom row */}
//       <div className="grid grid-cols-1 gap-5 xl:grid-cols-5">
//         <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 xl:col-span-2">
//           <h3 className="mb-2 text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">
//             Requests by urgency
//           </h3>
//           <div className="h-52 w-full">
//             {totalPending === 0 ? (
//               <div className="flex h-full items-center justify-center text-xs text-slate-400 dark:text-slate-500">
//                 Nothing to show yet.
//               </div>
//             ) : (
//               <ResponsiveContainer width="100%" height="100%">
//                 <PieChart>
//                   <Pie data={donutData} dataKey="value" innerRadius={55} outerRadius={85} paddingAngle={2} stroke="none">
//                     {donutData.map((d) => (
//                       <Cell key={d.name} fill={d.color} />
//                     ))}
//                   </Pie>
//                   <Tooltip {...tooltipStyles} />
//                 </PieChart>
//               </ResponsiveContainer>
//             )}
//           </div>
//           <table className="mt-3 w-full text-xs">
//             <thead>
//               <tr className="text-left text-slate-400 dark:text-slate-500">
//                 <th className="pb-2 text-[10px] font-bold uppercase tracking-wider">Urgency</th>
//                 <th className="pb-2 text-right text-[10px] font-bold uppercase tracking-wider">Requests</th>
//               </tr>
//             </thead>
//             <tbody>
//               {donutData.map((d) => (
//                 <tr key={d.name} className="text-slate-700 dark:text-slate-300">
//                   <td className="py-1.5 font-medium">
//                     <span className="mr-2 inline-block h-2 w-2 rounded-full" style={{ backgroundColor: d.color }} />
//                     {d.name}
//                   </td>
//                   <td className="py-1.5 text-right font-bold">{d.value}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

        
//       </div>
//     </div>
//   );
// }










"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import axios from "axios";
import { FaExclamationTriangle, FaCalendarAlt } from "react-icons/fa";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const BLUE = "#2f8bff";
const YELLOW = "#fdd98a";
const PURPLE = "#c9bdfc";
const RED = "#f87171";

const COOLDOWN_DAYS = 120; // ৪ মাস (১২০ দিন)

const tooltipStyles = {
  contentStyle: {
    background: "var(--chart-tip-bg)",
    border: "1px solid var(--chart-tip-border)",
    borderRadius: 8,
    color: "var(--chart-tip-text)",
  },
  labelStyle: { color: "var(--chart-tip-text)" },
  itemStyle: { color: "var(--chart-tip-text)" },
};

const BLOOD_LABEL: Record<string, string> = {
  A_POSITIVE: "A+",
  A_NEGATIVE: "A-",
  B_POSITIVE: "B+",
  B_NEGATIVE: "B-",
  AB_POSITIVE: "AB+",
  AB_NEGATIVE: "AB-",
  O_POSITIVE: "O+",
  O_NEGATIVE: "O-",
};
const label = (bg?: string | null) => (bg ? BLOOD_LABEL[bg] || bg : "N/A");

const urgencyStyle = (u: string) =>
  u === "CRITICAL"
    ? "bg-red-50 text-red-600 border-red-200 dark:bg-red-950/50 dark:text-red-300 dark:border-red-900"
    : u === "URGENT"
    ? "bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-900"
    : "bg-slate-50 text-slate-500 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700";

export default function DonorOverviewPage() {
  const [profile, setProfile] = useState<any>(null);
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const token = localStorage.getItem("accessToken");
        const backendUrl =
          process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";
        const headers = token ? { Authorization: `Bearer ${token}` } : {};

        const [meRes, reqRes] = await Promise.allSettled([
          axios.get(`${backendUrl}/api/v1/user/me`, { headers }),
          axios.get(`${backendUrl}/api/v1/blood-request/pending-requests`, { headers }),
        ]);

        if (meRes.status === "fulfilled") {
          const userData = meRes.value.data.data;
          setProfile(userData);
          if (userData?.lastDonatedAt && typeof window !== "undefined") {
            localStorage.setItem("donorLastDonatedAt", userData.lastDonatedAt);
          }
        }
        if (reqRes.status === "fulfilled") setRequests(reqRes.value.data.data || []);

        const failed = [meRes, reqRes].find((r) => r.status === "rejected") as
          | PromiseRejectedResult
          | undefined;
        if (failed) {
          setError(
            failed.reason?.response?.data?.message ||
              failed.reason?.message ||
              "Failed to load data"
          );
        }
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center text-xs font-semibold text-slate-500 dark:text-slate-400">
        Loading your donor overview...
      </div>
    );
  }

  const myGroup = profile?.bloodGroup;
  const myCity = profile?.city;

  const totalPending = requests.length;
  const matchingGroup = requests.filter((r) => r.bloodGroup === myGroup).length;
  const criticalCount = requests.filter((r) => r.urgency === "CRITICAL").length;
  const urgentCount = requests.filter((r) => r.urgency === "URGENT").length;
  const otherCount = Math.max(totalPending - criticalCount - urgentCount, 0);

  // ৪ মাসের (১২০ দিনের) কুলডাউন হিসাব
  const rawLastDonated =
    profile?.lastDonatedAt ||
    (typeof window !== "undefined" ? localStorage.getItem("donorLastDonatedAt") : null);

  const lastDonatedDate = rawLastDonated ? new Date(rawLastDonated) : null;
  const isValidLastDate = lastDonatedDate && !Number.isNaN(lastDonatedDate.getTime());

  const daysSince = isValidLastDate
    ? Math.max(0, Math.floor((Date.now() - lastDonatedDate.getTime()) / 86400000))
    : null;

  const nextEligibleDate = isValidLastDate
    ? new Date(lastDonatedDate.getTime() + COOLDOWN_DAYS * 86400000)
    : null;

  const daysRemaining = nextEligibleDate
    ? Math.ceil((nextEligibleDate.getTime() - Date.now()) / 86400000)
    : 0;

  const isInCooldown = Boolean(isValidLastDate && daysRemaining > 0);

  const formattedLastDonated = isValidLastDate
    ? lastDonatedDate.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "";

  const formattedNextEligible = nextEligibleDate
    ? nextEligibleDate.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "";

  // Chart: pending requests per blood group
  const groupCounts: Record<string, number> = {};
  requests.forEach((r) => {
    const k = label(r.bloodGroup);
    groupCounts[k] = (groupCounts[k] || 0) + 1;
  });
  const chartData = Object.entries(groupCounts).map(([name, count]) => ({ name, count }));

  const donutData = [
    { name: "Critical", value: criticalCount, color: RED },
    { name: "Urgent", value: urgentCount, color: YELLOW },
    { name: "Normal", value: otherCount, color: BLUE },
  ];

  const cards = [
    { label: "PENDING REQUESTS", value: totalPending },
    { label: `MATCHING ${label(myGroup)}`, value: matchingGroup },
    { label: "CRITICAL REQUESTS", value: criticalCount },
    {
      label: "LAST DONATION",
      value: daysSince === null ? "Never" : daysSince === 0 ? "Today" : `${daysSince}d ago`,
    },
  ];

  const latest = [...requests]
    .sort((a, b) => (a.bloodGroup === myGroup ? -1 : 0) - (b.bloodGroup === myGroup ? -1 : 0))
    .slice(0, 5);

  return (
    <div className="w-full space-y-5 font-sans [--chart-grid:#eef2f7] [--chart-cursor:#f8fafc] [--chart-tip-bg:#ffffff] [--chart-tip-border:#e2e8f0] [--chart-tip-text:#0f172a] dark:[--chart-grid:#1e293b] dark:[--chart-cursor:#1e293b] dark:[--chart-tip-bg:#0f172a] dark:[--chart-tip-border:#334155] dark:[--chart-tip-text:#f1f5f9]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100">
          Overview
        </h1>
        {error ? (
          <span className="rounded-xl border border-red-200 bg-red-50 px-3 py-1 text-xs font-bold text-red-600 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300">
            {error}
          </span>
        ) : isInCooldown ? (
          <span className="rounded-xl border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300">
            Cooldown: {daysRemaining}d left (4 Months Rule)
          </span>
        ) : (
          <span
            className={`rounded-xl border px-3 py-1 text-xs font-bold ${
              profile?.isAvailable
                ? "border-emerald-200 bg-emerald-50 text-emerald-600 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-400"
                : "border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400"
            }`}
          >
            {profile?.isAvailable ? "Available to donate" : "Currently unavailable"}
          </span>
        )}
      </div>

      {/* 4-Month Cooldown Notice Banner */}
      {isInCooldown && (
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 shadow-sm dark:border-amber-800 dark:bg-amber-950/40 flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0 mt-0.5">
            <FaExclamationTriangle className="text-lg" />
          </div>
          <div className="space-y-1 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs sm:text-sm font-extrabold text-amber-900 dark:text-amber-200">
                Donation Notice (৪ মাসের বিরতি নিয়ম)
              </h3>
              <span className="px-2.5 py-0.5 text-[11px] font-extrabold rounded-xl bg-amber-200/80 text-amber-900 dark:bg-amber-900 dark:text-amber-200">
                আরও {daysRemaining} দিন বাকি
              </span>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-amber-800 dark:text-amber-300 leading-relaxed">
              আপনি <strong>{formattedLastDonated}</strong> তারিখে রক্ত দিয়েছেন।{" "}
              <strong>৪ মাসের আগে</strong> (<strong>{formattedNextEligible}</strong>-এর আগে) আপনি আর
              রক্ত দিতে বা নতুন কোনো ব্লাড রিকোয়েস্ট Accept করতে পারবেন না।
            </p>
            <p className="text-[11px] font-semibold text-amber-700 dark:text-amber-400 flex items-center gap-1.5 pt-0.5">
              <FaCalendarAlt className="shrink-0" />
              Next eligible donation date: <strong>{formattedNextEligible}</strong>
            </p>
          </div>
        </div>
      )}

      {/* Top row */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-5">
        <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 xl:col-span-3">
          <h3 className="mb-4 text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            Pending requests by blood group
          </h3>
          <div className="h-64 w-full">
            {chartData.length === 0 ? (
              <div className="flex h-full items-center justify-center text-xs text-slate-400 dark:text-slate-500">
                No pending requests right now.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} barSize={32}>
                  <CartesianGrid strokeDasharray="0" vertical={false} stroke="var(--chart-grid)" />
                  <XAxis
                    dataKey="name"
                    stroke="#94a3b8"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="#94a3b8"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    allowDecimals={false}
                  />
                  <Tooltip cursor={{ fill: "var(--chart-cursor)" }} {...tooltipStyles} />
                  <Bar dataKey="count" name="Requests" radius={[6, 6, 0, 0]}>
                    {chartData.map((d) => (
                      <Cell key={d.name} fill={d.name === label(myGroup) ? RED : BLUE} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
          {myGroup && (
            <p className="mt-2 text-[11px] font-medium text-slate-400 dark:text-slate-500">
              Your blood group ({label(myGroup)}) is highlighted in red.
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:col-span-2">
          {cards.map((c) => (
            <div
              key={c.label}
              className="flex flex-col justify-between rounded-xl border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                {c.label}
              </p>
              <h3 className="mt-3 text-3xl font-black text-slate-900 dark:text-slate-100">
                {c.value}
              </h3>
              <p className="mt-3 border-t border-slate-100 pt-3 text-[11px] font-medium text-slate-400 dark:border-slate-800 dark:text-slate-500">
                {myCity ? `Based in ${myCity}` : "Live from your account"}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-5">
        <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 xl:col-span-2">
          <h3 className="mb-2 text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            Requests by urgency
          </h3>
          <div className="h-52 w-full">
            {totalPending === 0 ? (
              <div className="flex h-full items-center justify-center text-xs text-slate-400 dark:text-slate-500">
                Nothing to show yet.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={donutData}
                    dataKey="value"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={2}
                    stroke="none"
                  >
                    {donutData.map((d) => (
                      <Cell key={d.name} fill={d.color} />
                    ))}
                  </Pie>
                  <Tooltip {...tooltipStyles} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
          <table className="mt-3 w-full text-xs">
            <thead>
              <tr className="text-left text-slate-400 dark:text-slate-500">
                <th className="pb-2 text-[10px] font-bold uppercase tracking-wider">Urgency</th>
                <th className="pb-2 text-right text-[10px] font-bold uppercase tracking-wider">
                  Requests
                </th>
              </tr>
            </thead>
            <tbody>
              {donutData.map((d) => (
                <tr key={d.name} className="text-slate-700 dark:text-slate-300">
                  <td className="py-1.5 font-medium">
                    <span
                      className="mr-2 inline-block h-2 w-2 rounded-full"
                      style={{ backgroundColor: d.color }}
                    />
                    {d.name}
                  </td>
                  <td className="py-1.5 text-right font-bold">{d.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Recent matching requests preview */}
        <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 xl:col-span-3 flex flex-col justify-between">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                Recent Pending Requests
              </h3>
              <Link
                href="/dashboard/donor/requests"
                className="text-xs font-bold text-red-600 hover:underline dark:text-red-400"
              >
                View all
              </Link>
            </div>

            {latest.length === 0 ? (
              <div className="flex h-48 items-center justify-center text-xs text-slate-400 dark:text-slate-500">
                No pending blood requests available right now.
              </div>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {latest.map((req) => (
                  <div
                    key={req.id}
                    className="flex items-center justify-between gap-3 py-3 text-xs"
                  >
                    <div>
                      <p className="font-bold text-slate-900 dark:text-slate-100">
                        {req.hospitalName}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {req.city} • {req.bagsNeeded} bag(s)
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-xl bg-red-50 px-2.5 py-1 text-[11px] font-extrabold text-red-600 dark:bg-red-950/50 dark:text-red-400">
                        {label(req.bloodGroup)}
                      </span>
                      <span
                        className={`rounded-xl border px-2 py-0.5 text-[10px] font-bold uppercase ${urgencyStyle(
                          req.urgency
                        )}`}
                      >
                        {req.urgency}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}