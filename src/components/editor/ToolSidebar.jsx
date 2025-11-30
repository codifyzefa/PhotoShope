const tools = [
  { id: "move", label: "V" },
  { id: "marquee", label: "M" },
  { id: "brush", label: "B" },
  { id: "eraser", label: "E" },
  { id: "fill", label: "G" },
  { id: "lasso", label: "L" },
  { id: "crop", label: "C" },
  { id: "text", label: "T" },
  { id: "shape", label: "U" },
  { id: "eyedropper", label: "I" }
];

export default function ToolSidebar({ mode }) {
  return (
    <aside className="w-14 border-r border-slate-800 bg-slate-950 flex flex-col items-center py-3 gap-2">
      {tools.map((tool) => (
        <button
          key={tool.id}
          className="h-9 w-9 rounded-md bg-slate-900 hover:bg-slate-800 flex items-center justify-center text-[11px]"
        >
          {tool.label}
        </button>
      ))}
      {mode === "demo" && (
        <div className="mt-3 text-[9px] text-slate-500 text-center px-1">
          Demo: some tools limited
        </div>
      )}
    </aside>
  );
}
