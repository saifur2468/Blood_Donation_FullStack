import React from "react";
import {
  FaHeartbeat,
  FaSearchLocation,
  FaShieldAlt,
  FaMobileAlt,
  FaBell,
  FaUsers,
} from "react-icons/fa";

const features = [
  {
    icon: <FaHeartbeat />,
    title: "Instant Emergency Support",
    subtitle: "Rapid Blood Requests",
    description:
      "Connect with available donors instantly during critical medical emergencies without unnecessary delays.",
  },
  {
    icon: <FaSearchLocation />,
    title: "Nearby Donor Finder",
    subtitle: "Location-Based Matching",
    description:
      "Easily locate verified blood donors right in your local area or specific hospital zone with smart filters.",
  },
  {
    icon: <FaShieldAlt />,
    title: "100% Verified Profiles",
    subtitle: "Safe & Trustworthy",
    description:
      "All registered blood donors and medical requests are thoroughly vetted to ensure complete security and authenticity.",
  },
  {
    icon: <FaMobileAlt />,
    title: "Mobile Friendly UI",
    subtitle: "Accessible Anywhere",
    description:
      "A clean, modern, and responsive interface designed to work seamlessly on smartphones, tablets, and desktops.",
  },
  {
    icon: <FaBell />,
    title: "Real-time Notifications",
    subtitle: "Stay Updated",
    description:
      "Get instant alerts and updates when a donor accepts your emergency request or when help is on the way.",
  },
  {
    icon: <FaUsers />,
    title: "Community Driven",
    subtitle: "Strong Volunteer Network",
    description:
      "Join a growing community of generous lifesavers, volunteers, and organizations dedicated to helping others.",
  },
];

export default function WhyChooseBloodLink() {
  return (
    <section className="bg-stone-50 px-4 py-14 text-stone-900 transition-colors duration-300 dark:bg-black dark:text-stone-100 md:px-8">
      <div className="mx-auto mb-10 max-w-6xl text-center">
        <h2 className="mb-2.5 text-2xl font-bold tracking-tight text-red-600 dark:text-white sm:text-3xl md:text-4xl">
          Why Choose LifeDrop?
        </h2>
        <p className="mx-auto max-w-xl text-xs leading-relaxed text-stone-600 dark:text-stone-400 sm:text-sm">
          Everything you need to bridge the gap between blood donors and
          patients in times of urgent need.
        </p>
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {features.map((item, index) => (
          <div
            key={index}
            className="group flex flex-col items-center rounded-2xl border border-stone-200 bg-white p-6 text-center shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-stone-800 dark:bg-stone-900 dark:hover:border-stone-700 dark:hover:shadow-red-950/20"
          >
            {/* Icon Circle */}
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-xl text-red-600 transition-all duration-300 group-hover:scale-110 group-hover:bg-red-600 group-hover:text-white dark:bg-red-950/50 dark:text-red-400 dark:group-hover:bg-red-600 dark:group-hover:text-white">
              {item.icon}
            </div>

            {/* Text Content */}
            <h3 className="mb-1 text-base font-bold text-stone-900 dark:text-white sm:text-lg">
              {item.title}
            </h3>
            <h4 className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-red-600 dark:text-red-400">
              {item.subtitle}
            </h4>
            <p className="text-xs leading-relaxed text-stone-600 dark:text-stone-400 sm:text-[13px]">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}