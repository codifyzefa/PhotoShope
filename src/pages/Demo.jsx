import EditorShell from "../components/editor/EditorShell";
import { useState } from "react";
import VideoEditor from "./PhotoEditor";

export default function Demo() {
  const [activeEditor, setActiveEditor] = useState("image");

  return (
    <div className="h-[calc(100vh-64px-40px)] flex flex-col">
      <div className="border-b border-slate-800 px-4 py-2 text-xs text-slate-300 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <span>DW Studio Demo – limited tools and 3 layers.</span>
          <div className="flex gap-2">
            <button
              onClick={() => setActiveEditor("image")}
              className={`px-3 py-1 rounded text-xs ${
                activeEditor === "image"
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              Image Editor
            </button>
            <button
              onClick={() => setActiveEditor("video")}
              className={`px-3 py-1 rounded text-xs ${
                activeEditor === "video"
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              Video Editor
            </button>
          </div>
        </div>
        <span>
          Save disabled ·{" "}
          <span className="text-indigo-300">Sign up to unlock full editor.</span>
        </span>
      </div>
      {activeEditor === "image" && <EditorShell mode="demo" />}
      {activeEditor === "video" && <VideoEditor />}
    </div>
  );
}