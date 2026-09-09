'use client';

import { useEffect, useRef, useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

const WHATSAPP_URL =
  'https://wa.me/2348120766716?text=Hi%20I%20would%20like%20to%20know%20more';

export default function ChatBubble() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ type: 'user' | 'bot'; text: string }>>([
    { type: 'bot', text: 'Hi — how can we help you today?' },
  ]);
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  const handleSendMessage = () => {
    if (input.trim() === '') return;

    const text = input.trim();
    setMessages((prev) => [...prev, { type: 'user', text }]);
    setInput('');

    window.setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { type: 'bot', text: 'Thanks for your message. Our team will respond shortly.' },
      ]);
    }, 500);
  };

  return (
    <div className="fixed right-6 bottom-6 z-50">
      {isOpen && (
        <div
          id="vessel-chat-panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="vessel-chat-title"
          className="absolute right-0 bottom-20 flex h-96 w-80 flex-col overflow-hidden rounded-2xl border border-glass-border bg-surface"
        >
          <div className="flex items-center justify-between border-b border-glass-border bg-surface-low px-4 py-3">
            <h2 id="vessel-chat-title" className="font-display font-semibold text-on-surface">
              Chat with us
            </h2>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-on-surface-variant transition-colors hover:bg-glass-hover hover:text-on-surface"
              aria-label="Close chat"
            >
              <X size={20} />
            </button>
          </div>

          <div
            ref={listRef}
            className="flex-1 space-y-3 overflow-y-auto bg-surface-lowest p-4"
            aria-live="polite"
            aria-relevant="additions"
          >
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-xs rounded-lg px-4 py-2 ${
                    msg.type === 'user'
                      ? 'rounded-br-none bg-button text-on-button'
                      : 'rounded-bl-none bg-surface-high text-on-surface'
                  }`}
                >
                  <p className="text-sm">{msg.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-2 border-t border-glass-border bg-surface p-3">
            <label htmlFor="vessel-chat-input" className="sr-only">
              Message
            </label>
            <input
              id="vessel-chat-input"
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type a message..."
              className="min-h-11 flex-1 rounded-lg border border-glass-border bg-surface-low px-3 py-2 text-sm text-on-surface focus:border-surface-tint focus:outline-none focus-visible:ring-2 focus-visible:ring-surface-tint"
            />
            <button
              type="button"
              onClick={handleSendMessage}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-button text-on-button transition-colors hover:brightness-105"
              aria-label="Send message"
            >
              <Send size={18} />
            </button>
          </div>

          <div className="border-t border-glass-border bg-surface-low px-3 py-2">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-3 text-sm font-medium text-white transition-colors hover:bg-emerald-700"
            >
              Continue on WhatsApp
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
        aria-expanded={isOpen}
        aria-controls="vessel-chat-panel"
        className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-button text-on-button transition-transform hover:brightness-105"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
    </div>
  );
}
