"use client";

import React, { useState } from "react";
import {
  Calendar,
  Scale,
  Heart,
  Clock,
  Check,
  X,
  RotateCcw,
} from "lucide-react";

interface PrepItem {
  id: string;
  text: string;
}

interface SelfCheckQuestion {
  id: string;
  question: string;
  hint: string;
}

interface BloodGroupOption {
  code: string;
  demandLabel: string;
  canGiveTo: string[];
  summary: string;
}

const PREP_ITEMS: PrepItem[] = [
  {
    id: "meal",
    text: "Eat a healthy, iron-rich meal before donating.",
  },
  {
    id: "fluids",
    text: "Drink plenty of fluids (water or juice) before your visit.",
  },
  {
    id: "sleep",
    text: "Get a good night's sleep of 7–8 hours prior to donation.",
  },
  {
    id: "avoid",
    text: "Avoid alcohol and heavy exercises right before donation.",
  },
];

const WAIT_ITEMS: string[] = [
  "People who are currently unwell, cold, or have a fever.",
  "People taking certain prescription medications or antibiotics.",
  "Pregnant individuals or those temporarily post-childbirth.",
  "Recent body art, tattoos, or surgical procedures.",
];

const SELF_CHECK_QUESTIONS: SelfCheckQuestion[] = [
  {
    id: "age",
    question: "Are you generally 18 years or older (within local donor age guidelines)?",
    hint: "Minimum and maximum age limits depend on local blood bank guidelines.",
  },
  {
    id: "weight",
    question: "Do you weigh at least 50 kg (110 lbs)?",
    hint: "Standard whole blood donation typically requires at least 50 kg.",
  },
  {
    id: "health",
    question: "Are you feeling well today with no fever, cold, or active infection?",
    hint: "You should feel healthy on donation day and pass screening/hemoglobin checks.",
  },
  {
    id: "deferral",
    question: "Have you avoided recent tattoos/body art, surgery, or restricted medications?",
    hint: "If unsure about a recent procedure or medication, consult a medical officer.",
  },
];

const BLOOD_GROUPS: BloodGroupOption[] = [
  {
    code: "O-",
    demandLabel: "Selected",
    canGiveTo: ["Everyone"],
    summary:
      "O-negative red cells can be transfused to patients of any blood group during emergencies.",
  },
  {
    code: "O+",
    demandLabel: "Most Common",
    canGiveTo: ["O+", "A+", "B+", "AB+"],
    summary:
      "O-positive red cells can help any Rh-positive recipient and are heavily needed across hospitals.",
  },
  {
    code: "A-",
    demandLabel: "High Demand",
    canGiveTo: ["A-", "A+", "AB-", "AB+"],
    summary:
      "A-negative donations support both A and AB patients and are vital for maintaining balanced reserves.",
  },
  {
    code: "A+",
    demandLabel: "Widespread",
    canGiveTo: ["A+", "AB+"],
    summary:
      "A-positive blood helps A+ and AB+ patients in trauma care, surgery, and ongoing medical treatments.",
  },
  {
    code: "B-",
    demandLabel: "Rare Type",
    canGiveTo: ["B-", "B+", "AB-", "AB+"],
    summary:
      "B-negative donors play a crucial role for B and AB patients, especially when rare types are needed.",
  },
  {
    code: "B+",
    demandLabel: "Common",
    canGiveTo: ["B+", "AB+"],
    summary:
      "B-positive red cells support B+ and AB+ patients and help meet everyday hospital demand.",
  },
  {
    code: "AB-",
    demandLabel: "Very Rare",
    canGiveTo: ["AB-", "AB+"],
    summary:
      "AB-negative is one of the rarest blood types and is especially valuable for compatible recipients.",
  },
  {
    code: "AB+",
    demandLabel: "Universal Recipient",
    canGiveTo: ["AB+"],
    summary:
      "AB-positive red cells help AB+ patients directly, while AB plasma is also widely valued in care.",
  },
];

export default function WhoCanDonateSection() {
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [isSelfCheckOpen, setIsSelfCheckOpen] = useState(false);
  const [answers, setAnswers] = useState<Record<string, "yes" | "no" | null>>({});
  const [selectedGroupCode, setSelectedGroupCode] = useState<string>("O-");

  const readyCount = PREP_ITEMS.filter((item) => checkedIds[item.id]).length;

  const selectedGroup =
    BLOOD_GROUPS.find((bg) => bg.code === selectedGroupCode) || BLOOD_GROUPS[0];

  const togglePrepItem = (id: string) => {
    setCheckedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleAnswer = (qId: string, value: "yes" | "no") => {
    setAnswers((prev) => ({
      ...prev,
      [qId]: value,
    }));
  };

  const resetSelfCheck = () => {
    setAnswers({});
  };

  const answeredCount = Object.values(answers).filter(Boolean).length;
  const hasNoAnswer = Object.values(answers).some((val) => val === "no");
  const allYes =
    answeredCount === SELF_CHECK_QUESTIONS.length && !hasNoAnswer;

  return (
    <section
      aria-labelledby="eligibility-heading"
      className="bg-stone-50 py-14 text-stone-900 transition-colors duration-300 dark:bg-black dark:text-stone-100 sm:py-16"
    >
      <div className="mx-auto max-w-6xl space-y-16 px-4 sm:px-6 lg:px-8">
        {/* =========================
            1. WHO CAN DONATE BLOOD?
        ========================== */}
        <div>
          {/* Header Row */}
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2
                id="eligibility-heading"
                className="font-serif text-3xl font-bold tracking-tight text-red-600 dark:text-white sm:text-4xl"
              >
                Who can donate blood?
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                Standard baseline guidelines protect your well-being and ensure every
                donated unit is safe for hospital patients.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsSelfCheckOpen(true)}
              className="w-fit shrink-0 cursor-pointer rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-xs font-semibold text-stone-800 shadow-2xs transition-colors hover:border-stone-400 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100 dark:hover:border-stone-600 dark:hover:bg-stone-800 sm:text-sm"
            >
              Take 4–Question Self-Check
            </button>
          </div>

          {/* Top 3-Column Eligibility Cards */}
          <div className="grid grid-cols-1 divide-y divide-stone-200 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xs dark:divide-stone-800 dark:border-stone-800 dark:bg-stone-900 md:grid-cols-3 md:divide-x md:divide-y-0">
            {/* Card 1: Age */}
            <div className="p-6 sm:p-7">
              <div className="flex items-center justify-between text-xs font-medium text-stone-500 dark:text-stone-400">
                <span>Age Requirement</span>
                <Calendar className="h-4 w-4 text-stone-400 dark:text-stone-500" />
              </div>
              <p className="mt-5 font-serif text-2xl font-bold text-stone-950 dark:text-white sm:text-[1.7rem]">
                Usually 18+
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-stone-600 dark:text-stone-400 sm:text-sm">
                The minimum and maximum eligible age depend on local blood
                donation guidelines and center policies.
              </p>
            </div>

            {/* Card 2: Weight */}
            <div className="p-6 sm:p-7">
              <div className="flex items-center justify-between text-xs font-medium text-stone-500 dark:text-stone-400">
                <span>Weight Requirement</span>
                <Scale className="h-4 w-4 text-stone-400 dark:text-stone-500" />
              </div>
              <p className="mt-5 font-serif text-2xl font-bold text-stone-950 dark:text-white sm:text-[1.7rem]">
                Often 50 kg+
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-stone-600 dark:text-stone-400 sm:text-sm">
                Many donation centers require at least 50 kg (110 lbs) for a
                standard whole blood donation safety.
              </p>
            </div>

            {/* Card 3: Good Health */}
            <div className="p-6 sm:p-7">
              <div className="flex items-center justify-between text-xs font-medium text-stone-500 dark:text-stone-400">
                <span>Good Health</span>
                <Heart className="h-4 w-4 text-stone-400 dark:text-stone-500" />
              </div>
              <p className="mt-5 font-serif text-2xl font-bold text-stone-950 dark:text-white sm:text-[1.7rem]">
                Fit &amp; Healthy
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-stone-600 dark:text-stone-400 sm:text-sm">
                You should feel well on the day and pass the required health
                screen and hemoglobin testing.
              </p>
            </div>
          </div>

          {/* Bottom 2-Column Split: Before You Donate & When To Wait */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Left Panel: Before You Donate */}
            <div className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs dark:border-stone-800 dark:bg-stone-900 sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    Before You Donate
                  </span>
                  <span className="text-xs font-medium text-stone-500 dark:text-stone-400">
                    {readyCount}/{PREP_ITEMS.length} ready
                  </span>
                </div>

                <h3 className="mt-1.5 font-serif text-xl font-bold text-stone-950 dark:text-white sm:text-2xl">
                  Prepare for your donation
                </h3>

                <ul className="mt-5 divide-y divide-stone-100 dark:divide-stone-800/80">
                  {PREP_ITEMS.map((item) => {
                    const isChecked = !!checkedIds[item.id];
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => togglePrepItem(item.id)}
                          aria-pressed={isChecked}
                          className="flex w-full cursor-pointer items-center gap-3.5 py-3.5 text-left transition-colors hover:text-stone-950 dark:hover:text-white"
                        >
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                              isChecked
                                ? "border-emerald-600 bg-emerald-600 text-white dark:border-emerald-500 dark:bg-emerald-500"
                                : "border-stone-300 bg-white dark:border-stone-600 dark:bg-stone-800"
                            }`}
                          >
                            {isChecked && <Check className="h-3 w-3 stroke-[3]" />}
                          </span>
                          <span
                            className={`text-xs leading-relaxed sm:text-sm ${
                              isChecked
                                ? "text-stone-400 line-through dark:text-stone-500"
                                : "text-stone-700 dark:text-stone-300"
                            }`}
                          >
                            {item.text}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="mt-6 flex flex-col justify-between gap-3 border-t border-stone-100 pt-5 dark:border-stone-800 sm:flex-row sm:items-center">
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  Check off each item as you prepare for your appointment.
                </p>

                <a
                  href="/Register"
                  className="inline-flex w-fit shrink-0 items-center justify-center rounded-lg bg-stone-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-stone-800 dark:bg-white dark:text-stone-950 dark:hover:bg-stone-200 sm:text-sm"
                >
                  Book Donation
                </a>
              </div>
            </div>

            {/* Right Panel: When To Wait */}
            <div className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs dark:border-stone-800 dark:bg-stone-900 sm:p-7">
              <div>
                <span className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                  When To Wait
                </span>

                <h3 className="mt-1.5 font-serif text-xl font-bold text-stone-950 dark:text-white sm:text-2xl">
                  You may need medical clearance
                </h3>

                <ul className="mt-5 divide-y divide-stone-100 dark:divide-stone-800/80">
                  {WAIT_ITEMS.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3.5 py-3.5 text-xs leading-relaxed text-stone-700 dark:text-stone-300 sm:text-sm"
                    >
                      <Clock className="h-4 w-4 shrink-0 text-rose-500 dark:text-rose-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-col justify-between gap-3 border-t border-stone-100 pt-5 dark:border-stone-800 sm:flex-row sm:items-center">
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  Most temporary deferrals clear within days to a few months.
                </p>

                <button
                  type="button"
                  onClick={() => setIsSelfCheckOpen(true)}
                  className="w-fit shrink-0 cursor-pointer text-xs font-semibold text-rose-600 underline-offset-4 hover:underline dark:text-rose-400 sm:text-sm"
                >
                  Review Eligibility Questions
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* =========================
            2. WHO CAN YOUR BLOOD HELP?
        ========================== */}
        <div aria-labelledby="blood-help-heading">
          {/* Header Row */}
          <div className="flex flex-col justify-between gap-3 border-b border-stone-200 pb-5 dark:border-stone-800 sm:flex-row sm:items-end">
            <div>
              <h2
                id="blood-help-heading"
                className="font-serif text-3xl font-bold tracking-tight text-red-600 dark:text-white sm:text-4xl"
              >
                Who can your blood help?
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-stone-400 sm:text-sm">
                Select your blood group below to view match details and recipients.
              </p>
            </div>

            <p className="text-xs text-stone-600 dark:text-stone-400 sm:text-sm">
              Selected group:{" "}
              <strong className="font-bold text-stone-950 dark:text-white">
                {selectedGroup.code}
              </strong>
              <span className="mx-2 text-stone-300 dark:text-stone-700">·</span>
              <span>
                Can give to:{" "}
                <strong className="font-semibold text-stone-900 dark:text-stone-200">
                  {selectedGroup.canGiveTo.join(", ")}
                </strong>
              </span>
            </p>
          </div>

          {/* 4x2 Blood Group Grid */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BLOOD_GROUPS.map((group) => {
              const isSelected = group.code === selectedGroup.code;
              return (
                <button
                  key={group.code}
                  type="button"
                  onClick={() => setSelectedGroupCode(group.code)}
                  aria-pressed={isSelected}
                  className={`flex cursor-pointer flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-200 ${
                    isSelected
                      ? "border-rose-600 bg-white shadow-2xs ring-1 ring-rose-600/20 dark:border-rose-500 dark:bg-stone-900 dark:ring-rose-500/30"
                      : "border-stone-200 bg-white hover:border-stone-300 hover:bg-stone-50/70 dark:border-stone-800 dark:bg-stone-900/90 dark:hover:border-stone-700 dark:hover:bg-stone-900"
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2 border-b border-stone-100 pb-3.5 dark:border-stone-800">
                      <span className="font-serif text-2xl font-bold text-stone-950 dark:text-white">
                        {group.code}
                      </span>
                      <span
                        className={`text-xs font-medium ${
                          isSelected
                            ? "font-semibold text-rose-600 dark:text-rose-400"
                            : "text-stone-500 dark:text-stone-400"
                        }`}
                      >
                        {isSelected ? "Selected" : group.demandLabel}
                      </span>
                    </div>

                    <p className="mt-4 text-xs text-stone-500 dark:text-stone-400">
                      Can give to
                    </p>
                  </div>

                  <p className="mt-1.5 font-mono text-xs font-semibold text-stone-900 dark:text-stone-100 sm:text-sm">
                    {group.canGiveTo.join(", ")}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Bottom Summary & CTA Row */}
          <div className="mt-6 flex flex-col justify-between gap-4 border-t border-stone-200 pt-5 dark:border-stone-800 sm:flex-row sm:items-center">
            <p className="text-xs leading-relaxed text-stone-600 dark:text-stone-400 sm:text-sm">
              {selectedGroup.summary}
            </p>

            <a
              href={`/Register?bloodGroup=${encodeURIComponent(selectedGroup.code)}`}
              className="inline-flex w-fit shrink-0 items-center justify-center rounded-lg bg-rose-700 px-5 py-2.5 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-rose-800 dark:bg-rose-600 dark:hover:bg-rose-500 sm:text-sm"
            >
              Donate as {selectedGroup.code}
            </a>
          </div>
        </div>
      </div>

      {/* 4-Question Self-Check Modal */}
      {isSelfCheckOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="self-check-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-2xs"
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-stone-200 bg-white p-6 shadow-xl dark:border-stone-800 dark:bg-stone-900">
            <div className="flex items-start justify-between gap-4 border-b border-stone-100 pb-4 dark:border-stone-800">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                  Quick Screening ({answeredCount}/{SELF_CHECK_QUESTIONS.length})
                </p>
                <h3
                  id="self-check-title"
                  className="mt-1 font-serif text-xl font-bold text-stone-950 dark:text-white"
                >
                  4-Question Donor Self-Check
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setIsSelfCheckOpen(false)}
                aria-label="Close self-check modal"
                className="cursor-pointer rounded-lg p-1.5 text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              {SELF_CHECK_QUESTIONS.map((q, idx) => {
                const current = answers[q.id];
                return (
                  <div
                    key={q.id}
                    className="rounded-xl border border-stone-200/80 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-950/60"
                  >
                    <p className="text-xs font-semibold text-stone-900 dark:text-stone-100 sm:text-sm">
                      {idx + 1}. {q.question}
                    </p>
                    <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                      {q.hint}
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleAnswer(q.id, "yes")}
                        className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                          current === "yes"
                            ? "bg-emerald-600 text-white"
                            : "border border-stone-300 bg-white text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        type="button"
                        onClick={() => handleAnswer(q.id, "no")}
                        className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                          current === "no"
                            ? "bg-rose-600 text-white"
                            : "border border-stone-300 bg-white text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
                        }`}
                      >
                        No / Not Sure
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {answeredCount === SELF_CHECK_QUESTIONS.length && (
              <div
                className={`mt-4 rounded-xl border p-4 text-xs leading-relaxed sm:text-sm ${
                  allYes
                    ? "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200"
                    : "border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200"
                }`}
              >
                {allYes
                  ? "Based on these baseline answers, you appear generally eligible to proceed toward donation—final eligibility is always confirmed by on-site screening."
                  : "One or more answers suggest waiting or checking with a medical professional before donating. Final eligibility is determined at the donation center."}
              </div>
            )}

            <div className="mt-5 flex items-center justify-between gap-3 border-t border-stone-100 pt-4 dark:border-stone-800">
              <button
                type="button"
                onClick={resetSelfCheck}
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>

              <button
                type="button"
                onClick={() => setIsSelfCheckOpen(false)}
                className="cursor-pointer rounded-lg bg-stone-900 px-4 py-2 text-xs font-semibold text-white hover:bg-stone-800 dark:bg-white dark:text-stone-950 dark:hover:bg-stone-200"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}