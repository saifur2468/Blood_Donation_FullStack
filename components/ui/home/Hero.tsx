"use client";

import React, { useEffect, useState } from "react";
import { Typewriter } from "react-simple-typewriter";
import { motion } from "framer-motion";
import {
  Check,
  Droplets,
  MoveRight,
  Users,
  HeartHandshake,
  FileText,
  Search,
} from "lucide-react";
import axios from "axios";

const features = [
  "Save a Life Today",
  "Find Nearby Donors",
  "Urgent Blood Requests",
  "Easy Registration",
];

export default function Hero() {
  const [districtQuery, setDistrictQuery] = useState("");
  const [stats, setStats] = useState({
    totalDonors: 23,
    totalBloodRequests: 18,
    totalUsers: 35,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token =
          typeof window !== "undefined"
            ? localStorage.getItem("accessToken")
            : null;
        const backendUrl =
          process.env.NEXT_PUBLIC_BACKEND_URL ||
          "https://l2-a6-blood-donation.vercel.app";

        const res = await axios.get(`${backendUrl}/api/v1/admin/reports`, {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });

        const reportData = res.data?.data || res.data;
        if (reportData && typeof reportData === "object") {
          setStats({
            totalDonors: reportData.totalDonors ?? 23,
            totalBloodRequests: reportData.totalBloodRequests ?? 18,
            totalUsers: reportData.totalUsers ?? 35,
          });
        }
      } catch (err) {
        console.error("Error fetching live stats for Hero section:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const handleFindSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = districtQuery.trim();
    window.location.href = trimmed
      ? `/FindDonor?location=${encodeURIComponent(trimmed)}`
      : "/FindDonor";
  };

  return (
    <section className="relative overflow-hidden bg-stone-50 text-stone-900 transition-colors duration-300 dark:bg-stone-950 dark:text-stone-100">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        {/* Top Split Grid: Left Content + Right Framed Media */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="lg:col-span-6">
            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-rose-200/80 bg-white px-3.5 py-1.5 text-xs font-semibold text-rose-700 shadow-xs dark:border-rose-900/60 dark:bg-stone-900 dark:text-rose-400 sm:text-sm"
            >
              <Droplets className="h-4 w-4 text-rose-600 dark:text-rose-400" />
              Become a Hero in Someone&apos;s Life
            </motion.div>

            {/* Heading + Typewriter */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="text-3xl font-extrabold leading-[1.12] tracking-tight text-stone-950 dark:text-white sm:text-4xl md:text-5xl lg:text-[3.35rem]"
            >
              The Gift of Blood is
              <br />
              <span className="bg-gradient-to-r from-red-600 via-rose-600 to-red-500 bg-clip-text text-transparent dark:from-red-400 dark:via-rose-400 dark:to-red-300">
                <Typewriter
                  words={["The Gift of Life.", "Hope for Someone."]}
                  loop
                  typeSpeed={65}
                  deleteSpeed={35}
                  delaySpeed={1800}
                />
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-4 max-w-xl text-sm leading-relaxed text-stone-600 dark:text-stone-300 sm:text-base"
            >
              Join{" "}
              <span className="font-bold text-rose-600 dark:text-rose-400">
                LifeDrop
              </span>{" "}
              to connect voluntary blood donors with patients in critical need.
              Your single donation can help save multiple lives quickly and
              safely.
            </motion.p>

            {/* Primary & Secondary Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <a
                href="/Register"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-red-700 dark:bg-red-600 dark:hover:bg-red-500"
              >
                Register as Donor
                <MoveRight className="h-4 w-4" />
              </a>

              <a
                href=""
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-800 transition-colors hover:border-rose-300 hover:bg-rose-50/60 hover:text-rose-700 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100 dark:hover:border-stone-600 dark:hover:bg-stone-800"
              >
                Create Blood Request
              </a>
            </motion.div>

            {/* Inline Features Strip */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-stone-600 dark:text-stone-400 sm:text-sm"
            >
              {features.map((feature) => (
                <span key={feature} className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                  {feature}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Framed Image Card (No Full-Bleed Background Image) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-md dark:border-stone-800 dark:bg-stone-900">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src="/img/bloodbank1.jpg"
                  alt="Blood donation care and donor support"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-2 p-5 text-white sm:flex-row sm:items-end sm:p-6">
                <div>
                  <p className="text-sm font-bold sm:text-base">
                    LifeDrop Donor Care Center
                  </p>
                  <p className="mt-0.5 text-xs text-stone-200 sm:text-sm">
                    Safe screening, fast matching &amp; 24/7 emergency response
                  </p>
                </div>
                <span className="w-fit rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur-xs">
                  Verified Network
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Summary / Live Stats Strip (Matching Reference Bottom Bar) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 grid grid-cols-1 divide-y divide-stone-200 rounded-2xl border border-stone-200 bg-white shadow-xs dark:divide-stone-800 dark:border-stone-800 dark:bg-stone-900 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0"
        >
          {/* Backend Stat 1: Total Donors */}
          <div className="flex items-center gap-3.5 p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-950/70 dark:text-rose-400">
              <HeartHandshake className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                Total Donors
              </p>
              <p className="mt-0.5 text-xl font-extrabold text-stone-900 dark:text-white sm:text-2xl">
                {loading ? "..." : `${stats.totalDonors}+`}
              </p>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                Ready to donate in emergencies
              </p>
            </div>
          </div>

          {/* Backend Stat 2: Blood Requests */}
          <div className="flex items-center gap-3.5 p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600 dark:bg-red-950/70 dark:text-red-400">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                Blood Requests
              </p>
              <p className="mt-0.5 text-xl font-extrabold text-stone-900 dark:text-white sm:text-2xl">
                {loading ? "..." : stats.totalBloodRequests}
              </p>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                Live patient requests tracked
              </p>
            </div>
          </div>

          {/* Backend Stat 3: Active Users */}
          <div className="flex items-center gap-3.5 p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/70 dark:text-amber-400">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                Active Users
              </p>
              <p className="mt-0.5 text-xl font-extrabold text-stone-900 dark:text-white sm:text-2xl">
                {loading ? "..." : stats.totalUsers}
              </p>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                Registered community members
              </p>
            </div>
          </div>

          {/* Quick Donor Search Box (Matching Bottom-Right Slot) */}
          <form
            onSubmit={handleFindSubmit}
            className="flex flex-col justify-center p-5"
          >
            <label
              htmlFor="hero-donor-location"
              className="text-xs font-medium text-stone-500 dark:text-stone-400"
            >
              Find Donor by Area / District
            </label>
            <div className="mt-2 flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                <input
                  id="hero-donor-location"
                  type="text"
                  value={districtQuery}
                  onChange={(e) => setDistrictQuery(e.target.value)}
                  placeholder="e.g. Dhaka, Sylhet"
                  className="w-full rounded-lg border border-stone-300 bg-stone-50 py-2 pl-9 pr-3 text-xs text-stone-900 placeholder:text-stone-400 focus:border-rose-500 focus:bg-white focus:outline-none dark:border-stone-700 dark:bg-stone-800 dark:text-white dark:placeholder:text-stone-500 dark:focus:border-rose-400 dark:focus:bg-stone-900"
                />
              </div>
              <button
                type="submit"
                className="shrink-0 cursor-pointer rounded-lg bg-stone-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-stone-800 dark:bg-rose-600 dark:hover:bg-rose-500"
              >
                Find
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}