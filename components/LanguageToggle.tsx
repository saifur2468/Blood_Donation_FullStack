"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

declare global {
  interface Window {
    google: any;
    googleTranslateElementInit: () => void;
  }
}

export default function LanguageToggle() {
  const [lang, setLang] = useState<"en" | "bn">("en");

  useEffect(() => {

    const cookies = document.cookie.split(";");
    const googtrans = cookies.find((c) => c.trim().startsWith("googtrans="));
    if (googtrans && googtrans.includes("/en/bn")) {
      setLang("bn");
    }

  
    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: "en,bn",
          autoDisplay: false,
        },
        "google_translate_element"
      );
    };
  }, []);

  const handleLanguageChange = (selectedLang: "en" | "bn") => {
    if (lang === selectedLang) return;
    setLang(selectedLang);

   
    const cookieValue = selectedLang === "bn" ? "/en/bn" : "/en/en";
    document.cookie = `googtrans=${cookieValue}; path=/;`;
    document.cookie = `googtrans=${cookieValue}; path=/; domain=${window.location.hostname};`;

    const selectField = document.querySelector(
      ".goog-te-combo"
    ) as HTMLSelectElement | null;

    if (selectField) {
      selectField.value = selectedLang;
      selectField.dispatchEvent(new Event("change"));
    } else {
      
      window.location.reload();
    }
  };

  return (
    <>
  
      <div className="relative inline-flex items-center bg-[#161822] border border-[#2e3244] rounded-full p-1 w-[110px] h-[40px] select-none">
    
        <div
          className={`absolute top-1 left-1 w-[50px] h-[30px] bg-[#e52521] rounded-full transition-transform duration-300 ease-in-out ${
            lang === "bn" ? "translate-x-[50px]" : "translate-x-0"
          }`}
        />

     
        <button
          type="button"
          onClick={() => handleLanguageChange("en")}
          className={`relative z-10 flex-1 text-center text-sm font-bold transition-colors duration-300 cursor-pointer ${
            lang === "en" ? "text-white" : "text-[#a0a5b5] hover:text-gray-200"
          }`}
        >
          EN
        </button>

  
        <button
          type="button"
          onClick={() => handleLanguageChange("bn")}
          className={`relative z-10 flex-1 text-center text-sm font-bold transition-colors duration-300 cursor-pointer ${
            lang === "bn" ? "text-white" : "text-[#a0a5b5] hover:text-gray-200"
          }`}
        >
          বাং
        </button>
      </div>

    
      <div id="google_translate_element" className="hidden" />

  
      <Script
        src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
        strategy="afterInteractive"
      />
    </>
  );
}