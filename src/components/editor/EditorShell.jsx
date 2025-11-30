import TopMenuBar from "./TopMenuBar";
import ToolSidebar from "./ToolSidebar";
import CanvasArea from "./CanvasArea";
import RightPanels from "./RightPanels";

export default function EditorShell({ mode }) {
  return (
    <div className="flex flex-col w-full h-full bg-slate-950 text-slate-50">
      <TopMenuBar />
      <div className="flex flex-1 overflow-hidden">
        <ToolSidebar mode={mode} />
        <CanvasArea />
        <RightPanels mode={mode} />
      </div>
    </div>
  );
}
