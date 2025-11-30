import { useEffect, useState, useRef } from "react";

export default function Landing() {
  const [showPlansBar, setShowPlansBar] = useState(false);

  const heroVideoRef = useRef(null);
  const declutterVideoRef = useRef(null);
  const createUnexpectedVideoRef = useRef(null);
  const instantEditsVideoRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setShowPlansBar(window.scrollY > 300);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleVideo = (ref) => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play();
    else v.pause();
  };

  return (
    <div className="bg-white text-slate-900">
      {/* Top hero section */}
      <section className="w-full bg-white pt-0 pb-20">
        {/* full‑width row, no max‑width, no padding */}
        <div className="flex max-w-none">
          {/* Left text column */}
          <div className="flex-1 ml-10 mr-8 max-w-3xl mx-auto">
            <div className="space-y-4 max-w-xl">
              <div className="flex items-center gap-2 text-sm">
                <div className="flex items-center px-4">
                  <div className="flex items-center pt-11 gap-2">
                    <div className="h-10 w-10 rounded bg-indigo-600 flex items-center justify-center text-xs font-bold text-white">
                      DW
                    </div>
                  </div>
                </div>
                <span className="font-bold text-lg pt-11">DW Studio</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold leading-tight">
                Work smarter and faster in DW Studio.
              </h1>

              <p className="text-m text-slate-700 font-medium">
                Create rich graphics, edit photos, and design social posts with
                a Photoshop‑style editor built for the web. Get DW Studio in
                your browser as part of your semester project. Add AI,
                collaboration, and cloud storage later with your backend.
              </p>

              <p className="text-m text-slate-900 font-bold">
                Get Photoshop in Creative Cloud Pro and save 50% for the first
                year. Regularly atUS$69.99/mo Alternatively atUS$34.97/mo Annual
                billed monthly plan. Ends Dec 7. See terms.
              </p>

              <div className="flex gap-4 mt-4">
                <button className="px-5 py-2 rounded-full border border-slate-900 text-sm font-medium">
                  Free trial
                </button>
                <button className="px-5 py-2 rounded-full bg-indigo-600 hover:bg-indigo-500 text-sm font-medium text-white">
                  Save now
                </button>
              </div>
              <p className="text-m text-slate-600 font-bold">
                Browse plans for <span className="underline">students and</span>{" "}
                or <span className="underline">businesses</span> and{" "}
                <span className="underline">teachers</span>.
              </p>
            </div>
          </div>

          {/* Right blue artwork area – flush to right edge */}
          <div className="hidden md:block flex-1 relative min-h-[550px]">
            <video
              ref={heroVideoRef}
              className="absolute inset-0 h-full w-full object-cover"
              muted
              playsInline
              controls={false}
            >
              <source src="/media/vv1.mp4" type="video/mp4" />
            </video>

            <button
              type="button"
              onClick={() => toggleVideo(heroVideoRef)}
              className="absolute bottom-8 right-8 h-12 w-12 rounded-full bg-black flex items-center justify-center text-white text-2xl shadow-lg"
            >
              ▶
            </button>
          </div>
        </div>
      </section>

      {/* Decluttering on demand */}
      <section className="w-full mx-auto px-4 py-16 grid gap-10 md:grid-cols-2 items-center">
        <div className="flex items-center justify-center">
          <div className="relative w-full max-w-md aspect-square bg-sky-200 rounded-xl overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center text-sm text-slate-900 font-semibold">
              <video
                ref={declutterVideoRef}
                className="h-full w-full object-cover"
                muted
                playsInline
                controls={false}
              >
                <source
                  src="/media/Decluttering on demand(photo shop page).mp4"
                  type="video/mp4"
                />
              </video>
            </div>
            <button
              type="button"
              onClick={() => toggleVideo(declutterVideoRef)}
              className="absolute bottom-4 left-4 bg-black text-white text-xs rounded-full px-3 py-1"
            >
              ▶ Find distractions
            </button>
          </div>
        </div>
        <div className="space-y-3">
          <p className="text-s font-semibold tracking-wide">Remove objects</p>
          <h2 className="text-3xl font-semibold">Decluttering on demand.</h2>
          <p className="text-lg text-slate-700">
            Clean up your sceTidy up your scene in a click. Distraction Removal
            in the Remove tool automatically detects and deletes unwanted
            elements like wires and people in the background.
          </p>
        </div>
      </section>

      {/* Create the unexpected */}
      <section className="w-full mx-auto px-4 py-16 grid gap-10 md:grid-cols-2 items-center">
        <div className="space-y-3 px-11">
          <p className="text-s font-semibold text-slate-500 tracking-wide">
            Combine images
          </p>
          <h2 className="text-3xl font-semibold">Create the unexpected.</h2>
          <p className="text-lg text-slate-700">
            Blend photos, shapes, and text into surreal scenes using masks and
            adjustment layers, its amazing just try.
          </p>
        </div>
        <div className="flex items-center justify-center">
          <div className="relative w-full max-w-md aspect-[4/5] bg-purple-900 rounded-xl overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center text-sm text-white font-semibold">
              <video
                ref={createUnexpectedVideoRef}
                className="h-full w-full object-cover"
                muted
                playsInline
                controls={false}
              >
                <source
                  src="/media/Create the unexpected(photoshop page).mp4"
                  type="video/mp4"
                />
              </video>
            </div>
            <button
              type="button"
              onClick={() => toggleVideo(createUnexpectedVideoRef)}
              className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white text-xs rounded-full px-3 py-1"
            >
              ▶ Generate
            </button>
          </div>
        </div>
      </section>

      {/* Make instant edits */}
      <section className="w-full mx-auto px-4 py-16 grid gap-10 md:grid-cols-2 items-center">
        <div className="flex items-center justify-center order-2 md:order-1">
          <div className="relative w-full max-w-md aspect-square bg-slate-100 rounded-xl overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center text-sm text-slate-900 font-semibold">
              <video
                ref={instantEditsVideoRef}
                className="h-full w-full object-cover"
                muted
                playsInline
                controls={false}
              >
                <source
                  src="/media/Make instant edits(photoshop page).mp4"
                  type="video/mp4"
                />
              </video>
            </div>
            <button
              type="button"
              onClick={() => toggleVideo(instantEditsVideoRef)}
              className="absolute bottom-4 left-4 bg-black text-white text-xs rounded-full px-3 py-1 flex items-center gap-2"
            >
              <span className="inline-block h-2 w-2 rounded-full bg-white" />
              Transform images
            </button>
          </div>
        </div>
        <div className="space-y-3 order-1 md:order-2">
          <p className="text-s font-semibold text-slate-500 tracking-wide">
            Transform images
          </p>
          <h2 className="text-3xl font-semibold">Make instant edits.</h2>
          <p className="text-lg text-slate-700">
            Combine layers, text, and effects to build graphics fast. Use
            selections, blend modes, and filters to control every part of your
            composition.
          </p>
        </div>
      </section>

      {/* Explore features grid */}
      <section className="max-w-6xl mx-auto px-4 pt-20 pb-1">
        <h2 className="text-3xl font-semibold text-center mb-10">
          Explore DW Studio features.
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {/* 1 */}
          <div className="rounded-xl overflow-hidden flex flex-col">
            <div className="h-40 bg-slate-200">
              <img
                src="/media/features1.webp"
                alt="Sharpen and upscale images."
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-4 space-y-2">
              <h3 className="text-lg font-semibold">
                Sharpen and upscale images.
              </h3>
              <p className="text-m text-slate-600">
                Select complex subjects and remove backgrounds with greater
                precision, speed, and control — now improved for higher quality,
                online or off.
              </p>
            </div>
          </div>

          {/* 2 */}
          <div className="rounded-xl overflow-hidden flex flex-col">
            <div className="h-40 bg-slate-200">
              <img
                src="/media/features2.webp"
                alt="Blend people and backgrounds."
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-4 space-y-2">
              <h3 className="text-lg font-semibold">
                Blend people and backgrounds.
              </h3>
              <p className="text-m text-slate-600">
                Instantly blend people and objects into any background.
                Harmonize matches the lighting, shadows, colors, and other
                details for a seamless scene in seconds.
              </p>
            </div>
          </div>

          {/* 3 */}
          <div className="rounded-xl overflow-hidden flex flex-col">
            <div className="h-40 bg-slate-200">
              <img
                src="/media/features3.webp"
                alt="Fine‑tune color and tone."
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-4 space-y-2">
              <h3 className="text-lg font-semibold">
                Fine‑tune color and tone.
              </h3>
              <p className="text-m text-slate-600">
                Fine-tune images with adjustment layers for Temperature and
                Tint. Make nondestructive edits with full creative control for
                pixel-perfect images.
              </p>
            </div>
          </div>

          {/* 4 */}
          <div className="rounded-xl overflow-hidden flex flex-col">
            <div className="h-40 bg-slate-200">
              <img
                src="/media/features4.webp"
                alt="Select subjects precisely."
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-4 space-y-2">
              <h3 className="text-lg font-semibold">
                Select subjects precisely.
              </h3>
              <p className="text-m text-slate-600">
                Select complex subjects and remove backgrounds with greater
                precision, speed, and control — now improved for higher quality,
                online or off.
              </p>
            </div>
          </div>

          {/* 5 */}
          <div className="rounded-xl overflow-hidden flex flex-col">
            <div className="h-40 bg-slate-200">
              <img
                src="/media/features5.webp"
                alt="Remove objects cleanly."
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-4 space-y-2">
              <h3 className="text-lg font-semibold">Remove objects cleanly.</h3>
              <p className="text-m text-slate-600">
                Remove unwanted people and objects from your images with the
                improved Remove Tool for faster, more seamless results.
              </p>
            </div>
          </div>

          {/* 6 */}
          <div className="rounded-xl overflow-hidden flex flex-col">
            <div className="h-40 bg-slate-200">
              <img
                src="/media/features6.webp"
                alt="Experiment with AI‑style effects."
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-4 space-y-2">
              <h3 className="text-lg font-semibold">
                Experiment with AI‑style effects.
              </h3>
              <p className="text-m text-slate-600">
                Get more choice and better results with Gemini 2.5 Flash Image
                (Nano Banana) and FLUX.1 Kontext [pro], plus a new Firefly Fill
                & Expand model (beta).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Membership plans */}
      <section className="relative bg-white pt-16 pb-0">
        {/* Blue gradient background rising up into the cards */}
        <div className="w-full pointer-events-none absolute inset-x-0 bottom-0 h-[450px] bg-gradient-to-b from-transparent via-[#1e9bff]/50 to-[#0e4ee0]" />

        <div className="relative">
          <section className="py-9">
            <div className="flex justify-center">
              <button className="px-8 py-3 rounded-full border border-slate-900 text-sm font-semibold text-slate-900 hover:bg-slate-100">
                View all features
              </button>
            </div>
          </section>

          <div className="w-full mx-auto px-4">
            <h2 className="text-2xl font-semibold text-center mb-6">
              Membership plans.
            </h2>
            <h1 className="text-center font-bold text-4xl pb-6">
              Get DW studio
            </h1>
            <p className="text-sm text-slate-700 text-center mb-8">
              Start with just DW Studio, or extend it with backend, storage, and
              extra tools later.
            </p>
            <div className="flex justify-center mb-6">
              <div className="inline-flex rounded-full border border-slate-300 text-s font-semibold mb-7 overflow-hidden">
                <button className="px-4 py-1 bg-slate-900 text-white">
                  Individuals
                </button>
                <button className="px-4 py-1">Students and teachers</button>
                <button className="px-4 py-1">Teams</button>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {/* Basic plan – unchanged */}
              <div className="ml-24 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded bg-blue-600 flex items-center justify-center text-xs font-bold text-white">
                    DW
                  </div>
                  <div>
                    <p className="text-m font-bold">DW Studio</p>
                    <p className="text-xs text-slate-500">Web editor only</p>
                  </div>
                </div>
                <div>
                  <p className="text-3xl font-bold">$30.5/mo</p>
                  <p className="text-s text-slate-600">Educational project</p>
                </div>
                <p>
                  Photoshop on desktop, web, and mobile plus the Adobe Express
                  Premium plan.
                </p>
                <div className="flex gap-3 mt-2">
                  <button className="px-4 py-1.5 rounded-full bg-indigo-600 text-white text-s font-bold">
                    Free trial
                  </button>
                  <button className="px-4 py-1.5 rounded-full border border-slate-900 text-s font-bold">
                    Buy now
                  </button>
                </div>
                <ul className="text-s text-slate-700 space-y-1">
                  <li>✔ Core layers and tools.</li>
                  <li>✔ Non‑destructive adjustments.</li>
                  <li>✔ Import and export images.</li>
                  <li>✔ Core layers and tools.</li>
                  <li>✔ Import and export images.</li>
                  <li>✔ Non‑destructive adjustments.</li>
                </ul>
              </div>

              {/* Pro plan – unchanged */}
              <div className="mr-24 bg-white rounded-2xl border-2 border-yellow-400 shadow-sm p-6 flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded bg-blue-600 flex items-center justify-center text-xs font-bold text-white">
                    DW
                  </div>
                  <div>
                    <p className="text-m font-bold">DW Studio Pro</p>
                    <p className="text-xs text-slate-600">
                      Editor + backend + storage
                    </p>
                  </div>
                  <span className="ml-auto text-[10px] bg-yellow-300 px-2 py-0.5 rounded-full font-semibold">
                    Save 50%
                  </span>
                </div>
                <div>
                  <p className="text-3xl font-bold">$56.5/mo</p>
                  <p className="text-s text-slate-500">
                    When you add a real backend and deployment.
                  </p>
                </div>
                <p>
                  Save 50% for the first year. Get Photoshop and 20+ apps, plus
                  creative AI for images, video, and audio. Ends Dec 7. See
                  terms.
                </p>
                <div className="flex gap-3 mt-2">
                  <button className="px-4 py-1.5 rounded-full bg-indigo-600 text-white text-s font-bold">
                    Free trial
                  </button>
                  <button className="px-4 py-1.5 rounded-full border border-slate-900 text-s font-bold">
                    Save now
                  </button>
                </div>
                <ul className="text-s text-slate-700 space-y-1">
                  <li>✔ Everything in DW Studio.</li>
                  <li>✔ Cloud project storage.</li>
                  <li>✔ Auth, roles, and admin dashboard.</li>
                  <li>✔ GPU filters and queues.</li>
                  <li>✔ Cloud project storage.</li>
                  <li>✔ Cloud project storage and admin dashboard.</li>
                  <li>✔ Cloud project storage.</li>
                </ul>
              </div>
            </div>

            {/* Short blue band with centered compare button */}
            <div className="w-full pt-6 pb-10">
              <div className="flex justify-center">
                <button className="px-6 py-2 rounded-full border border-white bg-[#0f5cff] text-s font-semibold text-white shadow-md hover:bg-[#0e4ee0]">
                  Compare DW Studio plans
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DW Studio goes everywhere */}
      <section className="bg-[#ffa4eb] py-16">
        <div className="max-w-6xl mx-auto px-4 text-center text-black space-y-6">
          <h2 className="text-4xl font-semibold">
            DW Studio goes everywhere you go.
          </h2>
          <p className="text-lg max-w-2xl mx-auto">
            Extend your editor from browser to desktop and mobile. Turn it into
            a PWA or bundle with Electron so you can keep creating wherever
            inspiration hits Get them all with a DW studio plan or download the mobile app for free.
          </p>
          <div className="flex justify-center">
            <div className="w-full max-w-5xl h-78 rounded-2xl flex items-center justify-center text-sm font-semibold">
              <img src="/media/everwhere dw.webp" alt="everwhere dw" />
            </div>
          </div>
        </div>
      </section>

      {/* Quick edit tools */}
<section className="bg-slate-100 py-16">
  <div className="max-w-4xl mx-auto px- text-center space-y-10">
    <div>
      <h2 className="text-4xl font-semibold mb-3">
        Need a quick edit? DW Studio includes Express‑style tools.
      </h2>
      <p className="text-lg text-slate-700 max-w-2xl mx-auto">
        Add simple resize, crop, and logo maker flows so casual users can
        finish quick tasks without opening the full editor.
      </p>
    </div>

    <div className="grid gap-6 md:grid-cols-3">
      {/* Resize image */}
      <div className="space-y-2">
        <div className="h-16 w-16 rounded-full bg-black mx-auto overflow-hidden">
          <img
            src="/media/resize.webp"   
            alt="Resize image"
            className="h-full w-full object-cover"
          />
        </div>
        <p className="text-xs font-semibold underline">Resize image</p>
      </div>

      {/* Crop image */}
      <div className="space-y-2">
        <div className="h-16 w-16 rounded-full bg-black mx-auto overflow-hidden">
          <img
            src="/media/crop.webp"     // your icon link here
            alt="Crop image"
            className="h-full w-full object-cover"
          />
        </div>
        <p className="text-xs font-semibold underline">Crop image</p>
      </div>

      {/* Logo maker */}
      <div className="space-y-2">
        <div className="h-16 w-16 rounded-full bg-black mx-auto overflow-hidden">
          <img
            src="/media/log.webp"     // your icon link here
            alt="Logo maker"
            className="h-full w-full object-cover"
          />
        </div>
        <p className="text-xs font-semibold underline">Logo maker</p>
      </div>
    </div>
  </div>
</section>

      {/* FAQ */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-semibold text-center mb-8">
          Questions? We have answers.
        </h2>
        <div className="divide-y divide-slate-200 border border-double border-x-0 border-slate-200">
          {[
            "How much does DW Studio cost?",
            "Is there a free version?",
            "Will there be an online version with backend?",
            "Can students use this for portfolios?",
            "Will DW Studio support AI tools later?",
            "How do I deploy the full stack?",
          ].map((q, idx) => (
            <details key={idx} className="group">
              <summary className="flex items-center justify-between px-4 py-3 text-sm cursor-pointer">
                <span>{q}</span>
                <span className="text-xl leading-none group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <div className="px-4 pb-3 text-xs text-slate-600">
                Placeholder answer text. You can describe pricing, features, and
                technical details here for your project documentation.
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-slate-900 text-white py-16">
        <div className="w-full mx-auto px-4 space-y-10">
          <div className="text-center space-y-3">
            <div className="h-8 w-8 rounded bg-blue-600 mx-auto flex items-center justify-center text-xs font-bold">
              DW
            </div>
            <h2 className="text-2xl font-semibold">
              The ultimate image editing and design app.
            </h2>
            <p className="text-sm text-slate-300 max-w-2xl mx-auto">
              Build a full Photoshop‑style experience in your browser, then
              connect it to real backend services when you are ready.
            </p>
            <div className="flex justify-center gap-4 mt-4">
              <button className="px-5 py-2 rounded-full bg-white text-slate-900 text-sm font-medium">
                Free trial
              </button>
              <button className="px-5 py-2 rounded-full bg-indigo-600 text-sm font-medium">
                Buy now
              </button>
            </div>
          </div>

          {showPlansBar && (
            <div className="fixed bottom-0 left-0 right-0 bg-black py-3 px-6 flex flex-col md:flex-row items-center justify-between gap-3 text-sm z-50">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded bg-blue-600 flex items-center justify-center text-xs font-bold">
                  DW
                </div>
                <div>
                  <p className="font-semibold">Explore DW Studio plans.</p>
                  <p className="text-xs text-slate-300">
                    Browse plans for{" "}
                    <span className="underline">businesses</span> or{" "}
                    <span className="underline">students and teachers</span>.
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <button className="px-4 py-1.5 rounded-full bg-white text-slate-900 text-xs font-medium">
                  Free trial
                </button>
                <button className="px-4 py-1.5 rounded-full bg-indigo-600 text-xs font-medium">
                  Buy now
                </button>
              </div>
            </div>
          )}

        </div>
      </section>

      {/* Mega footer links */}
      <section className="bg-white border-t border-slate-200">
        <div className="w-full mx-auto px-4 py-12 grid gap-8 md:grid-cols-5 text-xs text-slate-700">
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
          <div className="w-full mx-auto px-4 py-3 flex flex-wrap items-center gap-4 text-xs text-slate-600">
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

      {/* Dark CTA + sticky bottom bar */}
      

          

    </div>
  );
}
