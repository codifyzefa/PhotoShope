import { FormEvent, useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import useAuthStore from "../store/useAuthStore";

export default function Login() {
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [loading, setLoading] = useState(false);
const login = useAuthStore((s) => s.login);
const navigate = useNavigate();
const location = useLocation();
const from = location.state?.from?.pathname || "/app";

const handleSubmit = (e) => {
e.preventDefault();
setLoading(true);

setTimeout(() => {
  login({ id: "demo-user", email, name: "Demo User" });
  navigate(from, { replace: true });
}, 600);
};

return (
<div className="flex justify-center items-center py-16 px-4">
<form onSubmit={handleSubmit} className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4" >
<h2 className="text-lg font-semibold">Login to DW Studio</h2>
<p className="text-xs text-slate-400">
This is a frontend‑only login. Backend authentication will be added later.
</p>
    <div className="space-y-1 text-xs">
      <label className="block text-slate-300">Email</label>
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full rounded border border-slate-700 bg-slate-950 px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
      />
    </div>

    <div className="space-y-1 text-xs">
      <label className="block text-slate-300">Password</label>
      <input
        type="password"
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full rounded border border-slate-700 bg-slate-950 px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
      />
    </div>

    <button
      type="submit"
      disabled={loading}
      className="w-full mt-2 px-3 py-2 rounded bg-indigo-500 hover:bg-indigo-400 disabled:opacity-60 text-xs font-medium"
    >
      {loading ? "Logging in..." : "Login"}
    </button>

    <p className="text-[11px] text-slate-400 text-center">
      No account?{" "}
      <Link to="/signup" className="text-indigo-300 hover:underline">
        Sign up
      </Link>
    </p>
  </form>
</div>
);
}