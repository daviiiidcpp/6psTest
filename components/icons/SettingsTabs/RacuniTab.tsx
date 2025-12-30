import React from "react";
import { FileText } from "lucide-react";

const dummyPayments = [
  { id: 1, time: "2025-12-01 14:23", type: "Članarina", znesek: "20,00 €", stanje: "Plačano", pdf: true },
  { id: 2, time: "2025-11-01 13:10", type: "Donacija", znesek: "50,00 €", stanje: "Plačano", pdf: true },
  { id: 3, time: "2025-10-01 12:00", type: "Članarina", znesek: "20,00 €", stanje: "Ni plačano", pdf: false },
];

export default function RacuniTab() {
  return (
    <div className="space-y-10 p-4 sm:p-10">
      <h2 className="text-2xl font-bold mb-8 text-slate-900">Računi</h2>
      <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-100">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600">ID</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600">Čas plačila</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600">Tip</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600">Znesek</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600">Stanje</th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-slate-600">PDF</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-100">
            {dummyPayments.map((row) => (
              <tr key={row.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 text-sm text-slate-900">{row.id}</td>
                <td className="px-4 py-3 text-sm text-slate-700 whitespace-nowrap">{row.time}</td>
                <td className="px-4 py-3 text-sm text-slate-700">{row.type}</td>
                <td className="px-4 py-3 text-sm text-slate-700">{row.znesek}</td>
                <td className="px-4 py-3 text-sm font-semibold {row.stanje === 'Plačano' ? 'text-green-600' : 'text-red-600'}">
                  {row.stanje}
                </td>
                <td className="px-4 py-3 text-center">
                  {row.pdf ? (
                    <button className="text-blue-600 hover:text-blue-800" title="Prenesi PDF">
                      <FileText className="w-5 h-5 inline" />
                    </button>
                  ) : (
                    <span className="text-slate-400">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}