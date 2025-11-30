import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import useAuthStore from "../../store/useAuthStore";
import CreativityMegaMenu from "./CreativityMegaMenu";

const baseTopLinkClass =
  "h-full flex items-center px-2 text-[13px] whitespace-nowrap hover:text-slate-900";

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const [isCreativityOpen, setIsCreativityOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white text-slate-900 border-b border-slate-200">
      {/* Wrap top row + dropdown so mouseleave can close menu */}
      <div
        className="relative"
        onMouseLeave={() => setIsCreativityOpen(false)}
      >
        {/* Top row */}
        <div className="flex items-stretch justify-between max-w-full mx-4 my-3">
          {/* Left block */}
          <div className="flex items-stretch whitespace-nowrap">
            {/* Logo */}
            <div className="flex items-center border-r border-slate-200 bg-slate-50">
              <div className="flex items-center gap-2 px-3">
                <div className="h-10 w-10 rounded bg-blue-600 flex items-center justify-center text-xs font-bold text-white">
                  DW
                </div>
              </div>
            </div>

            {/* “Creativity & Design” tab (opens on hover, no route change) */}
            <div className="hidden md:flex items-center border-r border-slate-200 bg-slate-50">
              <button
                type="button"
                onMouseEnter={() => setIsCreativityOpen(true)}
                className="flex items-center gap-1 px-4 text-[13px] hover:text-slate-900 whitespace-nowrap"
              >
                <span>Creativity &amp; Design</span>
                <span className="text-xs">
                  {isCreativityOpen ? "▴" : "▾"}
                </span>
              </button>
            </div>

            {/* Product tabs */}
            <nav className="flex items-stretch gap-3">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `${baseTopLinkClass} ${
                    isActive
                      ? "border-b-2 border-slate-900"
                      : "border-b-2 border-transparent"
                  }`
                }
              >
                DW Studio-style
              </NavLink>

              <NavLink
                to="/features"
                className={({ isActive }) =>
                  `${baseTopLinkClass} ${
                    isActive
                      ? "border-b-2 border-slate-900"
                      : "border-b-2 border-transparent"
                  }`
                }
              >
                Features
              </NavLink>

              <NavLink
                to="/mobile"
                className={({ isActive }) =>
                  `${baseTopLinkClass} ${
                    isActive
                      ? "border-b-2 border-slate-900"
                      : "border-b-2 border-transparent"
                  }`
                }
              >
                Mobile
              </NavLink>

              <NavLink
                to="/plans"
                className={({ isActive }) =>
                  `${baseTopLinkClass} ${
                    isActive
                      ? "border-b-2 border-slate-900"
                      : "border-b-2 border-transparent"
                  }`
                }
              >
                Compare Plans
              </NavLink>

              <NavLink
                to="/free-trial"
                className={({ isActive }) =>
                  `${baseTopLinkClass} ${
                    isActive
                      ? "border-b-2 border-slate-900"
                      : "border-b-2 border-transparent"
                  }`
                }
              >
                Free Trial Details
              </NavLink>

              <NavLink
                to="/photo-editor"
                className={({ isActive }) =>
                  `${baseTopLinkClass} ${
                    isActive
                      ? "border-b-2 border-slate-900"
                      : "border-b-2 border-transparent"
                  }`
                }
              >
                Demo
              </NavLink>

              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `${baseTopLinkClass} ${
                    isActive
                      ? "border-b-2 border-slate-900"
                      : "border-b-2 border-transparent"
                  }`
                }
              >
                Contact
              </NavLink>

              <NavLink
                to="/pricing"
                className={({ isActive }) =>
                  `${baseTopLinkClass} ${
                    isActive
                      ? "border-b-2 border-slate-900"
                      : "border-b-2 border-transparent"
                  }`
                }
              >
                Pricing
              </NavLink>
            </nav>
          </div>

          {/* Right side buttons */}
          <div className="h-full flex items-center gap-3 py-2">
            <Link
              to="/editor"
              className="hidden sm:inline-flex items-center justify-center whitespace-nowrap rounded-full border border-slate-400 px-4 py-1.5 text-[13px] hover:bg-slate-50"
            >
              Go to DW Studio
            </Link>

            <button className="hidden sm:inline-flex items-center justify-center h-8 w-8 rounded-full border border-slate-500 hover:bg-slate-50 text-lg">
              ⋮
            </button>

            {user ? (
              <>
                <Link
                  to="/app"
                  className="hidden sm:inline-flex items-center justify-center whitespace-nowrap rounded-full border border-slate-300 px-4 py-1.5 text-[13px] hover:bg-slate-50"
                >
                  Account
                </Link>
                <button
                  onClick={logout}
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-slate-900 text-white px-4 py-1.5 text-[13px] font-medium"
                >
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="hidden sm:inline-flex items-center justify-center whitespace-nowrap rounded-full border border-slate-400 px-4 py-1.5 text-[13px] hover:bg-slate-50"
                >
                  Sign in
                </Link>
                <Link
                  to="/signup"
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-1.5 text-[13px] font-medium"
                >
                  Start free
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Mega dropdown – open only while hovered */}
        {isCreativityOpen && (
          <div
            onMouseEnter={() => setIsCreativityOpen(true)}
            className="animate-fadeIn"
          >
            <CreativityMegaMenu />
          </div>
        )}
      </div>

      {/* Breadcrumb row */}
      <div className="border-t border-slate-200 text-xs text-slate-500">
        <div className="max-w-6xl mx-auto py-2 flex gap-3">
          <span className="hover:underline cursor-pointer">Home</span>
          <span>/</span>
          <span className="hover:underline cursor-pointer">DW Studio</span>
          <span>/</span>
          <span className="text-slate-700">Photoshop-style editor</span>
        </div>
      </div>
    </header>
  );
}
