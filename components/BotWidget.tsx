'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Trash2 } from 'lucide-react';
import Image from 'next/image';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const INACTIVITY_MS = 10 * 60 * 1000; // 10 minutos

export default function BotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasWelcomed, setHasWelcomed] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const inactivityTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const clearInactivityTimer = useCallback(() => {
    if (inactivityTimer.current) clearTimeout(inactivityTimer.current);
  }, []);

  const resetInactivityTimer = useCallback(() => {
    clearInactivityTimer();
    if (messages.length > 0) {
      inactivityTimer.current = setTimeout(() => {
        setMessages([]);
        setHasWelcomed(false);
      }, INACTIVITY_MS);
    }
  }, [messages.length, clearInactivityTimer]);

  useEffect(() => {
    resetInactivityTimer();
    return clearInactivityTimer;
  }, [messages, resetInactivityTimer, clearInactivityTimer]);

  // Show welcome message when opening
  useEffect(() => {
    if (isOpen && !hasWelcomed) {
      setHasWelcomed(true);
      const welcomeMsg: Message = {
        id: 'welcome',
        role: 'assistant',
        content:
          '¡Hola, mamá! 💛 Soy ANMI, tu asistente nutricional materno infantil. Estoy aquí para ayudarte con todo lo relacionado a la alimentación de tu bebé, desde el primer día de vida hasta los 2 añitos. ¿En qué puedo apoyarte hoy? 🍼',
      };
      setMessages([welcomeMsg]);
    }
  }, [isOpen, hasWelcomed]);

  // Hide tooltip after 4 seconds
  useEffect(() => {
    const t = setTimeout(() => setShowTooltip(false), 5000);
    return () => clearTimeout(t);
  }, []);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const allMessages = [...messages, userMsg].map((m) => ({
      role: m.role,
      content: m.content,
    }));

    const botMsgId = (Date.now() + 1).toString();
    setMessages((prev) => [
      ...prev,
      { id: botMsgId, role: 'assistant', content: '' },
    ]);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: allMessages }),
      });

      if (!res.ok || !res.body) {
        throw new Error('Network error');
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            if (data === '[DONE]') break;
            try {
              const parsed = JSON.parse(data);
              if (parsed.content) {
                accumulated += parsed.content;
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === botMsgId ? { ...m, content: accumulated } : m
                  )
                );
              }
            } catch {
              // skip parse errors
            }
          }
        }
      }
    } catch {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === botMsgId
            ? {
                ...m,
                content:
                  'Lo siento, tuve un problema al conectarme. Por favor intenta de nuevo. 💛',
              }
            : m
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const clearChat = () => {
    setMessages([]);
    setHasWelcomed(false);
  };

  return (
    <>
      {/* Desktop chat panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 80, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 80, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="fixed bottom-28 right-6 z-50 hidden md:flex flex-col"
            style={{ width: 390, height: 580 }}
          >
            <div className="flex flex-col h-full rounded-2xl overflow-hidden shadow-[0_8px_40px_rgba(255,140,66,0.35)] border border-primary-100">
              {/* Header */}
              <div className="flex items-center gap-3 px-4 py-3"
                style={{ background: 'linear-gradient(135deg, #FF8C42 0%, #E6721D 100%)' }}>
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white/40 bg-white flex-shrink-0">
                  <Image src="/anmi.png" alt="ANMI" width={40} height={40} className="object-cover w-full h-full" />
                </div>
                <div className="flex-1">
                  <p className="text-white font-bold text-sm leading-tight">ANMI</p>
                  <p className="text-white/80 text-xs">Asistente Nutricional Materno Infantil</p>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-green-300 animate-pulse" />
                  <span className="text-white/70 text-xs">En línea</span>
                </div>
                <button
                  onClick={clearChat}
                  title="Limpiar chat"
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                >
                  <Trash2 size={14} />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto chat-scroll p-4 space-y-3 bg-warm-bg">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex items-end gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                  >
                    {msg.role === 'assistant' && (
                      <div className="w-7 h-7 rounded-full flex-shrink-0 overflow-hidden border border-primary-100 bg-white">
                        <Image src="/anmi.png" alt="ANMI" width={28} height={28} className="object-cover w-full h-full" />
                      </div>
                    )}
                    <div
                      className={`max-w-[78%] px-3.5 py-2.5 text-sm leading-relaxed shadow-sm ${
                        msg.role === 'user' ? 'msg-user' : 'msg-bot'
                      }`}
                      style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}
                    >
                      {msg.content === '' && msg.role === 'assistant' ? (
                        <div className="flex items-center gap-1 py-0.5">
                          <div className="typing-dot" />
                          <div className="typing-dot" />
                          <div className="typing-dot" />
                        </div>
                      ) : (
                        msg.content
                      )}
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="px-3 py-3 bg-white border-t border-primary-100">
                <div className="flex items-end gap-2 bg-warm-bg rounded-xl p-2 border-2 border-primary-100 focus-within:border-primary transition-colors">
                  <textarea
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Escribe tu consulta aquí..."
                    rows={1}
                    className="flex-1 bg-transparent resize-none text-sm text-gray-700 placeholder-gray-400 focus:outline-none py-1 leading-5 max-h-24 overflow-y-auto"
                    style={{ scrollbarWidth: 'none' }}
                  />
                  <button
                    onClick={sendMessage}
                    disabled={!input.trim() || isLoading}
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, #FF8C42, #E6721D)' }}
                  >
                    <Send size={15} />
                  </button>
                </div>
                <p className="text-xs text-gray-400 text-center mt-1.5">
                  Chat anónimo · Se borra al cerrar
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile fullscreen chat */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: '100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed inset-0 z-50 flex flex-col md:hidden"
          >
            <div className="flex flex-col h-full" style={{ background: '#FFF9F4' }}>
              {/* Mobile header */}
              <div className="flex items-center gap-3 px-4 py-4 pt-safe"
                style={{ background: 'linear-gradient(135deg, #FF8C42 0%, #E6721D 100%)' }}>
                <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-white/40 bg-white flex-shrink-0">
                  <Image src="/anmi.png" alt="ANMI" width={44} height={44} className="object-cover w-full h-full" />
                </div>
                <div className="flex-1">
                  <p className="text-white font-bold leading-tight">ANMI</p>
                  <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-300 animate-pulse" />
                    <p className="text-white/80 text-xs">En línea</p>
                  </div>
                </div>
                <button
                  onClick={clearChat}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
                >
                  <Trash2 size={16} />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto chat-scroll p-4 space-y-3">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex items-end gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                  >
                    {msg.role === 'assistant' && (
                      <div className="w-8 h-8 rounded-full flex-shrink-0 overflow-hidden border border-primary-100 bg-white">
                        <Image src="/anmi.png" alt="ANMI" width={32} height={32} className="object-cover w-full h-full" />
                      </div>
                    )}
                    <div
                      className={`max-w-[80%] px-4 py-3 text-sm leading-relaxed shadow-sm ${
                        msg.role === 'user' ? 'msg-user' : 'msg-bot'
                      }`}
                      style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}
                    >
                      {msg.content === '' && msg.role === 'assistant' ? (
                        <div className="flex items-center gap-1">
                          <div className="typing-dot" />
                          <div className="typing-dot" />
                          <div className="typing-dot" />
                        </div>
                      ) : (
                        msg.content
                      )}
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="px-4 py-3 pb-safe bg-white border-t border-primary-100">
                <div className="flex items-end gap-2 bg-warm-bg rounded-2xl p-3 border-2 border-primary-100 focus-within:border-primary transition-colors">
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Escribe tu consulta aquí..."
                    rows={1}
                    className="flex-1 bg-transparent resize-none text-sm text-gray-700 placeholder-gray-400 focus:outline-none leading-5 max-h-28 overflow-y-auto"
                    style={{ scrollbarWidth: 'none' }}
                  />
                  <button
                    onClick={sendMessage}
                    disabled={!input.trim() || isLoading}
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white transition-all disabled:opacity-40 flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, #FF8C42, #E6721D)' }}
                  >
                    <Send size={16} />
                  </button>
                </div>
                <p className="text-[11px] text-gray-400 text-center mt-2">
                  Chat anónimo · Se borra al cerrar sesión
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating button */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
        {/* Tooltip */}
        <AnimatePresence>
          {showTooltip && !isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.9 }}
              className="bg-white rounded-xl px-4 py-2.5 shadow-card border border-primary-100 mr-1"
            >
              <p className="text-sm font-medium text-gray-700 whitespace-nowrap">
                💛 ¡Pregúntale a ANMI!
              </p>
              <div className="absolute bottom-3 right-[-6px] w-3 h-3 bg-white border-r border-b border-primary-100 rotate-[-45deg]" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bot button */}
        <motion.button
          onClick={() => {
            setIsOpen((v) => !v);
            setShowTooltip(false);
          }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.93 }}
          className="w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-bot relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #FF8C42 0%, #C45A0A 100%)' }}
          aria-label="Abrir chat con ANMI"
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X size={24} />
              </motion.span>
            ) : (
              <motion.span
                key="open"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex items-center justify-center w-full h-full"
              >
                <Image src="/anmi.png" alt="ANMI" width={48} height={48} className="object-cover rounded-full" />
              </motion.span>
            )}
          </AnimatePresence>
          {/* Pulse ring */}
          {!isOpen && (
            <span className="absolute inset-0 rounded-full border-4 border-primary-300 animate-ping opacity-30" />
          )}
        </motion.button>
      </div>
    </>
  );
}
