export default function About() {
return (
<section className="max-w-4xl mx-auto px-4 py-12 space-y-4 text-sm text-slate-200">
<h1 className="text-2xl font-semibold mb-2">About DW Studio</h1>
<p>
DW Studio is a browser‑first Photoshop‑style editor built as a semester project
using React, Vite, and Tailwind CSS. It focuses on layers, tools, and adjustment
filters similar to professional editors.
</p>
<p>
The frontend is designed to be backend‑ready, so authentication, cloud saves, and
collaboration can be added later without changing the main UI.
</p>
</section>
);
}