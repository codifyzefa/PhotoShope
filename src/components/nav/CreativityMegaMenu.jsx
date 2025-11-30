// src/components/navbar/CreativityMegaMenu.jsx
import { Link } from "react-router-dom";

export default function CreativityMegaMenu({ onClose }) {
  return (
    <div className="border-t border-b border-slate-200 bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-8 grid gap-8 md:grid-cols-[2fr_1.1fr]">
        {/* Left: 3 columns like Adobe */}
        <div className="grid gap-8 sm:grid-cols-3 text-xs text-slate-800">
          {/* Shop for */}
          <div className="space-y-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              Shop for
            </h3>
            <ul className="space-y-2">
              <li>
                <button className="text-[13px] font-semibold hover:underline">
                  What is DW Cloud?
                </button>
                <p className="text-[11px] text-slate-500">
                  Creative apps and services for everyone.
                </p>
              </li>
              <li>
                <button className="text-[13px] font-semibold hover:underline">
                  Photographers
                </button>
                <p className="text-[11px] text-slate-500">
                  DW Studio, Lightroom-style tools, and more.
                </p>
              </li>
              <li>
                <button className="text-[13px] font-semibold hover:underline">
                  Individuals
                </button>
                <p className="text-[11px] text-slate-500">
                  20+ creative apps for solo creators.
                </p>
              </li>
              <li>
                <button className="text-[13px] font-semibold hover:underline">
                  Business
                </button>
                <p className="text-[11px] text-slate-500">
                  Solutions for teams and enterprises.
                </p>
              </li>
              <li>
                <button className="text-[13px] font-semibold hover:underline">
                  Students and teachers
                </button>
                <p className="text-[11px] text-slate-500">
                  Save big on DW Cloud plans.
                </p>
              </li>
            </ul>

            <div className="pt-3">
              <Link
                to="/pricing"
                onClick={onClose}
                className="inline-flex items-center justify-center rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-[12px] font-semibold px-4 py-2"
              >
                View plans and pricing
              </Link>
            </div>
          </div>

          {/* Featured products */}
          <div className="space-y-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              Featured products
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  onClick={onClose}
                  className="block text-[13px] font-semibold hover:underline"
                >
                  DW Studio
                </Link>
                <p className="text-[11px] text-slate-500">
                  Image editing and design.
                </p>
              </li>
              <li>
                <button className="text-[13px] font-semibold hover:underline">
                  DW Premiere
                </button>
                <p className="text-[11px] text-slate-500">
                  Video editing and production.
                </p>
              </li>
              <li>
                <button className="text-[13px] font-semibold hover:underline">
                  DW Firefly
                </button>
                <p className="text-[11px] text-slate-500">
                  AI-powered content creation.
                </p>
              </li>
              <li>
                <button className="text-[13px] font-semibold hover:underline">
                  DW Express
                </button>
                <p className="text-[11px] text-slate-500">
                  All-in-one design and quick edits.
                </p>
              </li>
              <li>
                <button className="text-[13px] font-semibold hover:underline">
                  DW Stock
                </button>
                <p className="text-[11px] text-slate-500">
                  High-quality images and assets.
                </p>
              </li>
            </ul>

            <button className="mt-1 text-[12px] font-semibold text-indigo-600 hover:underline">
              View all products
            </button>
          </div>

          {/* Online tools */}
          <div className="space-y-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              Online tools
            </h3>
            <ul className="space-y-2 text-[13px]">
              <li>
                <Link
                  to="/photo-editor"
                  onClick={onClose}
                  className="hover:underline"
                >
                  Remove background
                </Link>
              </li>
              <li>
                <Link
                  to="/photo-editor"
                  onClick={onClose}
                  className="hover:underline"
                >
                  Generate AI images
                </Link>
              </li>
              <li>
                <button className="hover:underline">
                  Generate AI videos
                </button>
              </li>
              <li>
                <button className="hover:underline">Generate AI art</button>
              </li>
              <li>
                <Link
                  to="/photo-editor"
                  onClick={onClose}
                  className="hover:underline"
                >
                  Edit photos with AI
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Right: promo card like screenshot */}
        <div className="flex justify-center md:justify-end">
          <div className="w-full max-w-sm bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
            <div className="h-40 bg-black flex items-center justify-center">
              {/* Replace with your own promo image */}
              <img
                src="/media/promo.webp"
                alt="DW Cloud promo"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-4 space-y-2 text-xs text-slate-800">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                Save 50% on DW Cloud Pro.
              </p>
              <p className="text-sm font-semibold">
                Big savings for individuals, students, and teams.
              </p>
              <p className="text-[11px] text-slate-600">
                Get DW Studio plus 20+ creative apps with DW Cloud Pro. First
                year only. Ends soon.
              </p>
              <button
                onClick={onClose}
                className="text-[12px] font-semibold text-indigo-600 hover:underline"
              >
                Save now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
