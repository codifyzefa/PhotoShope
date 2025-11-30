const demoLayers = [
  { id: "1", name: "Background", visible: true },
  { id: "2", name: "Subject", visible: true }
];

export default function LayersPanel({ mode }) {
  const layers = demoLayers;

  return (
    <div className="border-b border-slate-800">
      <div className="flex items-center justify-between px-2 py-1 bg-slate-900 text-[10px] uppercase tracking-wide text-slate-400">
        <span>Layers</span>
        <div className="flex gap-1">
          <button className="px-1">+</button>
          <button className="px-1">▾</button>
        </div>
      </div>
      <ul className="max-h-32 overflow-auto">
        {layers.map((layer) => (
          <li
            key={layer.id}
            className="flex items-center justify-between px-2 py-1 hover:bg-slate-900"
          >
            <div className="flex items-center gap-2">
              <input type="checkbox" defaultChecked={layer.visible} className="h-3 w-3" />
              <span>{layer.name}</span>
            </div>
          </li>
        ))}
      </ul>
      {mode === "demo" && (
        <p className="px-2 py-1 text-[9px] text-slate-500">Demo: max 3 layers.</p>
      )}
    </div>
  );
}
