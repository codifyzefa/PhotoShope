import LayersPanel from "./LayersPanel";
import HistoryPanel from "./HistoryPanel";
import PropertiesPanel from "./PropertiesPanel";
import AdjustmentsPanel from "./AdjustmentsPanel";

export default function RightPanels({ mode }) {
  return (
    <aside className="w-64 border-l border-slate-800 bg-slate-950 flex flex-col text-[11px]">
      <LayersPanel mode={mode} />
      <HistoryPanel />
      <PropertiesPanel />
      <AdjustmentsPanel mode={mode} />
    </aside>
  );
}
