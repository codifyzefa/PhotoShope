import { useEffect, useState } from "react";
import { Link } from "react-router-dom";



const howToCards = [
  {
    title: "DW Studio features",
    text: "Edit images with text prompts.",
    image: "/media/a1.webp", // put your own link here
  },
  {
    title: "DW Studio features",
    text: "Remove and replace your background.",
    image: "/media/a2.webp",
  },
  {
    title: "DW Studio features",
    text: "Add drama with sky replacement.",
    image: "/media/a3.webp",
  },
  {
    title: "DW Studio features",
    text: "Remove unwanted objects in DW Studio.",
    image: "/media/a4.webp",
  },
  {
    title: "DW Studio features",
    text: "Make your mark with DW Studio brushes.",
    image: "/media/a5.webp",
  },
  {
    title: "DW Studio features",
    text: "Add color to black‑and‑white photos.",
    image: "/media/a6.webp",
  },
  {
    title: "DW Studio features",
    text: "Make bold edits with layer masks.",
    image: "/media/a7.webp",
  },
];



export default function Features() {
  const [showPlansBar, setShowPlansBar] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowPlansBar(window.scrollY > 300);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="bg-white text-slate-900">
      {/* Hero section */}
      <section className="max-w-4xl mx-auto px-4 pt-10 text-center">
        <div className="mb-3 flex justify-center">
          <div className="inline-flex items-center gap-2 px-3 py-1">
            <div className="h-9 w-9 rounded bg-black flex items-center justify-center text-[15px] font-bold text-blue-600">
              DW
            </div>
            <span className="font-medium">DW Studio</span>
          </div>
        </div>
        <h1 className="text-3xl md:text-4xl font-semibold mb-2">
          Explore new DW Studio features.
        </h1>
        <p className="text-m text-black max-w-2xl mx-auto">
          Learn all about the tools and techniques you can use to create
          gorgeous photos, rich graphics, and incredible art in your
          Photoshop‑style editor.
        </p>

        <div className="mt-4 mb-16">
          <button className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-indigo-600 hover:bg-indigo-500 text-s font-semibold text-white">
            Update DW Studio
          </button>
        </div>

        {/* Tab row */}
        <div className="mt-4 flex flex-wrap justify-center gap-4 text-sm font-semibold">
          <button className="border-b-2 border-slate-900 pb-1 font-medium">
            What&apos;s new
          </button>
          <button className="text-slate-500 hover:text-slate-900">
            Image adjustments
          </button>
          <button className="text-slate-500 hover:text-slate-900">
            Retouch
          </button>
          <button className="text-slate-500 hover:text-slate-900">
            Add and remove objects
          </button>
          <button className="text-slate-500 hover:text-slate-900">
            Paint and draw
          </button>
        </div>
      </section>

            {/* Thin divider under tabs */}
      <div className="border-b border-slate-500" />


      {/* Explore features grid */}
      <section className="max-w-4xl mx-auto px-4 pt-20 pb-1">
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
                (Nano Banana) and FLUX.1 Kontext [pro].
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Thin divider under tabs */}
      <div className="border-b border-slate-500" />

     {/* Membership plans */}
      <section className="relative bg-white pt-16 pb-0">
        {/* Blue gradient background rising up into the cards */}
        <div className="w-full pointer-events-none absolute inset-x-0 bottom-0 h-[450px] bg-gradient-to-b from-transparent via-[#1e9bff]/50 to-[#0e4ee0]" />

        <div className="relative">

          <div className="w-full mx-auto px-4">
            <h2 className="text-1xl font-semibold text-center mb-6">
              Membership plans.
            </h2>
            <h1 className="text-center font-bold text-3xl pb-6">
              Get DW studio
            </h1>
            <p className="text-m text-slate-700 text-center mb-8">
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
              <div className="ml-28 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col gap-4">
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
              <div className="mr-28 bg-white rounded-2xl border-2 border-yellow-400 shadow-sm p-6 flex flex-col gap-4">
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


      {/* How‑to grid */}
      <section className="max-w-5xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-semibold mb-2">
          How‑to: Swap backgrounds, colorize, and more.
        </h2>
        <p className="text-m text-black-700 max-w-2xl text-center mx-auto mb-16">
          Learn how to combine DW Studio tools and features to make
          changes to your images.
        </p>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
  {howToCards.map((item, idx) => (
    <div
      key={idx}
      className="flex bg-white overflow-hidden text-left"
    >
      {/* Left image */}
      <div className="w-24 h-24 sm:w-28 bg-slate-200 flex items-center justify-center overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="h-full w-full object-cover"
        />
      </div>
      {/* Right text */}
      <div className="p-3 sm:p-4 flex-1 flex flex-col justify-center">
        <p className="text-[11px] text-black mb-1">{item.title}</p>
        <p className="text-xs font-semibold text-black leading-snug">
          {item.text}
        </p>
      </div>
    </div>
  ))}
</div>


        <div className="mt-8">
          <button className="px-4 py-1.5 bg-indigo-600 rounded-full border border-slate-900 text-xs font-medium text-white">
            View all features
          </button>
        </div>
      </section>

      {/* Try desktop app steps */}
      <section className="max-w-5xl mx-auto px-4 pb-16 text-center">
        <h2 className="text-m font-bold mb-3">
          Try the DW Studio desktop app.
        </h2>
        <p className="text-s font-normal text-black mb-4 space-y-1 space-x-10">
          <span>1. Start a free trial of DW Studio.</span>
          <span>2. Open your creative launcher.</span>
          <span>3. Install the DW Studio desktop beta.</span>
        </p>

        <Link to="#" className="text-xs text-black underline">
          Get the beta
        </Link>
      </section>

           {/* Black Explore DW Studio plans strip (like Photoshop) */}
      <section className="bg-black text-white py-4">
        <div className="w-full mx-auto h-16 px-24 flex flex-col md:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="h-14 w-14 rounded bg-blue-600 flex items-center justify-center text-2xl font-bold">
              DW
            </div>
            <div>
              <p className="font-semibold text-lg">
                Explore DW Studio plans.
              </p>
              <p className="text-s font-semibold text-slate-200">
                Browse plans for{" "}
                <span className="underline">businesses</span> or{" "}
                <span className="underline">students and teachers</span>.
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-1.5 rounded-full border border-white border-double bg-black text-white text-m font-medium">
              Free trial
            </button>
            <button className="px-4 py-1.5 rounded-full bg-indigo-600 text-m font-medium">
              Buy now
            </button>
          </div>
        </div>
      </section>

      {/* Grey mega footer columns */}
      <section className="bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-12 grid gap-8 md:grid-cols-5 text-xs text-black">
          <div className="space-y-2">
            <h3 className="font-semibold text-sm">
              For individuals &amp; small business
            </h3>
            <ul className="space-y-2">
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
            <h3 className="font-semibold text-sm">For medium &amp; large business</h3>
            <ul className="space-y-2">
              <li>Personalization at scale</li>
              <li>Content supply chain</li>
              <li>Unified customer experience</li>
              <li>Creativity and production</li>
              <li>View all products</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold text-sm">For organizations</h3>
            <ul className="space-y-2">
              <li>Education</li>
              <li>Nonprofits</li>
              <li>Government</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold text-sm">Support</h3>
            <ul className="space-y-2">
              <li>Help center</li>
              <li>Download and install</li>
              <li>Community</li>
              <li>Learn DW Studio</li>
              <li>Medium and large business support</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold text-sm">Contact</h3>
            <ul className="space-y-2">
              <li>Chat with sales</li>
              <li>Request information</li>
            </ul>
            <h3 className="font-semibold text-sm mt-4">DW Studio</h3>
            <ul className="space-y-2">
              <li>About</li>
              <li>Careers</li>
              <li>Newsroom</li>
              <li>Trust center</li>
              <li>Blog</li>
            </ul>
          </div>
        </div>

        {/* Bottom featured products row */}
        <div className="border-t border-slate-200">
          <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center gap-4 text-xs text-slate-600">
            <span className="text-sm font-semibold">Featured products</span>
            <button className="px-2 py-1 border border-slate-400 rounded-full text-xs">
              Reader
            </button>
            <button className="px-2 py-1 border border-slate-400 rounded-full text-xs">
              Express
            </button>
            <button className="px-2 py-1 border border-slate-400 rounded-full text-xs">
              DW Studio
            </button>
          </div>
        </div>
      </section>

            {/* Sticky bottom bar (same as before) */}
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

