"use client";

import React, { useEffect, useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  CheckCircle,
} from "lucide-react";
import { toast } from "sonner";

const BASE_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

type Profile = {
  fullName: string;
  email: string;
  phoneNumber: string;
  address: string;
  bloodGroup: string;
  role: string;
  isAvailable: boolean;
  profilePhoto: string;
};

const getInitials = (name: string) => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "U";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

export default function PatientProfilePage() {
  const [isMounted, setIsMounted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const [profile, setProfile] = useState<Profile>({
    fullName: "",
    email: "",
    phoneNumber: "",
    address: "",
    bloodGroup: "",
    role: "",
    isAvailable: false,
    profilePhoto: "",
  });

  // =========================================================
  // GET PROFILE
  // =========================================================
  useEffect(() => {
    setIsMounted(true);

    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("accessToken");

        if (!token) {
          throw new Error("Authentication token not found");
        }

        const res = await fetch(
          `${BASE_URL}/api/v1/user/me`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const result = await res.json();

        console.log("GET PROFILE RESPONSE:", result);

        if (!res.ok || !result.success || !result.data) {
          throw new Error(
            result.message || "Failed to load profile"
          );
        }

        const d = result.data;

        setProfile({
          fullName: d.fullName || "",
          email: d.email || "",
          phoneNumber: d.phoneNumber || "",
          address: d.city || "",
          bloodGroup: d.bloodGroup || "",
          role: d.role || "",
          isAvailable: Boolean(d.isAvailable),
          profilePhoto: d.profilePhoto || "",
        });
      } catch (err: any) {
        console.error("PROFILE FETCH ERROR:", err);

        toast.error(err.message || "Could not fetch profile data");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // =========================================================
  // UPDATE PROFILE
  // JSON REQUEST
  // No FormData
  // No Profile Photo Upload
  // =========================================================
  const handleUpdate = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    try {
      setUpdating(true);

      const token = localStorage.getItem("accessToken");

      if (!token) {
        throw new Error("Authentication token not found");
      }

      const requestBody = {
        fullName: profile.fullName,
        phone: profile.phoneNumber,
        location: profile.address,
        availabilityStatus: profile.isAvailable,
      };

      console.log("UPDATE PROFILE REQUEST:", requestBody);

      const res = await fetch(
        `${BASE_URL}/api/v1/user/update-profile`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(requestBody),
        }
      );

      const result = await res.json();

      console.log("UPDATE PROFILE RESPONSE:", result);

      if (!res.ok || !result.success) {
        throw new Error(
          result.message || "Failed to update profile"
        );
      }

      const d = result.data;

      if (d) {
        setProfile((prev) => ({
          ...prev,

          fullName:
            d.fullName !== undefined
              ? d.fullName
              : prev.fullName,

          phoneNumber:
            d.phoneNumber !== undefined
              ? d.phoneNumber
              : prev.phoneNumber,

          address:
            d.city !== undefined
              ? d.city
              : prev.address,

          isAvailable:
            d.isAvailable !== undefined
              ? Boolean(d.isAvailable)
              : prev.isAvailable,

          profilePhoto:
            d.profilePhoto !== undefined
              ? d.profilePhoto
              : prev.profilePhoto,
        }));

        // Update localStorage user information
        try {
          const savedUser = JSON.parse(
            localStorage.getItem("user") || "{}"
          );

          localStorage.setItem(
            "user",
            JSON.stringify({
              ...savedUser,
              ...d,
            })
          );
        } catch (storageError) {
          console.warn(
            "Could not update localStorage:",
            storageError
          );
        }
      }

      toast.success("Profile updated successfully!");
    } catch (err: any) {
      console.error("UPDATE PROFILE ERROR:", err);

      toast.error(
        err.message || "Something went wrong while updating profile"
      );
    } finally {
      setUpdating(false);
    }
  };

  // =========================================================
  // LOADING
  // =========================================================
  if (!isMounted || loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-3 h-10 w-10 animate-spin rounded-full border-4 border-slate-200 dark:border-slate-700 border-t-red-600" />

          <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
            Loading profile...
          </p>
        </div>
      </div>
    );
  }

  const formattedBloodGroup = profile.bloodGroup
    ? profile.bloodGroup.replace("_POSITIVE", "+").replace("_NEGATIVE", "-")
    : "-";

  // =========================================================
  // UI
  // =========================================================
  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-12">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
          Patient Profile
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Keep your contact information, blood group, and donation availability up to date.
        </p>
      </div>

      {/* Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Summary Card */}
        <aside className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
          <div className="flex items-start justify-between gap-3 pb-5 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-3.5 min-w-0">
              {profile.profilePhoto ? (
                <img
                  src={profile.profilePhoto}
                  alt={profile.fullName || "User avatar"}
                  className="h-11 w-11 shrink-0 rounded-lg object-cover border border-slate-200 dark:border-slate-700"
                />
              ) : (
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-slate-900 dark:bg-slate-100 text-xs font-extrabold tracking-wider text-white dark:text-slate-900">
                  {getInitials(profile.fullName)}
                </div>
              )}

              <div className="min-w-0">
                <h2 className="truncate text-base font-bold text-slate-900 dark:text-slate-100">
                  {profile.fullName || "User"}
                </h2>
                <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                  {profile.address || "Location not set"}
                </p>
              </div>
            </div>

            <span className="notranslate shrink-0 font-mono text-lg font-extrabold text-red-600 dark:text-red-400">
              {formattedBloodGroup}
            </span>
          </div>

          <div className="space-y-3 py-5 border-b border-slate-100 dark:border-slate-800 text-xs">
            <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
              <Mail className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
              <span className="truncate">{profile.email || "-"}</span>
            </div>

            <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
              <Phone className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
              <span className="truncate">{profile.phoneNumber || "-"}</span>
            </div>

            <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
              <MapPin className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
              <span className="truncate">
                {profile.address || "Address not set"}
              </span>
            </div>
          </div>

          <div className="pt-4">
            <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
              Donation Status
            </p>
            <div className="mt-2 flex items-center gap-2 text-xs font-semibold">
              {profile.isAvailable ? (
                <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                  <CheckCircle className="h-4 w-4" />
                  Available to donate blood
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                  <span className="h-2 w-2 rounded-full bg-slate-400 dark:bg-slate-500" />
                  Currently unavailable
                </span>
              )}
            </div>
          </div>
        </aside>

        {/* Right Edit Form Card */}
        <form
          onSubmit={handleUpdate}
          className="lg:col-span-8 space-y-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 text-xs"
        >
          <div className="pb-4 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Personal Details
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Verified details help partner hospitals and clinics reach you faster.
            </p>
          </div>

          {/* Full Name */}
          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300">
              Full Name
            </label>
            <input
              type="text"
              required
              value={profile.fullName}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  fullName: e.target.value,
                })
              }
              className="mt-1.5 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 px-3.5 py-2.5 text-xs font-medium text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none transition focus:border-slate-400 dark:focus:border-slate-500 focus:ring-2 focus:ring-slate-100 dark:focus:ring-slate-800"
              placeholder="Enter your full name"
            />
          </div>

          {/* Email & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300">
                Email
              </label>
              <input
                type="email"
                disabled
                value={profile.email}
                className="mt-1.5 w-full cursor-not-allowed rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-xs text-slate-500 dark:text-slate-400"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300">
                Phone Number
              </label>
              <input
                type="text"
                required
                value={profile.phoneNumber}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    phoneNumber: e.target.value,
                  })
                }
                className="mt-1.5 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 px-3.5 py-2.5 text-xs font-medium text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none transition focus:border-slate-400 dark:focus:border-slate-500 focus:ring-2 focus:ring-slate-100 dark:focus:ring-slate-800"
                placeholder="Enter phone number"
              />
            </div>
          </div>

          {/* Address & Blood Group */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300">
                Address / City
              </label>
              <input
                type="text"
                value={profile.address}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    address: e.target.value,
                  })
                }
                className="mt-1.5 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 px-3.5 py-2.5 text-xs font-medium text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none transition focus:border-slate-400 dark:focus:border-slate-500 focus:ring-2 focus:ring-slate-100 dark:focus:ring-slate-800"
                placeholder="Enter your city"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300">
                Blood Group
              </label>
              <input
                type="text"
                disabled
                value={formattedBloodGroup}
                className="notranslate mt-1.5 w-full cursor-not-allowed rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-xs font-bold text-slate-600 dark:text-slate-300"
              />
            </div>
          </div>

          {/* Availability Toggle Card */}
          <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 px-4 py-3.5">
            <div>
              <p className="font-bold text-slate-800 dark:text-slate-100">
                Available to donate
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                Turn this on when you are available to donate blood.
              </p>
            </div>

            <label className="inline-flex items-center gap-2.5 cursor-pointer shrink-0">
              <span className="font-mono text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400">
                {profile.isAvailable ? "ON" : "OFF"}
              </span>
              <input
                type="checkbox"
                checked={profile.isAvailable}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    isAvailable: e.target.checked,
                  })
                }
                className="sr-only peer"
              />
              <span className="relative h-6 w-11 rounded-full bg-slate-300 dark:bg-slate-700 transition-colors peer-checked:bg-red-600 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-transform peer-checked:after:translate-x-5" />
            </label>
          </div>

          {/* Submit */}
          <div className="flex justify-end border-t border-slate-100 dark:border-slate-800 pt-4">
            <button
              type="submit"
              disabled={updating}
              className="flex items-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-red-700 dark:hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
            >
              {updating ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Updating...
                </>
              ) : (
                <>
                  <CheckCircle className="h-4 w-4" />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}