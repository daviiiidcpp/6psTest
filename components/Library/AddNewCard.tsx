export default function AddNewCard() {
  return (
    <div className="bg-slate-50 rounded-2xl border-2 border-dashed border-slate-300 overflow-hidden flex flex-col items-center justify-center aspect-[4/5] cursor-pointer hover:border-slate-400 hover:bg-slate-100 transition">
      <div className="w-12 h-12 rounded-full border-2 border-slate-300 flex items-center justify-center">
        <svg
          className="w-6 h-6 text-slate-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 4v16m8-8H4"
          />
        </svg>
      </div>
    </div>
  );
}
