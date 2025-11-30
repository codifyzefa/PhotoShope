export default function CanvasArea() {
  return (
    <section className="flex-1 flex flex-col bg-slate-900">
      <div className="h-8 border-b border-slate-800 px-3 flex items-center justify-between text-[11px] text-slate-300">
        <span>Tool options will appear here</span>
        <span>Zoom: 100%</span>
      </div>
      <div className="flex-1 flex items-center justify-center bg-slate-950">
        <div className="border border-slate-700 bg-slate-900/80 h-64 w-96 flex items-center justify-center text-xs text-slate-400">
          Canvas (react‑konva / WebGL later)
        </div>
      </div>
    </section>
  );
}
