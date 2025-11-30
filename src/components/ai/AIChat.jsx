import React from 'react';

// AI feature removed for demo build. This component remains as a placeholder
// so routes referencing it (if any) do not crash. It renders a small notice.
export default function AIChat() {
  return (
    <div className="flex items-center justify-center h-full bg-slate-950 text-slate-400">
      <div className="p-6 text-center">
        <div className="text-2xl mb-2">AI Assistant (Removed)</div>
        <div className="text-sm">The AI chat feature has been removed from this demo build.</div>
      </div>
    </div>
  );
}
