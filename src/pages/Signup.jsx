import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import useAuthStore from "../store/useAuthStore";

export default function Signup() {
const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [loading, setLoading] = useState(false);
const login = useAuthStore((s) => s.login);
const navigate = useNavigate();

const handleSubmit = (e) => {
e.preventDefault();
setLoading(true);
setTimeout(() => {
  login({ id: "new-user", email, name });
  navigate("/app", { replace: true });
}, 600);
};

return (
<div className="flex justify-center items-center py-16 px-4">
<form onSubmit={handleSubmit} className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4" >
<h2 className="text-lg font-semibold">Create your DW Studio account</h2>
    <div className="space-y-1 text-xs">
      <label className="block text-slate-300">Name</label>
      <input
        type="text"
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full rounded border border-slate-700 bg-slate-950 px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
      />
    </div>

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
      {loading ? "Creating account..." : "Sign up"}
    </button>

    <p className="text-[11px] text-slate-400 text-center">
      Already have an account?{" "}
      <Link to="/login" className="text-indigo-300 hover:underline">
        Login
      </Link>
    </p>
  </form>
</div>
);
}