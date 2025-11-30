export default function AdjustmentsPanel({ mode }) {
  return (
    <div className="flex-1 flex flex-col">
      <div className="px-2 py-1 bg-slate-900 text-[10px] uppercase tracking-wide text-slate-400">
        Adjustments
      </div>
      <div className="px-2 py-2 text-[11px] text-slate-300 space-y-2 overflow-auto">
        <div>
          <p className="text-[10px] text-slate-400 mb-1">Brightness</p>
          <input type="range" min={-100} max={100} defaultValue={0} className="w-full" />
        </div>
        <div>
          <p className="text-[10px] text-slate-400 mb-1">Contrast</p>
          <input type="range" min={-100} max={100} defaultValue={0} className="w-full" />
        </div>
        <div>
          <p className="text-[10px] text-slate-400 mb-1">Hue</p>
          <input type="range" min={-180} max={180} defaultValue={0} className="w-full" />
        </div>
        {mode === "demo" && (
          <p className="text-[9px] text-slate-500 mt-2">
            Demo mode: some filters disabled.
          </p>
        )}
      </div>
    </div>
  );
}
