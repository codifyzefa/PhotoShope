import { Link } from "react-router-dom";

const plans = [
  {
    id: "photoshop",
    label: "Photoshop",
    name: "Photoshop",
    price: "US$22.99/mo",
    priceNote: "Annual, billed monthly",
    ctaPrimary: "Free trial",
    ctaSecondary: "Buy now",
  },
  {
    id: "photography",
    label: "Photography",
    name: "Photography",
    price: "US$19.99/mo",
    priceNote: "Annual, billed monthly",
    ctaPrimary: "Free trial",
    ctaSecondary: "Buy now",
  },
  {
    id: "cloudPro",
    label: "Creative Cloud Pro",
    name: "Creative Cloud Pro",
    price: "US$34.97/mo",
    priceNote: "Annual, billed monthly",
    ctaPrimary: "Free trial",
    ctaSecondary: "Save now",
  },
];

const featureRows = [
  { label: "Adobe Photoshop on desktop, web, mobile", values: ["✔", "✔", "✔"] },
  { label: "Best for", values: ["Individuals", "Individuals", "Individuals"] },
  { label: "7‑day free trial", values: ["✔", "✔", "✔"] },
  { label: "Price", values: ["US$22.99/mo", "US$19.99/mo", "US$34.97/mo"] },
  { label: "Cloud storage", values: ["100GB", "1TB", "100GB"] },
  {
    label: "Generative credits",
    values: ["25 monthly", "25 monthly", "4,000 monthly"],
  },
  {
    label: "Adobe Express Premium plan",
    values: ["✔", "✖", "✔"],
  },
  {
    label: "Lightroom",
    values: ["✖", "✔", "✖"],
  },
  {
    label: "20+ desktop and mobile apps",
    values: ["✖", "✖", "✔"],
  },
  { label: "20,000+ fonts", values: ["✔", "✔", "✔"] },
  {
    label: "1 million+ free photos, drawings, video clips, audio clips, templates",
    values: ["✔", "✔", "✔"],
  },
  { label: "Tutorials", values: ["✔", "✔", "✔"] },
];

export default function ComparePlans() {
  return (
    <div className="bg-white text-slate-900">
      {/* Hero title */}
      <section className="max-w-5xl mx-auto px-4 pt-12 pb-6 text-center">
        <div className="inline-flex items-center gap-2 mb-4">
          <div className="flex items-center px-4 pb-4">
            <div className="flex items-center gap-2">
              <div className="h-16 w-16 rounded bg-indigo-600 flex items-center justify-center text-2xl font-bold text-white">
                DW
              </div>
            </div>
          </div>
          <span className="text-m font-bold pb-4">DW Studio</span>
        </div>
        <h1 className="text-2xl md:text-4xl font-semibold mb-3">
          Compare DW Studio plans.
        </h1>
        <p className="text-m text-slate-700 max-w-xl mx-auto mb-10">
          Get DW Studio by itself or as part of a multi‑app plan. Choose the
          option that fits your workflow.
        </p>
      </section>

      {/* Sticky plans + table wrapper */}
      <section className="w-full mt-11 mx-auto px-4 pb-16">
        {/* Tabs row with active underline on “Individuals” */}
        <div className="flex justify-center text-sm">
          <div className="inline-flex overflow-hidden ">
            <button className="px-4 py-1 border-b-2 border-slate-900 text-black font-medium text-lg">
              Individuals
            </button>
            <button className="px-4 py-1 hover:text-slate-900 text-lg">
              Students and teachers
            </button>
            <button className="px-4 py-1 hover:text-slate-900 text-lg">
              Business
            </button>
          </div>
        </div>
        <div className="border-b border-double border-slate-700" />

        <div className=" mt-8 border border-slate-300 rounded-xl overflow-hidden bg-white">
          <div className="sticky top-0 z-20 bg-white border-b border-slate-300">
            <div className="grid grid-cols-4">
              <div className="bg-slate-50" />

              {plans.map((plan) => (
                <div
                  key={plan.id}
                  className="border-l border-slate-200 bg-white px-4 pt-4 pb-6"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center px-4 border-r border-slate-300 bg-slate-50">
                      <div className="flex items-center gap-2">
                        <div className="h-9 w-9 rounded bg-indigo-600 flex items-center justify-center text-xs font-bold text-white">
                          DW
                        </div>
                      </div>
                    </div>
                    <div className="text-s font-bold">{plan.label}</div>
                  </div>
                  <h3 className="text-m font-bold mb-1">{plan.name}</h3>
                  <p className="text-xs text-slate-600 mb-3">
                    DW Studio on desktop, web, and mobile with extras tailored
                    for this plan.
                  </p>
                  <p className="text-base font-semibold">{plan.price}</p>
                  <p className="text-[11px] italic font-semibold text-slate-600 mb-3">
                    {plan.priceNote}
                  </p>
                  <div className="flex gap-2">
                    <button className="flex-1 px-3 py-1.5 rounded-full border border-slate-900 text-[11px] font-medium">
                      {plan.ctaPrimary}
                    </button>
                    <button className="flex-1 px-3 py-1.5 rounded-full bg-indigo-600 text-white text-[11px] font-medium">
                      {plan.ctaSecondary}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Feature comparison rows */}
          <div className="text-m">
            {featureRows.map((row, rowIdx) => (
              <div
                key={rowIdx}
                className="grid grid-cols-4 border-t border-slate-300 last:border-b last:rounded-b-xl"
              >
                <div className="bg-slate-50 px-4 py-3 flex items-center">
                  <span className="font-medium text-[14px]">{row.label}</span>
                </div>
                {row.values.map((val, i) => (
                  <div
                    key={i}
                    className="px-4 py-3 border-l border-slate-300 flex items-center justify-center text-[14px]"
                  >
                    {val === "✔" || val === "✖" ? (
                      <span className={val === "✔" ? "" : "text-slate-400"}>
                        {val}
                      </span>
                    ) : (
                      <span className="text-slate-700 text-center">{val}</span>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="pt-6 mb-16 border-b border-double border-slate-700" />

      </section>
      

      {/* FAQ section under table */}
      <section className="max-w-5xl mx-auto px-4 pb-16">
        <h2 className="text-center text-xl md:text-3xl font-bold mb-12">
          Questions? We have answers.
        </h2>
        <div className="border-y font-bold border-slate-400 text-s divide-y divide-slate-400">
          {[
            "How much does DW Studio cost?",
            "Is there a free version of DW Studio?",
            "Can I buy DW Studio outright?",
            "What is a license and how does it work?",
          ].map((q, i) => (
            <details key={i} className="group">
              <summary className="flex items-center justify-between px-4 py-3 cursor-pointer">
                <span>{q}</span>
                <span className="text-xl leading-none group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <div className="px-4 pb-3 text-[11px] text-slate-600">
                Short answer placeholder explaining this aspect of DW Studio
                plans.
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* Footer mega-links (reuse structure similar to Features) */}
      <section className="bg-white border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-12 grid gap-8 md:grid-cols-5 text-xs text-black">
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
    </div>
  );
}
