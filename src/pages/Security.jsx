export default function Security() {
return (
<section className="max-w-4xl mx-auto px-4 py-12 text-sm text-slate-200 space-y-3">
<h1 className="text-2xl font-semibold mb-2">Security & Privacy</h1>
<p>
Today DW Studio runs fully in the browser with no real backend, so your images
remain on your device. Future backend services will use encrypted connections and
secure authentication.
</p>
<p>
Planned measures include strong password hashing, secure headers, rate limiting,
and signed URLs for project storage.
</p>
</section>
);
}