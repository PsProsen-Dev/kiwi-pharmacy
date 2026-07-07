import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { 
  Send, 
  Bot, 
  User, 
  RotateCcw, 
  Sparkles, 
  Loader2, 
  ShieldAlert, 
  MessageSquare,
  ChevronRight
} from 'lucide-react';
import PageHeader from '../components/PageHeader';

interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

const SUGGESTED_PROMPTS = [
  "How should I manage oily skin during Siliguri's monsoon?",
  "What is the difference between physical and chemical sunscreen?",
  "How can I soothe sensitive skin and redness?",
  "What active ingredients are best for pore refinement?",
];

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>(() => {
    // Attempt to load from localStorage
    const saved = localStorage.getItem('kiwi_skin_chat');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return parsed.map((m: any) => ({
          ...m,
          timestamp: new Date(m.timestamp)
        }));
      } catch (e) {
        console.error("Failed to parse saved chat history", e);
      }
    }
    // Default greeting message
    return [
      {
        id: 'initial-greeting',
        role: 'model',
        text: "Hi! I am your **Kiwi Skin AI**, trained in skin sciences and dedicated to Siliguri's sub-tropical climate. 🌿\n\nHow can I help you understand active ingredients, set up a gentle routine, or manage your skin barrier health today?",
        timestamp: new Date()
      }
    ];
  });

  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('kiwi_skin_chat', JSON.stringify(messages));
  }, [messages]);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    setInput('');
    setErrorMsg(null);
    setIsLoading(true);

    const userMsg: Message = {
      id: `msg-${Date.now()}-user`,
      role: 'user',
      text: trimmed,
      timestamp: new Date()
    };

    // Append user message immediately
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);

    try {
      // Prepare payload for multi-turn history
      // Map frontend messages to format expected by backend: [{ role: 'user' | 'model', text: string }]
      const payloadMessages = updatedMessages.map(msg => ({
        role: msg.role,
        text: msg.text
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ messages: payloadMessages })
      });

      if (!res.ok) {
        throw new Error("Unable to reach the server. Please try again.");
      }

      const data = await res.json();

      if (data.error) {
        throw new Error(data.error);
      }

      const botMsg: Message = {
        id: `msg-${Date.now()}-bot`,
        role: 'model',
        text: data.reply,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (err: any) {
      console.error("Chat fetch error:", err);
      setErrorMsg(err.message || "An unexpected error occurred while communicating with Kiwi Skin AI.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    if (window.confirm("Are you sure you want to clear your conversation history?")) {
      const resetState: Message[] = [
        {
          id: 'initial-greeting',
          role: 'model',
          text: "Hi! I am your **Kiwi Skin AI**, trained in skin sciences and dedicated to Siliguri's sub-tropical climate. 🌿\n\nHow can I help you understand active ingredients, set up a gentle routine, or manage your skin barrier health today?",
          timestamp: new Date()
        }
      ];
      setMessages(resetState);
      localStorage.removeItem('kiwi_skin_chat');
      setErrorMsg(null);
    }
  };

  // Safe markdown helper for bolding and code blocks
  const renderMessageContent = (text: string) => {
    return text.split('\n').map((line, lineIdx) => {
      // Match markdown bolding: **text**
      const boldRegex = /\*\*(.*?)\*\*/g;
      const parts = [];
      let lastIndex = 0;
      let match;

      while ((match = boldRegex.exec(line)) !== null) {
        // Add text before match
        if (match.index > lastIndex) {
          parts.push(line.substring(lastIndex, match.index));
        }
        // Add bolded text
        parts.push(<strong key={match.index} className="font-bold text-teal-950">{match[1]}</strong>);
        lastIndex = boldRegex.lastIndex;
      }

      if (lastIndex < line.length) {
        parts.push(line.substring(lastIndex));
      }

      return (
        <p key={lineIdx} className={lineIdx > 0 ? "mt-2" : ""}>
          {parts.length > 0 ? parts : line}
        </p>
      );
    });
  };

  return (
    <div className="bg-[#FAF9F6]/30 min-h-screen pb-16">
      <PageHeader 
        id="chat-header"
        category="Interactive Assistant"
        title="Kiwi Skin AI Advisor"
        subtitle="Consult our science-backed digital wellness guide for bespoke skincare advice optimized for sub-tropical climates."
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden flex flex-col h-[650px]">
          
          {/* Header Panel */}
          <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-850">
                <Bot className="h-5 w-5 text-teal-700 animate-pulse" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-teal-950 uppercase tracking-wider">Kiwi Skin AI</h3>
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
                  <span className="text-[10px] font-medium text-slate-500 uppercase tracking-wider font-mono">Ready & Guided</span>
                </div>
              </div>
            </div>

            <button 
              onClick={handleReset}
              className="text-slate-400 hover:text-red-600 transition-colors flex items-center gap-1 text-xs font-semibold uppercase tracking-wider py-1 px-2.5 rounded hover:bg-red-50 border border-transparent hover:border-red-100 cursor-pointer"
              title="Clear entire conversation"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Chat
            </button>
          </div>

          {/* Messages Window */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/30">
            {messages.map((msg, index) => {
              const isBot = msg.role === 'model';
              return (
                <div 
                  key={msg.id} 
                  className={`flex gap-4 ${isBot ? 'justify-start' : 'justify-end'}`}
                >
                  {isBot && (
                    <div className="h-8 w-8 rounded-full bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-700 shrink-0 shadow-3xs">
                      <Bot className="h-4 w-4" />
                    </div>
                  )}

                  <div className={`max-w-[80%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                    isBot 
                      ? 'bg-white border border-slate-200/80 text-slate-700 shadow-3xs' 
                      : 'bg-teal-950 text-white shadow-sm'
                  }`}>
                    {renderMessageContent(msg.text)}
                    
                    <div className={`text-[9px] font-mono mt-2 block ${
                      isBot ? 'text-slate-400' : 'text-teal-300'
                    }`}>
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>

                  {!isBot && (
                    <div className="h-8 w-8 rounded-full bg-teal-800 text-white flex items-center justify-center shrink-0 shadow-3xs font-bold text-xs uppercase">
                      <User className="h-4 w-4" />
                    </div>
                  )}
                </div>
              );
            })}

            {isLoading && (
              <div className="flex gap-4 justify-start">
                <div className="h-8 w-8 rounded-full bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-700 shrink-0">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="bg-white border border-slate-200/80 text-slate-700 rounded-2xl px-5 py-4 flex items-center gap-2 shadow-3xs">
                  <Loader2 className="h-4 w-4 animate-spin text-teal-700" />
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">AI is thinking...</span>
                </div>
              </div>
            )}

            {errorMsg && (
              <div className="bg-red-50 border border-red-100 rounded-xl p-4 flex gap-3 text-red-700 max-w-2xl mx-auto items-start">
                <ShieldAlert className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <p className="font-bold uppercase tracking-wider mb-1">Network Encounter</p>
                  <p>{errorMsg}</p>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Panel */}
          {messages.length === 1 && (
            <div className="px-6 py-3 border-t border-slate-100 bg-white">
              <p className="text-[10px] font-bold text-teal-950 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-lime-600" />
                Common Skin Queries
              </p>
              <div className="grid sm:grid-cols-2 gap-2">
                {SUGGESTED_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => handleSend(prompt)}
                    className="text-left text-xs text-slate-600 border border-slate-200 hover:border-teal-400 hover:text-teal-900 bg-slate-50/50 hover:bg-teal-50/30 p-2.5 rounded-lg transition-all flex items-center justify-between group cursor-pointer"
                  >
                    <span>{prompt}</span>
                    <ChevronRight className="h-3 w-3 text-slate-400 group-hover:text-teal-700 shrink-0 ml-1.5" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Footer Input Bar */}
          <div className="p-4 bg-white border-t border-slate-200">
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(input);
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about skin concerns, humid weather protection, Niacinamide, etc..."
                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs sm:text-sm focus:outline-hidden focus:ring-1 focus:ring-teal-700 focus:bg-white text-slate-800 placeholder-slate-400"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="bg-teal-950 hover:bg-teal-900 disabled:bg-slate-100 disabled:text-slate-400 text-white rounded-xl px-5 py-3 transition-colors flex items-center justify-center shrink-0 cursor-pointer shadow-3xs"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>

        </div>

        {/* Safety Disclaimer */}
        <p className="text-[10px] text-slate-400 text-center mt-4 max-w-2xl mx-auto leading-relaxed font-sans">
          Kiwi Skin AI offers educational perspectives on skincare chemistry and barrier hygiene. It does not replace clinical evaluation or diagnosis. If you suffer from active inflammation or medical dermatosis, consult a registered dermatologist.
        </p>
      </div>
    </div>
  );
}
