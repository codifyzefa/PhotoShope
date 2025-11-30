import { useState } from "react";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    type: "student",
    subject: "",
    message: "",
    budget: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you can later connect to real backend / Email API
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="bg-white text-slate-900">
      {/* Top hero section */}
      <section className="w-full bg-white pt-10 pb-16">
        <div className="max-w-6xl mx-auto px-4 md:px-0 flex flex-col md:flex-row gap-10 items-center">
          {/* Left text block */}
          <div className="flex-1 space-y-4 max-w-xl">
            <div className="flex items-center gap-2 text-sm">
              <div className="h-10 w-10 rounded bg-indigo-600 flex items-center justify-center text-xs font-bold text-white">
                DW
              </div>
              <span className="font-bold text-lg">DW Studio</span>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold leading-tight">
              Let&apos;s talk about your DW Studio project.
            </h1>

            <p className="text-m text-slate-700 font-medium">
              Have questions about features, backend integration, or using DW
              Studio as your semester project? Reach out and we&apos;ll help you
              plan the right setup for students, teams, or small businesses.
            </p>

            <div className="flex flex-wrap gap-4 text-xs text-slate-600">
              <div className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200">
                Educational projects
              </div>
              <div className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200">
                Backend & deployment
              </div>
              <div className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200">
                Pricing & plans
              </div>
            </div>
          </div>

          {/* Right contact summary card */}
          <div className="flex-1 max-w-md w-full">
            <div className="bg-slate-900 text-white rounded-2xl p-6 space-y-4 shadow-lg relative overflow-hidden">
              <div className="absolute inset-0 opacity-20 bg-gradient-to-tr from-[#0f5cff] via-[#1e9bff] to-[#ffa4eb]" />
              <div className="relative space-y-4">
                <p className="text-sm font-semibold tracking-wide uppercase">
                  Get in touch
                </p>
                <h2 className="text-2xl font-semibold">
                  Students, teachers, and teams welcome.
                </h2>
                <p className="text-xs text-slate-200">
                  Expect a friendly reply focused on your project goals. Tell us
                  what you&apos;re building and how DW Studio fits in — we&apos;ll
                  help you figure out the rest.
                </p>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="bg-black/30 rounded-xl p-3 border border-white/10">
                    <p className="font-semibold mb-1">Support</p>
                    <p className="text-[11px] text-slate-200">
                      Ask about bugs, features, and editor behavior.
                    </p>
                  </div>
                  <div className="bg-black/30 rounded-xl p-3 border border-white/10">
                    <p className="font-semibold mb-1">Project advice</p>
                    <p className="text-[11px] text-slate-200">
                      Get guidance on backend, storage, and deployment.
                    </p>
                  </div>
                </div>
                <p className="text-[11px] text-slate-300">
                  Response time is typically{" "}
                  <span className="font-semibold">1–2 business days</span>
                  {"  "}for educational projects.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main contact form section */}
      <section className="w-full bg-slate-100 py-14">
        <div className="max-w-6xl mx-auto px-4 md:px-0 grid gap-10 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1.1fr)] items-start">
          {/* Form card */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8 space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-1">Send us a message.</h2>
              <p className="text-sm text-slate-600">
                Tell us who you are and what you&apos;re building with DW
                Studio. The more details you share, the better we can help.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name + Email */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="text-sm space-y-1">
                  <label className="font-semibold block" htmlFor="name">
                    Full name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
                    placeholder="Enter your name"
                  />
                </div>
                <div className="text-sm space-y-1">
                  <label className="font-semibold block" htmlFor="email">
                    Email address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
                    placeholder="you@example.edu"
                  />
                </div>
              </div>

              {/* Type of user */}
              <div className="text-sm space-y-2">
                <p className="font-semibold">I&apos;m contacting you as a:</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { value: "student", label: "Student" },
                    { value: "teacher", label: "Teacher" },
                    { value: "small-business", label: "Small business" },
                    { value: "team", label: "Team / club" },
                  ].map((option) => (
                    <button
                      type="button"
                      key={option.value}
                      onClick={() =>
                        handleChange({
                          target: { name: "type", value: option.value },
                        })
                      }
                      className={`px-3 py-1.5 rounded-full border text-xs font-medium transition ${
                        formState.type === option.value
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Subject */}
              <div className="text-sm space-y-1">
                <label className="font-semibold block" htmlFor="subject">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={formState.subject}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
                  placeholder="e.g. Using DW Studio for my Photoshop-style project"
                />
              </div>

              {/* Budget / plan interest */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="text-sm space-y-1">
                  <label className="font-semibold block" htmlFor="budget">
                    Project size / budget (optional)
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formState.budget}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
                  >
                    <option value="">Select...</option>
                    <option value="personal">
                      Personal / student project
                    </option>
                    <option value="small-team">
                      Small team or startup
                    </option>
                    <option value="institution">
                      Institution / organization
                    </option>
                  </select>
                </div>
                <div className="text-xs text-slate-600 flex items-center">
                  <p>
                    This doesn&apos;t lock you into a contract. It just helps us
                    recommend the right{" "}
                    <span className="font-semibold">DW Studio plan</span> and
                    deployment path.
                  </p>
                </div>
              </div>

              {/* Message */}
              <div className="text-sm space-y-1">
                <label className="font-semibold block" htmlFor="message">
                  Project details / message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formState.message}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 resize-none"
                  placeholder="Describe what you’re building, who will use DW Studio, and any technical questions you have."
                />
              </div>

              {/* Consent / checkbox */}
              <div className="flex items-start gap-2 text-xs text-slate-600">
                <input
                  id="consent"
                  type="checkbox"
                  required
                  className="mt-0.5 h-3.5 w-3.5 rounded border-slate-400 text-indigo-600"
                />
                <label htmlFor="consent">
                  I agree that my message may be used to contact me with
                  information about DW Studio features, educational use, and
                  deployment options.
                </label>
              </div>

              {/* Submit + status */}
              <div className="flex items-center gap-4">
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-indigo-600 hover:bg-indigo-500 text-sm font-semibold text-white"
                >
                  Send message
                </button>
                {submitted && (
                  <span className="text-xs text-green-600">
                    Thanks! Your message has been sent. We&apos;ll get back to
                    you soon.
                  </span>
                )}
              </div>
            </form>
          </div>

          {/* Side info / quick contact */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              <h3 className="text-sm font-semibold text-slate-900">
                Prefer email or chat?
              </h3>
              <p className="text-xs text-slate-600 mb-3">
                You can also reach us using the channels below, especially if
                you need quick help with a lab, demo, or class presentation.
              </p>

              <div className="space-y-3 text-xs">
                <div className="flex items-start gap-3">
                  <div className="h-7 w-7 rounded-full bg-slate-900 flex items-center justify-center text-[10px] text-white">
                    DW
                  </div>
                  <div>
                    <p className="font-semibold">Support email</p>
                    <p className="text-slate-600">support@dwstudio.fake</p>
                    <p className="text-[11px] text-slate-500">
                      Best for bug reports, UI issues, and usage questions.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-7 w-7 rounded-full bg-indigo-600 flex items-center justify-center text-[10px] text-white">
                    ?
                  </div>
                  <div>
                    <p className="font-semibold">Project consulting</p>
                    <p className="text-slate-600">projects@dwstudio.fake</p>
                    <p className="text-[11px] text-slate-500">
                      For backend, storage, or deployment architecture.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-7 w-7 rounded-full bg-[#ffa4eb] flex items-center justify-center text-[10px] text-black">
                    EDU
                  </div>
                  <div>
                    <p className="font-semibold">Education and labs</p>
                    <p className="text-slate-600">edu@dwstudio.fake</p>
                    <p className="text-[11px] text-slate-500">
                      For teachers, clubs, and lab coordinators.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 mt-3 text-[11px] text-slate-500">
                Tip: Include your{" "}
                <span className="font-semibold">institution name</span> and
                project deadline if you&apos;re working on a semester project.
              </div>
            </div>

            {/* Small gradient card like membership section */}
            <div className="relative rounded-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#1e9bff] via-[#0f5cff] to-[#0e4ee0]" />
              <div className="relative p-5 text-white space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wide">
                  Instant answers
                </p>
                <p className="text-sm font-semibold">
                  Need a quick pricing overview?
                </p>
                <p className="text-[11px] text-slate-100">
                  Use the &quot;Compare DW Studio plans&quot; button on the
                  pricing page to see which plan matches your stack — editor
                  only, or editor + backend + storage.
                </p>
                <button className="mt-2 px-4 py-1.5 rounded-full bg-white text-[11px] font-semibold text-slate-900">
                  View DW Studio plans
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ style section (same feel as landing) */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-semibold text-center mb-8">
          Contact & support FAQs.
        </h2>
        <div className="divide-y divide-slate-200 border border-double border-x-0 border-slate-200">
          {[
            "How fast do you reply to messages?",
            "Can I contact you before building the backend?",
            "Do you support student discounts?",
            "Can teachers use DW Studio in their classes?",
            "Do you help with deployment and hosting questions?",
            "Is there a way to report bugs or request features?",
          ].map((q, idx) => (
            <details key={idx} className="group">
              <summary className="flex items-center justify-between px-4 py-3 text-sm cursor-pointer">
                <span>{q}</span>
                <span className="text-xl leading-none group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <div className="px-4 pb-3 text-xs text-slate-600">
                Placeholder answer text. You can add real support details,
                response times, and links to docs or ticket systems here for
                your project documentation.
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* Final CTA similar to footer CTA on landing */}
      <section className="bg-slate-900 text-white py-16">
        <div className="w-full mx-auto px-4 space-y-10 max-w-4xl text-center">
          <div className="space-y-3">
            <div className="h-8 w-8 rounded bg-blue-600 mx-auto flex items-center justify-center text-xs font-bold">
              DW
            </div>
            <h2 className="text-2xl font-semibold">
              Ready to bring DW Studio into your next project?
            </h2>
            <p className="text-sm text-slate-300">
              Start with a simple front-end editor for your semester work, then
              connect it to real backend services, storage, and AI tools over
              time. Contact us now and we&apos;ll help you map out the path.
            </p>
            <div className="flex justify-center gap-4 mt-4">
              <button className="px-5 py-2 rounded-full bg-white text-slate-900 text-sm font-medium">
                Send a message
              </button>
              <button className="px-5 py-2 rounded-full bg-indigo-600 text-sm font-medium">
                View DW Studio plans
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
