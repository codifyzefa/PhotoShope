// Lightweight local stub for Gemini service used in demo/dev builds.
// Replace this implementation with real API integration when available.

export async function sendMessageToGemini(prompt) {
  // For now return a canned response after a short delay to simulate network latency.
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`(Demo response) I received your message: "${prompt}"`);
    }, 400);
  });
}
