import { useState } from "react";

export default function Pricing() {
  const [billing, setBilling] = useState("monthly"); // 'monthly' | 'yearly'

  const getPrice = (monthly, yearly) =>
    billing === "monthly" ? monthly : yearly;

  return (
    <div className="bg-white text-slate-900">
      {/* Hero / intro */}
      <section className="w-full bg-white pt-10 pb-12">
        <div className="max-w-6xl mx-auto px-4 md:px-0 flex flex-col md:flex-row gap-10 items-center">
          {/* Left text */}
          <div className="flex-1 space-y-4 max-w-xl">
            <div className="flex items-center gap-2 text-sm">
              <div className="h-10 w-10 rounded bg-indigo-600 flex items-center justify-center text-xs font-bold text-white">
                DW
              </div>
              <span className="font-bold text-lg">DW Studio</span>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold leading-tight">
              Membership plans for every stack.
            </h1>

            <p className="text-m text-slate-700 font-medium">
              Start with a simple DW Studio editor for your browser, or upgrade
              to full backend, storage, and AI-powered workflows when you&apos;re
              ready. Perfect for students, teams, and small businesses.
            </p>

            <div className="flex flex-wrap gap-3 text-xs text-slate-600">
              <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200">
                Semester projects
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200">
                Production apps
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200">
                Creative teams
              </span>
            </div>
          </div>

          {/* Right billing toggle */}
          <div className="flex-1 max-w-md w-full">
            <div className="relative rounded-2xl overflow-hidden bg-slate-900 text-white p-6 shadow-lg">
              <div className="absolute inset-0 opacity-25 bg-gradient-to-tr from-[#0f5cff] via-[#1e9bff] to-[#ffa4eb]" />
              <div className="relative space-y-4">
                <p className="text-xs font-semibold uppercase tracking-wide">
                  Billing
                </p>
                <div className="inline-flex rounded-full bg-black/40 border border-white/10 p-1 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setBilling("monthly")}
                    className={`px-4 py-1.5 rounded-full transition ${
                      billing === "monthly"
                        ? "bg-white text-slate-900"
                        : "text-slate-100"
                    }`}
                  >
                    Monthly
                  </button>
                  <button
                    type="button"
                    onClick={() => setBilling("yearly")}
                    className={`px-4 py-1.5 rounded-full transition flex items-center gap-1 ${
                      billing === "yearly"
                        ? "bg-white text-slate-900"
                        : "text-slate-100"
                    }`}
                  >
                    Yearly
                    <span className="hidden sm:inline-block text-[10px] font-normal rounded-full bg-emerald-400 text-black px-2 py-0.5">
                      Save 20%
                    </span>
                  </button>
                </div>

                <p className="text-[11px] text-slate-200">
                  Switch billing anytime. Annual plans apply a discount
                  automatically and are great for{" "}
                  <span className="font-semibold">semester-long</span> and{" "}
                  <span className="font-semibold">year-long</span> projects.
                </p>

                <ul className="space-y-1 text-[11px] text-slate-100">
                  <li>• No hidden fees or surprise add-ons.</li>
                  <li>• Upgrade or downgrade plans as your stack grows.</li>
                  <li>• Educational pricing available for students & teachers.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main pricing cards section */}
      <section className="relative bg-slate-100 pt-10 pb-20">
        {/* Blue gradient, similar to landing membership section */}
        <div className="w-full pointer-events-none absolute inset-x-0 bottom-0 h-[420px] bg-gradient-to-b from-transparent via-[#1e9bff]/40 to-[#0e4ee0]" />

        <div className="relative max-w-6xl mx-auto px-4 md:px-0">
          <div className="text-center mb-10 space-y-2">
            <h2 className="text-2xl font-semibold">Membership plans.</h2>
            <h1 className="text-4xl font-bold">Choose your DW Studio setup.</h1>
            <p className="text-sm text-slate-700 max-w-2xl mx-auto">
              Start with DW Studio for the browser, or unlock advanced features
              like backend, cloud storage, and AI-powered workflows with DW
              Studio Pro and Teams.
            </p>
          </div>

          {/* Cards grid */}
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Starter / Student */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded bg-blue-600 flex items-center justify-center text-xs font-bold text-white">
                  DW
                </div>
                <div>
                  <p className="text-sm font-bold">DW Studio Starter</p>
                  <p className="text-xs text-slate-500">Students & hobbyists</p>
                </div>
              </div>

              <div>
                <p className="text-3xl font-bold">
                  {billing === "monthly" ? "$12" : "$9"}
                  <span className="text-sm font-normal text-slate-500">
                    /mo
                  </span>
                </p>
                <p className="text-xs text-slate-500">
                  {billing === "monthly"
                    ? "Billed monthly."
                    : "Billed annually, approx. $108/yr."}
                </p>
              </div>

              <p className="text-sm text-slate-700">
                Core Photoshop-style editor in your browser — ideal for class
                projects, portfolios, and small personal experiments.
              </p>

              <div className="flex gap-3 mt-1">
                <button className="px-4 py-1.5 rounded-full bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-500">
                  Start free trial
                </button>
                <button className="px-4 py-1.5 rounded-full border border-slate-900 text-xs font-bold">
                  Buy Starter
                </button>
              </div>

              <ul className="text-xs text-slate-700 space-y-1 mt-2">
                <li>✔ Browser-based DW Studio editor.</li>
                <li>✔ Layers, masks, and adjustment tools.</li>
                <li>✔ Import/export PNG, JPG, and PSD-style files.</li>
                <li>✔ Up to 3 active projects.</li>
                <li>✔ Email support during business hours.</li>
              </ul>
            </div>

            {/* Pro – Highlighted */}
            <div className="bg-white rounded-2xl border-2 border-yellow-400 shadow-md p-6 flex flex-col gap-4 relative">
              <span className="absolute -top-3 right-5 text-[10px] bg-yellow-300 px-3 py-0.5 rounded-full font-semibold">
                Most popular
              </span>
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded bg-blue-600 flex items-center justify-center text-xs font-bold text-white">
                  DW
                </div>
                <div>
                  <p className="text-sm font-bold">DW Studio Pro</p>
                  <p className="text-xs text-slate-500">
                    Editor + backend + cloud storage
                  </p>
                </div>
              </div>

              <div>
                <p className="text-3xl font-bold">
                  {getPrice("$30.5", "$24.5")}
                  <span className="text-sm font-normal text-slate-500">
                    /mo
                  </span>
                </p>
                <p className="text-xs text-slate-500">
                  {billing === "monthly"
                    ? "Great for serious student teams and solo creators."
                    : "Yearly discount applied automatically."}
                </p>
              </div>

              <p className="text-sm text-slate-700">
                Full DW Studio experience with backend hooks, storage, and
                deployment-ready patterns. Perfect for portfolio-ready apps.
              </p>

              <div className="flex gap-3 mt-1">
                <button className="px-4 py-1.5 rounded-full bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-500">
                  Start Pro trial
                </button>
                <button className="px-4 py-1.5 rounded-full border border-slate-900 text-xs font-bold">
                  Save with Pro
                </button>
              </div>

              <ul className="text-xs text-slate-700 space-y-1 mt-2">
                <li>✔ Everything in DW Studio Starter.</li>
                <li>✔ Backend templates (Node/Express ready).</li>
                <li>✔ Built-in auth, roles, and admin dashboards.</li>
                <li>✔ Cloud project storage and GPU queues.</li>
                <li>✔ Priority support and feature previews.</li>
              </ul>
            </div>

            {/* Teams / Business */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded bg-blue-600 flex items-center justify-center text-xs font-bold text-white">
                  DW
                </div>
                <div>
                  <p className="text-sm font-bold">DW Studio Teams</p>
                  <p className="text-xs text-slate-500">
                    For studios, clubs & small business
                  </p>
                </div>
              </div>

              <div>
                <p className="text-3xl font-bold">
                  {getPrice("$68", "$54")}
                  <span className="text-sm font-normal text-slate-500">
                    /mo
                  </span>
                </p>
                <p className="text-xs text-slate-500">
                  {billing === "monthly"
                    ? "Includes up to 5 seats, billed monthly."
                    : "Yearly pricing for teams, approx. $648/yr."}
                </p>
              </div>

              <p className="text-sm text-slate-700">
                Designed for teams collaborating on shared projects — from small
                design studios to university clubs and internal tools.
              </p>

              <div className="flex gap-3 mt-1">
                <button className="px-4 py-1.5 rounded-full bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-500">
                  Talk to sales
                </button>
                <button className="px-4 py-1.5 rounded-full border border-slate-900 text-xs font-bold">
                  Start team trial
                </button>
              </div>

              <ul className="text-xs text-slate-700 space-y-1 mt-2">
                <li>✔ Everything in DW Studio Pro.</li>
                <li>✔ Up to 5 creator seats included.</li>
                <li>✔ Team workspaces and shared libraries.</li>
                <li>✔ Role-based access control.</li>
                <li>✔ Priority support & onboarding calls.</li>
              </ul>
            </div>
          </div>

          {/* Quick banner under cards */}
          <div className="w-full pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-3 bg-slate-900 text-white rounded-2xl px-5 py-4 shadow-md">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded bg-blue-600 flex items-center justify-center text-xs font-bold">
                  DW
                </div>
                <div className="text-xs">
                  <p className="font-semibold">Educational & nonprofit pricing</p>
                  <p className="text-slate-300">
                    Discounts available for students, teachers, and nonprofits.
                    Contact us for details.
                  </p>
                </div>
              </div>
              <button className="px-5 py-2 rounded-full bg-white text-slate-900 text-xs font-semibold">
                Contact sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4 md:px-0">
          <div className="flex items-center justify-between gap-3 mb-6">
            <div>
              <h2 className="text-2xl font-semibold">
                Compare DW Studio plans.
              </h2>
              <p className="text-sm text-slate-600">
                See how features stack up across Starter, Pro, and Teams.
              </p>
            </div>
            <button className="hidden md:inline-flex px-4 py-2 rounded-full border border-slate-300 text-xs font-semibold">
              Download comparison as PDF
            </button>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-2xl bg-slate-50">
            <table className="min-w-full text-xs text-slate-800">
              <thead>
                <tr className="bg-slate-100 text-[11px] uppercase tracking-wide">
                  <th className="text-left px-4 py-3 font-semibold">Features</th>
                  <th className="px-4 py-3 font-semibold text-center">
                    Starter
                  </th>
                  <th className="px-4 py-3 font-semibold text-center">Pro</th>
                  <th className="px-4 py-3 font-semibold text-center">
                    Teams
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    label: "DW Studio browser editor",
                    starter: "✔",
                    pro: "✔",
                    teams: "✔",
                  },
                  {
                    label: "Advanced layers, masks, and filters",
                    starter: "✔",
                    pro: "✔",
                    teams: "✔",
                  },
                  {
                    label: "Backend templates (Node/Express)",
                    starter: "—",
                    pro: "✔",
                    teams: "✔",
                  },
                  {
                    label: "Cloud project storage",
                    starter: "—",
                    pro: "✔",
                    teams: "✔",
                  },
                  {
                    label: "GPU-powered filters / queues",
                    starter: "—",
                    pro: "✔",
                    teams: "✔",
                  },
                  {
                    label: "Team workspaces & shared assets",
                    starter: "—",
                    pro: "—",
                    teams: "✔",
                  },
                  {
                    label: "Seats included",
                    starter: "1",
                    pro: "1",
                    teams: "Up to 5",
                  },
                  {
                    label: "Priority support",
                    starter: "—",
                    pro: "✔",
                    teams: "✔",
                  },
                ].map((row, idx) => (
                  <tr
                    key={row.label}
                    className={idx % 2 === 0 ? "bg-white" : "bg-slate-50"}
                  >
                    <td className="px-4 py-3 text-left">{row.label}</td>
                    <td className="px-4 py-3 text-center">{row.starter}</td>
                    <td className="px-4 py-3 text-center">{row.pro}</td>
                    <td className="px-4 py-3 text-center">{row.teams}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-[11px] text-slate-500 mt-3">
            Feature availability and limits may vary based on your final stack
            and deployment. Customize this table to match your actual backend
            and infrastructure.
          </p>
        </div>
      </section>

      {/* Which plan is right for me? */}
      <section className="bg-slate-100 py-16">
        <div className="max-w-6xl mx-auto px-4 md:px-0 grid gap-10 md:grid-cols-3">
          <div className="md:col-span-1 space-y-2">
            <h2 className="text-2xl font-semibold">
              Which DW Studio plan should I choose?
            </h2>
            <p className="text-sm text-slate-600">
              Use these quick guidelines to pick a plan based on your current
              project and future plans.
            </p>
          </div>
          <div className="md:col-span-2 grid gap-5 md:grid-cols-3 text-xs">
            <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2">
              <p className="text-[11px] font-semibold uppercase text-slate-500 tracking-wide">
                Just getting started
              </p>
              <h3 className="text-sm font-semibold">Choose Starter</h3>
              <p className="text-slate-600">
                You&apos;re learning design, building a portfolio, or doing a
                class project with a front-end focus.
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2">
              <p className="text-[11px] font-semibold uppercase text-slate-500 tracking-wide">
                Building real apps
              </p>
              <h3 className="text-sm font-semibold">Choose Pro</h3>
              <p className="text-slate-600">
                You want editor + backend + storage and plan to deploy a real
                app for users or a capstone project.
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2">
              <p className="text-[11px] font-semibold uppercase text-slate-500 tracking-wide">
                Collaborating in teams
              </p>
              <h3 className="text-sm font-semibold">Choose Teams</h3>
              <p className="text-slate-600">
                You&apos;re a club, studio, or class with multiple creators who
                need shared workspaces and roles.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ section (same style as landing) */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-semibold text-center mb-8">
          Pricing & plans FAQs.
        </h2>
        <div className="divide-y divide-slate-200 border border-double border-x-0 border-slate-200">
          {[
            "Can I switch between plans later?",
            "Is there a free version of DW Studio?",
            "Do you offer discounts for students and teachers?",
            "Can I cancel my plan anytime?",
            "What happens if my team outgrows the included seats?",
            "Do you support custom enterprise or campus agreements?",
          ].map((q, idx) => (
            <details key={idx} className="group">
              <summary className="flex items-center justify-between px-4 py-3 text-sm cursor-pointer">
                <span>{q}</span>
                <span className="text-xl leading-none group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <div className="px-4 pb-3 text-xs text-slate-600">
                Placeholder answer text. Add real policy details, cancellation
                rules, and links to your documentation once your pricing and
                backend are finalized.
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* Final CTA (matches style of landing and contact) */}
      <section className="bg-slate-900 text-white py-16">
        <div className="w-full mx-auto px-4 max-w-4xl text-center space-y-4">
          <div className="h-8 w-8 rounded bg-blue-600 mx-auto flex items-center justify-center text-xs font-bold">
            DW
          </div>
          <h2 className="text-2xl font-semibold">
            Ready to pick a DW Studio plan?
          </h2>
          <p className="text-sm text-slate-300 max-w-2xl mx-auto">
            Start with the plan that matches your current project. You can
            upgrade to Pro or Teams as your stack, user base, and ambitions
            grow.
          </p>
          <div className="flex justify-center gap-4 mt-4">
            <button className="px-5 py-2 rounded-full bg-white text-slate-900 text-sm font-medium">
              Start free trial
            </button>
            <button className="px-5 py-2 rounded-full bg-indigo-600 text-sm font-medium">
              Talk to sales
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
