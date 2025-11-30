export default function PropertiesPanel() {
  return (
    <div className="border-b border-slate-800">
      <div className="px-2 py-1 bg-slate-900 text-[10px] uppercase tracking-wide text-slate-400">
        Properties
      </div>
      <div className="px-2 py-2 text-[11px] text-slate-300 space-y-2">
        <div>
          <p className="text-[10px] text-slate-400 mb-1">Layer opacity</p>
          <input type="range" min={0} max={100} defaultValue={100} className="w-full" />
        </div>
        <div>
          <p className="text-[10px] text-slate-400 mb-1">Blend mode</p>
          <select className="w-full bg-slate-900 border border-slate-700 rounded px-1 py-1 text-[11px]">
            <option>Normal</option>
            <option>Multiply</option>
            <option>Screen</option>
            <option>Overlay</option>
            <option>Darken</option>
            <option>Lighten</option>
          </select>
        </div>
      </div>
    </div>
  );
}
