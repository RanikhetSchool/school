"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  FileCheck2,
  Lock,
  Search,
  AlertCircle,
} from "lucide-react";

const SEARCH_OPTIONS = [
  { value: "tc", label: "TC Number", fieldLabel: "TC NUMBER", placeholder: "e.g. TC-2024-001" },
  { value: "name", label: "Student Name", fieldLabel: "STUDENT NAME", placeholder: "e.g. Aarav Sharma" },
  { value: "admission", label: "Admission Number", fieldLabel: "ADMISSION NUMBER", placeholder: "e.g. ADM-2024-105" },
];

const TcVerifyPage = () => {
  const [searchBy, setSearchBy] = useState("tc");
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const activeOption =
    SEARCH_OPTIONS.find((opt) => opt.value === searchBy) || SEARCH_OPTIONS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setSubmitted(true);
  };

  return (
    <main className="bg-white min-h-screen">
      {/* Dark Purple Hero */}
      <section className="bg-[#341E63] pt-16 pb-36 px-5 text-center text-white">
        <div className="max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-[10px] font-bold tracking-widest uppercase text-white/90 mb-5">
            <ShieldCheck className="w-3.5 h-3.5 text-white/80" />
            <span>OFFICIAL VERIFICATION PORTAL</span>
          </span>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Transfer Certificate
            <span className="block text-[#FACC15] mt-1">Verification</span>
          </h1>

          <p className="text-xs sm:text-sm text-white/80 max-w-lg mx-auto mt-4 leading-relaxed">
            Instantly verify the authenticity of Transfer Certificates issued by
            Beershiva Senior Secondary School, Ranikhet.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/10 text-[11px] font-medium text-white/90">
              <ShieldCheck className="w-3.5 h-3.5 text-[#FACC15]" />
              <span>Secure &amp; Authenticated</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/10 text-[11px] font-medium text-white/90">
              <FileCheck2 className="w-3.5 h-3.5 text-[#FACC15]" />
              <span>Officially Issued Records</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/10 text-[11px] font-medium text-white/90">
              <Lock className="w-3.5 h-3.5 text-[#FACC15]" />
              <span>Privacy Protected</span>
            </span>
          </div>
        </div>
      </section>

      {/* Overlapping Certificate Lookup Card */}
      <section className="-mt-24 max-w-xl mx-auto px-5 pb-16">
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-[0_20px_60px_-15px_rgba(43,30,84,0.16)] border border-[#F0ECF8]">
          {/* Card Header */}
          <div className="flex items-center gap-3.5 pb-6 border-b border-[#F2EFF8]">
            <div className="w-11 h-11 rounded-xl bg-[#F4F1FA] flex items-center justify-center shrink-0">
              <Search className="w-5 h-5 text-[#3B236E]" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-[#2B1E54]">
                Certificate Lookup
              </h2>
              <p className="text-xs text-[#6B6580]">
                Search using TC number, name or admission number
              </p>
            </div>
          </div>

          {/* Lookup Form */}
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="search-by"
                className="block text-[10px] font-bold tracking-wider uppercase text-[#6B6580] mb-1.5"
              >
                SEARCH BY
              </label>
              <select
                id="search-by"
                value={searchBy}
                onChange={(e) => {
                  setSearchBy(e.target.value);
                  setSubmitted(false);
                }}
                className="w-full rounded-xl border border-[#E6E1F2] bg-white px-4 py-3 text-sm font-medium text-[#2B1E54] focus:outline-none focus:ring-2 focus:ring-[#3B236E]/20 focus:border-[#3B236E]"
              >
                {SEARCH_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="tc-query"
                className="block text-[10px] font-bold tracking-wider uppercase text-[#6B6580] mb-1.5"
              >
                {activeOption.fieldLabel}
              </label>
              <input
                id="tc-query"
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSubmitted(false);
                }}
                placeholder={activeOption.placeholder}
                className="w-full rounded-xl border border-[#E6E1F2] bg-[#FAF9FC] px-4 py-3 text-sm text-[#2B1E54] placeholder:text-[#9E98B0] focus:outline-none focus:ring-2 focus:ring-[#3B236E]/20 focus:border-[#3B236E]"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#3B236E] hover:bg-[#2B1E54] text-white text-xs sm:text-sm font-bold tracking-wider uppercase py-3.5 rounded-xl shadow-md inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Search className="w-4 h-4" />
              <span>VERIFY CERTIFICATE</span>
            </button>
          </form>

          {submitted && (
            <div className="mt-5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] p-4 flex items-start gap-2.5 text-xs text-[#991B1B]">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#EF4444]" />
              <span>
                No matching record found for <strong>{query}</strong>. Please
                verify the details or contact the school office.
              </span>
            </div>
          )}
        </div>

        {/* Bottom Info Note */}
        <div className="mt-6 bg-[#F4F5F8] rounded-2xl p-4 flex items-start gap-3 text-xs text-[#5A5570] leading-relaxed">
          <ShieldCheck className="w-4 h-4 text-[#6B6580] shrink-0 mt-0.5" />
          <p>
            This verification system is provided by Beershiva Senior Secondary
            School, Ranikhet for official use. For any discrepancies, please
            contact the school office directly.
          </p>
        </div>
      </section>
    </main>
  );
};

export default TcVerifyPage;
