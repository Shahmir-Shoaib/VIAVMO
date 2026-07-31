import { MessageCircle } from 'lucide-react';

export default function AIChatButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Open VIAVMO AI assistant"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-slate-950 text-white shadow-xl transition hover:scale-105"
    >
      <MessageCircle className="h-6 w-6" />
    </button>
  );
}
