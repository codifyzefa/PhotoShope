import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const trialCards = [
  {
    title: "Tutorials, fonts, and more",
    description:
      "Get tutorials to help you get started, premium fonts, and other learning resources.",
    icon: "🎓",
  },
  {
    title: "Tools for teamwork",
    description:
      "Share projects, gather feedback, and keep everything synced across devices.",
    icon: "🤝",
  },
  {
    title: "Creative community",
    description:
      "Explore work from other creators, get inspired, and join creative challenges.",
    icon: "🌎",
  },
];

// media items for the “What can you do…” grid
const mediaItems = [
  {
    title: "New partner AI models in Generative Fill.",
    text: "Short description of this workflow in DW Studio Short description of this workflow in DW Studio.",
    image: "/media/features1.webp",
  },
  {
    title: "Make imperfections vanish.",
    text: "Short description of this workflow in DW Studio Short description of this workflow in DW Studio.",
    image: "/media/features3.webp",
  },
  {
    title: "Go bigger and sharper with partner upscaling.",
    text: "Short description of this workflow in DW Studio Short description of this workflow in DW Studio.",
    image: "/media/features4.webp",
  },
  {
    title: "Combine images.",
    text: "Short description of this workflow in DW Studio Short description of this workflow in DW Studio.",
    image: "/media/features2.webp",
  },
  {
    title: "Compositing reimagined.",
    text: "Short description of this workflow in DW Studio Short description of this workflow in DW Studio.",
    image: "/media/features6.webp",
  },
  {
    title: "DW Studio on mobile is here.",
    text: "Short description of this workflow in DW Studio Short description of this workflow in DW Studio.",
    image: "/media/features5.webp",
  },
];

export default function FreeTrialDetails() {
  const stickyTriggerRef = useRef(null);
  const stickyEndRef = useRef(null);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    function onScroll() {
      const triggerEl = stickyTriggerRef.current;
      const endEl = stickyEndRef.current;
      if (!triggerEl || !endEl) return;

      const triggerRect = triggerEl.getBoundingClientRect();
      const endRect = endEl.getBoundingClientRect();

      const reachedTrigger = triggerRect.top <= 80;
      const passedEnd = endRect.top <= 120;

      setShowStickyBar(reachedTrigger && !passedEnd);
    }

    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="bg-white text-slate-900 overflow-x-hidden">
      {/* Hero section */}
      <section className="max-w-4xl mx-auto px-4 pt-12 pb-10 text-center">
        <div className="inline-flex items-center gap-2 mb-4">
          <div className="h-8 w-8 rounded bg-blue-600 flex items-center justify-center text-xs font-bold text-white">
            DW
          </div>
          <span className="text-m font-bold">DW Studio</span>
        </div>

        <h1 className="text-3xl md:text-5xl font-semibold mb-3">
          Start a 7-day free trial of DW Studio.
        </h1>

        <p className="text-sm md:text-base text-slate-700 max-w-2xl mx-auto mb-4">
          Try DW Studio with full access to core editing, generative features,
          web, graphics, and social tools.
        </p>

        {/* MAIN FREE TRIAL BUTTON → GO TO /demo */}
        <div className="flex justify-center gap-3 mb-3">
          <button
            className="px-6 py-3 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-m font-medium"
            onClick={() => navigate("/demo")}
          >
            Start free trial
          </button>
        </div>

        {/* three-line bullet block */}
        <div className="max-w-lg mx-auto text-[16px] text-slate-700 leading-relaxed mb-10">
          <p>• Get the full app and explore all features for 7 days.</p>
          <p>
            • No charge until the free trial ends; cancel anytime before then.
          </p>
          <p>
            • After the trial, your plan renews automatically at the standard
            rate.
          </p>
        </div>
      </section>

      {/* Timeline section – fixed so it doesn't cause horizontal scroll */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 pb-16">
        <h2 className="text-center text-xl md:text-4xl font-semibold mb-4">
          How the 7-day free trial works.
        </h2>

        <p className="text-center text-s text-black mb-24 max-w-2xl mx-auto">
          Start your trial today to try DW Studio on desktop, web, and mobile
          with generative tools. You will not be charged if you cancel within 7
          days.
        </p>

        {/* Top labels (Day 1 / Day 8 / Day 21) */}
        <div className="relative mb-4">
          <div className="flex justify-between text-xs font-semibold text-slate-900">
            <div className="w-1/3">
              <p>Day 1</p>
              <p className="max-w-[10rem] font-normal text-black mt-1">
                Start your free trial today.
              </p>
            </div>

            <div className="w-1/3 text-center">
              <p>Day 8</p>
              <p className="max-w-[10rem] font-normal text-black mt-1 mx-auto">
                Your trial has ended and billing begins.
              </p>
            </div>

            <div className="w-1/3 text-right">
              <p>Day 21</p>
              <p className="ml-auto max-w-[10rem] font-normal text-black mt-1">
                Cancel within 14 days to get a full refund.
              </p>
            </div>
          </div>

          {/* Vertical ticks above bar */}
          <div className="relative h-6 mt-4 mb-2">
            <div className="absolute left-0 top-0 h-6 border-l-2 border-pink-500" />
            <div className="absolute left-1/2 -translate-x-1/2 top-0 h-6 border-l-2 border-amber-400" />
            <div className="absolute right-0 top-0 h-6 border-l-2 border-amber-400" />
          </div>
        </div>

        {/* Gradient bar segments */}
        <div className="flex h-10 rounded-md overflow-hidden text-xs font-semibold text-white">
          <div className="flex-1 bg-gradient-to-r from-pink-500 via-rose-500 to-orange-500 flex items-center justify-center">
            7-day free trial
          </div>
          <div className="flex-[1.6] bg-gradient-to-r from-amber-300 to-amber-400 flex items-center justify-center text-slate-900">
            14-day money back guarantee
          </div>
        </div>
      </section>

      <div ref={stickyTriggerRef} />

      {/* What can you do... */}
      <section className="max-w-6xl mx-auto px-4 pb-16 text-center">
        <h2 className="text-xl md:text-4xl font-semibold mb-8">
          What can you do with DW Studio?
        </h2>

        <div className="mx-0 md:mx-8 grid gap-6 md:grid-cols-3">
          {mediaItems.map((item, idx) => (
            <article
              key={idx}
              className="bg-white rounded-2xl overflow-hidden text-left flex flex-col"
            >
              <div className="h-40 bg-slate-200">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="px-4 py-3">
                <p className="text-s font-bold text-slate-900">
                  {item.title}
                </p>
                <p className="text-[16px] text-black mt-1">{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="max-w-full mt-6 mb-16 py-10 px-4 bg-blue-600 text-2xl text-white text-center">
        <p className="font-medium">
          Need a quick edit? Your DW Studio membership includes DW Express.
        </p>
      </div>

      {/* Your free trial comes with... */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <h2 className="text-center text-xl md:text-4xl font-semibold mb-6">
          Your free trial comes with more than great apps.
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {trialCards.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-slate-200 p-5 text-xs"
            >
              <div className="mb-3 text-4xl">{card.icon}</div>
              <h3 className="font-semibold mb-1 text-lg">{card.title}</h3>
              <p className="text-black text-[14px]">{card.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pro plan band */}
      <section className="bg-slate-900 text-white py-16">
        <div className="max-w-6xl mx-auto px-4 grid gap-10 md:grid-cols-2 items-center">
          <div className="space-y-3">
            <h2 className="text-xl md:text-4xl font-bold">
              Get DW Studio on web and mobile with the Pro plan.
            </h2>
            <p className="text-m text-white">
              Use generative tools, photo editing, and layout features across
              desktop, web, and mobile with a single plan.
            </p>
            <p className="text-s text-white">
              DW Studio Pro includes cloud documents and credits for AI
              features, plus admin tools when you are ready to collaborate.
            </p>
            <div className="flex gap-3 pt-2">
              <button
                className="px-4 py-1.5 rounded-full bg-blue-700 text-white text-s font-medium"
                onClick={() => navigate("/demo")}
              >
                Free trial
              </button>
              <button className="px-5 py-3 rounded-full bg-black text-s font-medium">
                Buy now
              </button>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="h-64 w-full max-w-sm rounded-2xl overflow-hidden bg-slate-800">
              <div className="h-full w-full flex items-center justify-center text-xs text-slate-300">
                <img src="/media/b.webp" alt="bbbb" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div ref={stickyEndRef} />

      {/* FAQ */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <h2 className="text-center text-xl md:text-3xl font-bold mb-6">
          Questions? We have answers.
        </h2>
        <div className="border-y font-bold border-slate-400 text-s divide-y divide-slate-400">
          {[
            "How do I start the free trial of DW Studio?",
            "Is there a free version of DW Studio?",
            "How long does the DW Studio free trial last?",
            "Can I cancel the DW Studio trial before it renews?",
            "Is DW Studio free for students?",
          ].map((q, i) => (
            <details key={i} className="group">
              <summary className="flex items-center justify-between px-4 py-3 cursor-pointer">
                <span>{q}</span>
                <span className="text-xl leading-none group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <div className="px-4 pb-3 text-[11px] text-slate-600">
                Short FAQ answer placeholder explaining how the trial works,
                including billing and cancellation.
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* Plan cards */}
      <section className="max-w-5xl mx-auto px-4 pb-16">
        <h2 className="text-center text-xl md:text-2xl font-semibold mb-6">
          Find the DW Studio plan that’s right for you.
        </h2>
        <div className="grid gap-6 md:grid-cols-2 text-xs">
          <div className="border border-slate-200 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="h-8 w-8 rounded bg-blue-600 flex items-center justify-center text-xs font-bold text-white">
                Ps
              </div>
              <div>
                <p className="text-xs font-semibold">DW Studio</p>
                <p className="text-[11px] text-slate-600">
                  7-day free trial, then US$22.99/mo
                </p>
              </div>
            </div>
            <ul className="text-[11px] text-slate-700 space-y-1 mb-3">
              <li>• DW Studio on desktop, web, and mobile.</li>
              <li>• Cloud documents and generative tools.</li>
              <li>• Access to tutorials and premium fonts.</li>
            </ul>
            <div className="flex gap-2">
              <button
                className="flex-1 px-3 py-1.5 rounded-full border border-slate-900 text-[11px] font-medium"
                onClick={() => navigate("/demo")}
              >
                Free trial
              </button>
              <button className="flex-1 px-3 py-1.5 rounded-full bg-indigo-600 text-white text-[11px] font-medium">
                Buy now
              </button>
            </div>
          </div>

          <div className="border border-slate-200 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="h-8 w-8 rounded bg-gradient-to-br from-pink-500 via-yellow-400 to-lime-400 flex items-center justify-center text-xs font-bold text-white">
                CC
              </div>
              <div>
                <p className="text-xs font-semibold">Creative Cloud Pro</p>
                <p className="text-[11px] text-slate-600">
                  7-day free trial, then US$34.97/mo
                </p>
              </div>
            </div>
            <ul className="text-[11px] text-slate-700 space-y-1 mb-3">
              <li>• DW Studio plus 20+ creative apps.</li>
              <li>• Extra cloud storage and generative credits.</li>
              <li>• Best for multi-app creative workflows.</li>
            </ul>
            <div className="flex gap-2">
              <button
                className="flex-1 px-3 py-1.5 rounded-full border border-slate-900 text-[11px] font-medium"
                onClick={() => navigate("/demo")}
              >
                Free trial
              </button>
              <button className="flex-1 px-3 py-1.5 rounded-full bg-indigo-600 text-white text-[11px] font-medium">
                Save now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* bottom promo band */}
      <section className="bg-black text-white py-5">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-pink-500 via-yellow-400 to-lime-400 flex items-center justify-center">
              <span className="text-2xl">∞</span>
            </div>
            <div>
              <p className="text-sm font-semibold">
                Save 50% on Creative Cloud Pro.
              </p>
              <p className="text-[11px] text-slate-200">
                First year only. Ends soon.{" "}
                <span className="underline cursor-pointer">See terms.</span>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              className="px-5 py-2 rounded-full border border-white text-xs font-medium"
              onClick={() => navigate("/demo")}
            >
              Free trial
            </button>
            <button className="px-5 py-2 rounded-full bg-indigo-500 text-xs font-medium">
              Save now
            </button>
          </div>
        </div>
      </section>

      {/* sticky bottom bar */}
      {showStickyBar && (
        <div className="fixed bottom-0 left-0 right-0 bg-black text-white py-3 px-4 z-40">
          <div className="max-w-6xl mx-auto flex items-center justify-between gap-3 text-[11px]">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-pink-500 via-yellow-400 to-lime-400 flex items-center justify-center">
                <span className="text-lg">∞</span>
              </div>
              <div>
                <p className="font-semibold">Save 50% on Creative Cloud Pro.</p>
                <p className="text-slate-200">
                  First year only.{" "}
                  <span className="underline cursor-pointer">See terms.</span>
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                className="px-4 py-1.5 rounded-full border border-white text-[11px] font-medium"
                onClick={() => navigate("/photo-editor")}
              >
                Free trial
              </button>
              <button className="px-4 py-1.5 rounded-full bg-indigo-500 text-[11px] font-medium">
                Save now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
