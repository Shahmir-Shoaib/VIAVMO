import { useMemo, useState } from 'react';
import { Bot, Send, X } from 'lucide-react';

const knowledgeBase = [
  {
    key: 'company',
    answer: 'VIAVMO is a software engineering and technology company focused on premium software products, AI-enabled systems, cloud infrastructure, mobility platforms, and carefully designed user experiences.',
  },
  {
    key: 'services',
    answer: 'VIAVMO supports web development, mobile apps, UI/UX design, cloud and DevOps, AI solutions, and digital maintenance support.',
  },
  {
    key: 'mobility',
    answer: 'VIAVMO Mobility is a smart transportation product concept that focuses on connected commuting, real-time trip coordination, and sustainable mobility experiences.',
  },
  {
    key: 'process',
    answer: 'The usual process spans discovery, design, development, testing, deployment, and ongoing support.',
  },
];

function getKnowledgeAnswer(message) {
  const lower = message.toLowerCase();
  const match = knowledgeBase.find((item) => lower.includes(item.key));
  return match?.answer ?? 'I can help with company information, services, mobility, technology stack guidance, and delivery process questions.';
}

export default function AIChatWindow({ open, onClose }) {
  const [messages, setMessages] = useState([
    {
      from: 'bot',
      text: 'Hi, I am VIAVMO AI. Ask me about our company, services, technology stack, or VIAVMO Mobility.',
    },
  ]);
  const [input, setInput] = useState('');

  const canRender = useMemo(() => open, [open]);

  if (!canRender) return null;

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage = { from: 'user', text: input.trim() };
    const botReply = { from: 'bot', text: getKnowledgeAnswer(input.trim()) };

    setMessages((current) => [...current, userMessage, botReply]);
    setInput('');
  };

  return (
    <div className="fixed bottom-24 right-5 z-50 w-[360px] overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-2xl">
      <div className="flex items-center justify-between bg-slate-950 px-4 py-3 text-white">
        <div className="flex items-center gap-2">
          <Bot className="h-5 w-5 text-cyan-400" />
          <span className="font-semibold">VIAVMO AI</span>
        </div>
        <button type="button" onClick={onClose} className="rounded-full p-1 hover:bg-white/10">
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="max-h-80 space-y-3 bg-slate-50 p-4">
        {messages.map((message, index) => (
          <div key={`${message.from}-${index}`} className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm ${message.from === 'user' ? 'ml-auto bg-blue-600 text-white' : 'bg-white text-slate-700 shadow-sm'}`}>
            {message.text}
          </div>
        ))}
      </div>

      <div className="flex gap-2 border-t border-slate-200 p-3">
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ask VIAVMO AI"
          className="w-full rounded-full border border-slate-200 px-4 py-2 outline-none"
        />
        <button type="button" onClick={sendMessage} className="rounded-full bg-slate-950 px-4 py-2 text-white">
          <Send className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
