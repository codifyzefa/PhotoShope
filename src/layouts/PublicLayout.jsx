
import { Outlet } from "react-router-dom";
import Navbar from "../components/nav/Navbar";

export default function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1 w-full">
        <Outlet />
      </main>
      <footer className="border-t border-slate-200 text-center text-xs py-4 text-slate-500">
        DW Studio · Photoshop‑style editor for learning
      </footer>
    </div>
  );
}
