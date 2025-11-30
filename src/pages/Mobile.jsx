import { useEffect, useState } from "react";
import { Link } from "react-router-dom";


export default function Mobile() {
  const [showPlansBar, setShowPlansBar] = useState(false);

  useEffect(() => {
  const onScroll = () => {
    const blackBand = document.getElementById("mobile-black-band");
    const bandTop = blackBand?.getBoundingClientRect().top ?? Infinity;

    const scrolledPastHero = window.scrollY > 300; // you can lower this if needed
    const bandTouchingBottom = bandTop <= window.innerHeight;

    setShowPlansBar(scrolledPastHero && !bandTouchingBottom);
  };

  window.addEventListener("scroll", onScroll);
  onScroll(); // run once on mount so it reacts immediately
  return () => window.removeEventListener("scroll", onScroll);
}, []);

  return (
    <div className="bg-white text-slate-900">

      {/* Hero section */}
      <section className="w-full bg-white">
        <div className="flex max-w-none">
          {/* Left text column */}
          <div className="flex-1 ml-10 mr-8 max-w-3xl mx-auto px-8 pt-16 pb-20">
            <div className="space-y-4 max-w-xl ">
              <div className="flex items-center gap-2 text-sm">
                <div className="h-8 w-8 rounded bg-blue-600 flex items-center justify-center text-xs font-bold text-white">
                  Ps
                </div>
                <span className="font-semibold">DW Studio</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-semibold leading-tight">
                DW Studio on mobile. The ultimate image editing app.
              </h1>
              <p className="text-m text-slate-700 mr-8">
                Get Photoshop‑style editing tools on the go. Tap to remove
                distractions, replace backgrounds, add text, and more—all from
                your phone or tablet.
              </p>
              <p className="text-m text-slate-700 mr-8">
                Use the same DW Studio projects across web and mobile so you can
                start a design on one device and finish it on another.
              </p>
              <ul className="text-s text-slate-600 space-y-1">
                <li>• Non‑destructive layers and adjustments.</li>
                <li>• Selection and masking tools tuned for touch.</li>
                <li>• Cloud documents to keep everything in sync.</li>
              </ul>
              <div className="flex gap-3 pt-2">
                <button className="px-5 py-2 rounded-full bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white">
                  Download on mobile
                </button>
                <button className="px-5 py-2 rounded-full border border-slate-900 text-xs font-semibold">
                  Learn more
                </button>
              </div>
            </div>
          </div>

          {/* Right blue artwork area with video + QR / badges */}
          <div className="hidden md:block flex-1 bg-[#0f9bff] relative min-h-[420px]">
            <video
              id="mobile-hero-video"
              className="absolute inset-0 h-full w-full object-cover"
              muted
              controls={false}
              playsInline
            >
              <source src="/media/mobile page video 1.mp4" type="video/mp4" />
            </video>

            {/* Play / pause button bottom‑right */}
            <button
              type="button"
              onClick={() => {
                const v = document.getElementById(
                  "mobile-hero-video"
                );
                if (!v) return;
                if (v.paused) v.play();
                else v.pause();
              }}
              className="absolute bottom-8 right-8 h-12 w-12 rounded-full bg-black flex items-center justify-center text-white text-2xl shadow-lg"
            >
              ▶
            </button>
          </div>
        </div>
      </section>

      {/* Dark Pro plan band */}
      {/* Black "Do more" band */}
    <section className="bg-slate-900 text-white py-16">

        <div className="max-w-5xl mx-auto px-4 grid gap-10 md:grid-cols-[1.1fr,0.9fr] items-center">
          {/* Left text */}
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-semibold">
              Get DW Studio on web and mobile with the Pro plan.
            </h2>
            <p className="text-sm md:text-base text-slate-200">
              Start a composition on desktop and finish it on your phone.
              Upgrade later to unlock more storage, collaboration tools, and AI
              powered features.
            </p>
            <p className="text-sm md:text-base text-slate-300">
              DW Studio Pro includes cloud documents that work across devices,
              plus admin tools for teams.
            </p>
            <div className="flex gap-3 pt-2">
              <button className="px-5 py-2.5 rounded-full bg-white text-slate-900 text-xs md:text-sm font-medium">
                Free trial
              </button>
              <button className="px-5 py-2.5 rounded-full bg-indigo-600 text-xs md:text-sm font-medium">
                Buy now
              </button>
            </div>
          </div>

          {/* Right image */}
          <div className="flex justify-center md:justify-end">
            <div className="h-80 md:h-96 w-full max-w-sm rounded-3xl overflow-hidden bg-slate-800">
              <img
                src="/media/img2.webp"
                alt="DW Studio Pro plan"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* See what you can do grid */}
      <section className="max-w-6xl mx-auto px-4 py-16 text-center">
        <h2 className="text-xl md:text-2xl font-semibold mb-8">
          See what you can do with DW Studio on mobile.
        </h2>

        <div className="grid gap-6 md:grid-cols-4">
          {[
            {
              title: "Add. Edit. Repeat.",
              video: "/media/mobile img 1.avif",
            },
            {
              title: "Delete distractions with precision.",
              video: "/media/mobile img 2.avif",
            },
            {
              title: "Swap backgrounds in a few steps.",
              video: "/media/mobile img 3.avif",
            },
            {
              title: "Make pinpoint adjustments.",
              video: "/media/mobile img 4.avif",
            },
          ].map((item, idx) => (
            <article
              key={idx}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden text-left flex flex-col"
            >
              {/* Video area */}
              <div className="aspect-[3/4] bg-black">
                <video
                  className="h-full w-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                >
                  <source src={item.video} type="video/mp4" />
                </video>
              </div>

              {/* Caption area */}
              <div className="px-4 py-3">
                <p className="text-xs font-semibold text-slate-900">
                  {item.title}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Precision editing */}
      <section className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl md:text-3xl font-semibold mb-4">
          Precision editing in the palm of your hand.
        </h2>
        <p className="text-sm md:text-base text-slate-700 max-w-3xl mx-auto leading-relaxed">
          Fine‑tune color, exposure, and focus using familiar sliders adapted
          for touch. Snap to guides, align elements, and zoom in for
          pixel‑perfect details right on your phone. Work with layered files
          created on desktop DW Studio, adjust masks, tweak blend modes, and
          update text without breaking your layout.
        </p>
      </section>

      {/* Make images as unique as you are */}
      <section className="max-w-6xl mx-auto px-4 py-16 grid gap-10 md:grid-cols-2 items-center">
        <div className="flex justify-center order-2 md:order-1">
          <div className="h-80 w-95 overflow-hidden bg-slate-200">
            <img
              src="/media/i 1.webp"
              alt="Creative effects on mobile"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
        <div className="space-y-3 order-1 md:order-2">
          <h2 className="text-xl md:text-2xl font-semibold">
            Make images as unique as you are.
          </h2>
          <p className="text-sm text-slate-700">
            Use brushes, gradients, overlays, and blend modes tuned for touch to
            create bold looks quickly. Save favorite styles as presets you can
            reuse on other photos.
          </p>
          <p className="text-sm text-slate-700">
            Combine photos, text, and graphics into layered designs that sync
            back to DW Studio on the web.
          </p>
        </div>
      </section>

      {/* Perfect any image fast */}
      <section className="max-w-6xl mx-auto px-4 py-16 grid gap-10 md:grid-cols-2 items-center">
        <div className="space-y-3">
          <h2 className="text-xl md:text-2xl font-semibold">
            Perfect any image. Fast.
          </h2>
          <p className="text-sm text-slate-700">
            Quickly retouch portraits, sharpen details, or remove objects using
            tap‑friendly tools. Adjust lighting and color globally or with
            targeted selections.
          </p>
          <p className="text-sm text-slate-700">
            Send your edits back to desktop DW Studio for final touches or
            export directly for social from your phone.
          </p>
        </div>
        <div className="flex justify-center">
          <div className="h-80 w-95 overflow-hidden bg-slate-200">
            <img
              src="/media/i 2.webp"
              alt="Retouching on mobile"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* DW Studio goes everywhere */}
      <section className="w-full mx-auto py-16 text-center">
        <h2 className="text-xl md:text-2xl font-semibold mb-3">
          DW Studio goes everywhere you go.
        </h2>
        <p className="text-sm text-slate-700 max-w-2xl mx-auto mb-8">
          Move seamlessly between your phone, tablet, and desktop with synced
          documents. Start a project on mobile and keep refining it on the web
          or desktop version of DW Studio.
        </p>
        <div className="flex justify-center">
          <div className="w-full h-100 bg-slate-200">
            <img
              src="/media/y1.webp"
              alt="DW Studio across devices"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-5xl mx-auto px-4 pb-16">
        <h2 className="text-xl md:text-2xl font-semibold text-center mb-6">
          Frequently asked questions.
        </h2>
        <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl text-xs text-slate-700">
          {[
            "Is there a free DW Studio mobile app?",
            "Can I use DW Studio mobile with my web plan?",
            "Which devices and operating systems are supported?",
            "How do cloud documents work across web and mobile?",
            "Is there an offline mode for DW Studio mobile?",
          ].map((q, idx) => (
            <details key={idx} className="group">
              <summary className="flex items-center justify-between px-4 py-3 cursor-pointer">
                <span>{q}</span>
                <span className="text-xl leading-none group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <div className="px-4 pb-3 text-xs text-slate-600">
                Short answer placeholder. Explain how DW Studio mobile works for
                your project, including pricing, device support, and syncing.
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* Black "Do more" band */}
      <section id="mobile-black-band" className="bg-slate-900 text-white py-16">
        
        <div className="max-w-6xl mx-auto px-4 text-center space-y-4">
          <div className="h-8 w-8 rounded bg-blue-600 mx-auto flex items-center justify-center text-xs font-bold">
            Ps
          </div>
          <h2 className="text-xl md:text-2xl font-semibold">
            Do more with DW Studio.
          </h2>
          <p className="text-sm text-slate-300 max-w-2xl mx-auto">
            Create graphics, edit photos, and build assets on desktop, web, and
            mobile with a single DW Studio workflow.
          </p>
          <div className="flex justify-center gap-4 pt-2">
            <button className="px-4 py-1.5 rounded-full bg-white text-slate-900 text-xs font-medium">
              Start free trial
            </button>
            <button className="px-4 py-1.5 rounded-full border border-white text-xs font-medium">
              Learn more about DW Studio
            </button>
          </div>
        </div>
      </section>

      {/* Grey mega footer (same as Features) */}
      <section className="bg-white border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-12 grid gap-8 md:grid-cols-5 text-xs text-slate-700">
          <div className="space-y-2">
            <h3 className="font-semibold text-sm">
              For individuals &amp; small business
            </h3>
            <ul className="space-y-1">
              <li>Creative tools</li>
              <li>Photography</li>
              <li>Design and illustration</li>
              <li>Video and animation</li>
              <li>PDF &amp; documents</li>
              <li>3D &amp; motion</li>
              <li>Stock images and video</li>
              <li>View all products</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold text-sm">
              For medium &amp; large business
            </h3>
            <ul className="space-y-1">
              <li>Personalization at scale</li>
              <li>Content supply chain</li>
              <li>Unified customer experience</li>
              <li>Creativity and production</li>
              <li>View all products</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold text-sm">For organizations</h3>
            <ul className="space-y-1">
              <li>Education</li>
              <li>Nonprofits</li>
              <li>Government</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold text-sm">Support</h3>
            <ul className="space-y-1">
              <li>Help center</li>
              <li>Download and install</li>
              <li>Community</li>
              <li>Learn DW Studio</li>
              <li>Medium and large business support</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold text-sm">Contact</h3>
            <ul className="space-y-1">
              <li>Chat with sales</li>
              <li>Request information</li>
            </ul>
            <h3 className="font-semibold text-sm mt-4">DW Studio</h3>
            <ul className="space-y-1">
              <li>About</li>
              <li>Careers</li>
              <li>Newsroom</li>
              <li>Trust center</li>
              <li>Blog</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-200">
          <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center gap-4 text-xs text-slate-600">
            <span className="font-semibold">Featured products</span>
            <button className="px-2 py-1 border border-slate-300 rounded-full text-xs">
              Reader
            </button>
            <button className="px-2 py-1 border border-slate-300 rounded-full text-xs">
              Express
            </button>
            <button className="px-2 py-1 border border-slate-300 rounded-full text-xs">
              DW Studio
            </button>
          </div>
        </div>
      </section>

      {showPlansBar && (
        <div className="fixed bottom-0 left-0 right-0 bg-black py-3 px-6 flex flex-col md:flex-row items-center justify-between gap-3 text-sm z-50">
          <div className="flex items-center gap-3">
            <div className="h-16 w-16 rounded bg-blue-600 flex items-center justify-center text-2xl font-bold">
              DW
            </div>
            <div>
              <p className="font-semibold text-slate-300">Explore DW Studio plans.</p>
              <p className="text-s text-slate-300">
                Browse plans for{" "}
                <span className="underline">businesses</span> or{" "}
                <span className="underline">students and teachers</span>.
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-1.5 rounded-full bg-white text-slate-900 text-lg font-medium">
              Free trial
            </button>
            <button className="px-4 py-1.5 rounded-full bg-indigo-600 text-lg font-medium">
              Buy now
            </button>
          </div>
        </div>
      )} 

    </div>
  );
}
