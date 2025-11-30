import Navbar from "../components/nav/Navbar";

export default function MarketingLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1">{children}</main>
    </div>
  );
}
