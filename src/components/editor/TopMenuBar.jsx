export default function TopMenuBar() {
  return (
    <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-3 py-1 text-[11px]">
      <div className="flex items-center gap-3">
        <span className="font-semibold text-xs">DW Studio</span>
        <button className="hover:text-indigo-300">File</button>
        <button className="hover:text-indigo-300">Edit</button>
        <button className="hover:text-indigo-300">Image</button>
        <button className="hover:text-indigo-300">Layer</button>
        <button className="hover:text-indigo-300">Select</button>
        <button className="hover:text-indigo-300">Filter</button>
        <button className="hover:text-indigo-300">View</button>
        <button className="hover:text-indigo-300">Help</button>
      </div>
      <div className="flex items-center gap-3 text-slate-400">
        <span>Untitled‑1 @ 100%</span>
      </div>
    </div>
  );
}
