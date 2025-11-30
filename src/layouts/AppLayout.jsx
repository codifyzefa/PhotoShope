
import { Outlet } from "react-router-dom";
import Navbar from "../components/nav/Navbar";

export default function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-50">
      <Navbar />
      <main className="flex-1 w-full overflow-hidden">
        <Outlet />
      </main>
    </div>
  );
}
