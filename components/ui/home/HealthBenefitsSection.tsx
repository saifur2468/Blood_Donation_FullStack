"use client";

import React, { useState } from "react";
import { ChevronDown, ArrowRight } from "lucide-react";

interface BenefitItem {
  number: string;
  title: string;
  description: string;
  howItWorks: string;
}

const HEALTH_BENEFITS: BenefitItem[] = [
  {
    number: "01",
    title: "Free Health Check-Up",
    description:
      "Get a free mini health check-up, including blood pressure, hemoglobin and other important tests.",
    howItWorks:
      "Before each donation, a healthcare screen checks your pulse, blood pressure, temperature, and hemoglobin level—helping you spot potential wellness changes early.",
  },
  {
    number: "02",
    title: "Improved Heart Health",
    description:
      "Regular donation helps maintain healthy blood circulation and reduces the risk of heart disease.",
    howItWorks:
      "Periodic whole blood donation can help keep blood viscosity balanced and support smoother circulation alongside healthy lifestyle habits.",
  },
  {
    number: "03",
    title: "Better Mental Health",
    description:
      "Helping others gives a sense of purpose, reduces stress and boosts overall happiness.",
    howItWorks:
      "Volunteering to help someone in need fosters a strong sense of community connection and emotional fulfillment after donating.",
  },
  {
    number: "04",
    title: "New Blood Cells",
    description:
      "Your body quickly replaces the donated blood, keeping your blood cells fresh and healthy.",
    howItWorks:
      "Plasma volume is replenished within days, while bone marrow produces fresh red blood cells over the following weeks.",
  },
  {
    number: "05",
    title: "Lower Cancer Risk",
    description:
      "Regular donation may help reduce the risk of certain cancers, like liver and stomach cancer.",
    howItWorks:
      "Maintaining balanced iron levels through periodic donation is associated in observational studies with lower oxidative stress linked to certain malignancies.",
  },
  {
    number: "06",
    title: "Extended Life Span",
    description:
      "Studies show that regular blood donors tend to live longer and healthier lives.",
    howItWorks:
      "Routine health checks, active donor awareness, and voluntary altruism often go hand-in-hand with healthier long-term habits.",
  },
];

export default function HealthBenefitsSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleBenefit = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      aria-labelledby="benefits-heading"
      className="bg-stone-50 py-14 text-stone-900 transition-colors duration-300 dark:bg-black dark:text-stone-100 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <h2
            id="benefits-heading"
            className="font-serif text-3xl font-bold tracking-tight text-red-600 dark:text-white sm:text-4xl"
          >
            Health Benefits of Donating Blood
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
            Blood donation is not just about helping others — it also brings many
            health benefits to you. Here are some key advantages:
          </p>
        </div>

        {/* 3x2 Connected Benefits Grid */}
        <div className="mt-8 grid grid-cols-1 divide-y divide-stone-200 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xs dark:divide-stone-800 dark:border-stone-800 dark:bg-stone-900 md:grid-cols-3 md:divide-x md:divide-y-0">
          {HEALTH_BENEFITS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const isSecondRow = idx >= 3;

            return (
              <div
                key={item.number}
                className={`group relative flex flex-col justify-between p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-rose-50/40 hover:shadow-lg dark:hover:bg-stone-800/70 dark:hover:shadow-black/40 sm:p-7 ${
                  isSecondRow
                    ? "md:border-t md:border-stone-200 dark:md:border-stone-800"
                    : ""
                }`}
              >
                {/* Top subtle accent bar on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-rose-600 via-red-500 to-rose-400 transition-transform duration-300 ease-out group-hover:scale-x-100"
                />

                <div>
                  <span className="inline-block font-mono text-xs font-semibold text-rose-700 transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:text-rose-600 dark:text-rose-400 dark:group-hover:text-rose-300">
                    {item.number}
                  </span>

                  <h3 className="mt-3 font-serif text-xl font-bold text-stone-950 transition-colors duration-300 group-hover:text-rose-700 dark:text-white dark:group-hover:text-rose-300">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-xs leading-relaxed text-stone-600 transition-colors duration-300 group-hover:text-stone-700 dark:text-stone-400 dark:group-hover:text-stone-300 sm:text-sm">
                    {item.description}
                  </p>

                  {isOpen && (
                    <p className="mt-3.5 rounded-xl border border-stone-200/80 bg-stone-50 p-3 text-xs leading-relaxed text-stone-700 dark:border-stone-700/80 dark:bg-stone-950/70 dark:text-stone-300">
                      {item.howItWorks}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => toggleBenefit(idx)}
                  aria-expanded={isOpen}
                  className="mt-5 inline-flex w-fit cursor-pointer items-center gap-1.5 text-xs font-medium text-stone-700 transition-colors duration-200 hover:text-rose-700 dark:text-stone-300 dark:hover:text-rose-400 sm:text-sm"
                >
                  <span>Learn how it works</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Banner */}
        <div className="group/cta mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-stone-200 bg-white px-6 py-5 shadow-2xs transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-rose-200 hover:shadow-md dark:border-stone-800 dark:bg-stone-900 dark:hover:border-stone-700 dark:hover:shadow-black/40 sm:flex-row sm:items-center sm:px-7">
          <div>
            <h3 className="font-serif text-lg font-bold text-stone-950 transition-colors duration-200 group-hover/cta:text-rose-700 dark:text-white dark:group-hover/cta:text-rose-300 sm:text-xl">
              Ready to give the gift of life?
            </h3>
            <p className="mt-1 text-xs text-stone-600 dark:text-stone-400 sm:text-sm">
              Your single donation can save up to three lives.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#eligibility-heading"
              className="inline-flex items-center justify-center rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-xs font-semibold text-stone-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-stone-400 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100 dark:hover:border-stone-600 dark:hover:bg-stone-800 sm:text-sm"
            >
              Check Eligibility
            </a>

            <a
              href="/FindDonor"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-rose-700 px-5 py-2.5 text-xs font-semibold text-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-rose-800 hover:shadow-md dark:bg-rose-600 dark:hover:bg-rose-500 sm:text-sm"
            >
              <span>Find Donor</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}