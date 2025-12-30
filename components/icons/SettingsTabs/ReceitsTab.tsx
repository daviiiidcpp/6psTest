import React, { useState } from "react";
import { FileText, ChevronDown, ChevronUp } from "lucide-react";

const dummyPayments = [
  {
    id: 1,
    time: "2025-12-01 14:23",
    type: "Članarina",
    znesek: "20,00 €",
    stanje: "Plačano",
    pdf: true,
  },
  {
    id: 2,
    time: "2025-11-01 13:10",
    type: "Donacija",
    znesek: "50,00 €",
    stanje: "Plačano",
    pdf: true,
  },
  {
    id: 3,
    time: "2025-10-01 12:00",
    type: "Članarina",
    znesek: "20,00 €",
    stanje: "Ni plačano",
    pdf: false,
  },
];

export default function ReceitsTab() {
  const [openRowId, setOpenRowId] = useState<number | null>(null);

  return (
    <div className="space-y-10 p-4 sm:p-10">
      <h2 className="text-2xl font-bold mb-8 text-slate-900">Računi</h2>

      <div className="space-y-2 p-6 border border-slate-200 rounded-xl">
        {/* Table Header */}
        <div className="hidden min-[900px]:grid grid-cols-[80px_1fr_1fr_1fr_1fr_80px] px-4 py-2 text-sm font-semibold text-slate-500 items-center border-slate-200">
          <span className="text-center">ID</span>
          <span className="text-center">Čas plačila</span>
          <span className="text-center">Tip</span>
          <span className="text-center">Znesek</span>
          <span className="text-center">Stanje</span>
          <span className="text-center">PDF</span>
        </div>

        {/* Rows */}
        {dummyPayments.map((row, i) => (
          <div
            key={row.id}
            className={`min-[900px]:grid min-[900px]:grid-cols-[80px_1fr_1fr_1fr_1fr_80px] min-[900px]:items-center p-y-6 rounded-lg flex flex-col bg-slate-100 ${
              i !== dummyPayments.length - 1
                ? " min-[900px]:border-slate-100"
                : ""
            }`}
          >
            {/* Mobile layout */}
            {/* Mobile layout */}
            {/* Mobile layout */}
            <div className="min-[900px]:hidden p-2 bg-slate-100 rounded-lg">
              <div
                className="w-full flex items-center justify-between px-2 py-2 cursor-pointer"
                onClick={() =>
                  setOpenRowId(openRowId === row.id ? null : row.id)
                }
              >
                {/* Left side: Chevron + type + time */}
                <div className="flex items-center gap-2">
                  <span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-600 transition-transform duration-300 ${
                        openRowId === row.id ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                  <div className="flex flex-col">
                    <p className="text-black font-semibold">{row.type}</p>
                    <span className="text-xs text-slate-500">{row.time}</span>
                  </div>
                </div>

                {/* Right side: PDF */}
                <div>
                  {row.pdf ? (
                    <button
                      className="p-1 text-blue-600 hover:text-blue-800"
                      title="Prenesi PDF"
                    >
                      <FileText className="w-5 h-5" />
                    </button>
                  ) : (
                    <span className="text-slate-400">—</span>
                  )}
                </div>
              </div>

              {/* Expanded details */}
              {openRowId === row.id && (
                <div className="pt-2 space-y-2 border-t border-slate-200 mt-2 px-2 pb-2">
                  <div className="flex justify-around text-sm">
                    <span className="text-slate-500">ID:</span>
                    <span className="text-black">{row.id}</span>
                  </div>
                  <div className="flex justify-around text-sm">
                    <span className="text-slate-500">Znesek:</span>
                    <span className="text-black">{row.znesek}</span>
                  </div>
                  <div className="flex justify-around text-sm font-semibold">
                    <span className="text-slate-500">Stanje:</span>
                    <span
                      className={
                        row.stanje === "Plačano"
                          ? "text-green-600"
                          : "text-red-600"
                      }
                    >
                      {row.stanje}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Table row layout */}
            <span className="hidden min-[900px]:block text-sm text-black text-center py-5 ml-5">
              {row.id}
            </span>
            <span className="hidden min-[900px]:block text-sm text-black text-center py-5 ml-3">
              {row.time}
            </span>
            <span className="hidden min-[900px]:block text-sm text-black text-center py-5">
              {row.type}
            </span>
            <span className="hidden min-[900px]:block text-sm text-black text-center py-5">
              {row.znesek}
            </span>
            <span
              className={`hidden min-[900px]:block text-sm font-semibold text-center py-5 mr-3 ${
                row.stanje === "Plačano" ? "text-green-600" : "text-red-600"
              }`}
            >
              {row.stanje}
            </span>
            <span className="hidden min-[900px]:flex justify-center py-3 mr-7">
              {row.pdf ? (
                <button
                  className="text-blue-600 hover:text-blue-800"
                  title="Prenesi PDF"
                >
                  <FileText className="w-5 h-5" />
                </button>
              ) : (
                <span className="text-slate-400">—</span>
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
