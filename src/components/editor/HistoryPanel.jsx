export default function HistoryPanel() {
  const items = ["Open", "Add Layer", "Brush stroke"];

  return (
    <div className="border-b border-slate-800">
      <div className="px-2 py-1 bg-slate-900 text-[10px] uppercase tracking-wide text-slate-400">
        History
      </div>
      <ul className="max-h-24 overflow-auto">
        {items.map((item, idx) => (
          <li key={idx} className="px-2 py-1 hover:bg-slate-900 text-[11px]">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
