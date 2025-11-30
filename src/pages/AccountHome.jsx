import { Link } from "react-router-dom";
import useAuthStore from "../store/useAuthStore";

export default function AccountHome() {
  const user = useAuthStore((s) => s.user);

  return (
    <div className="flex-1 flex flex-col max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-xl font-semibold mb-2">
        Welcome back, {user?.name || "Creator"}.
      </h1>
      <p className="text-xs text-slate-400 mb-6">
        Manage your projects and jump into the editor.
      </p>

      <div className="flex gap-4 mb-8">
        <Link
          to="/editor"
          className="px-4 py-2 rounded bg-indigo-500 hover:bg-indigo-400 text-xs font-medium"
        >
          New Project
        </Link>
        <button className="px-4 py-2 rounded border border-slate-700 text-xs text-slate-300">
          Import image
        </button>
      </div>

      <div className="border border-slate-800 rounded-xl p-4 text-xs text-slate-400">
        <p>No projects yet. Cloud save and recent projects will appear here later.</p>
      </div>
    </div>
  );
}
