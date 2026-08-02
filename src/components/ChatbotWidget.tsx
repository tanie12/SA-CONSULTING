import React, { useState, useRef, useEffect } from 'react';
import { Send, X, Bot, User, PhoneCall } from 'lucide-react';
import { ChatMessage } from '../types';
import { FormattedMessage } from './FormattedMessage';
import { logChatMessage } from '../lib/firebase';

interface ChatbotWidgetProps {
  isOpen: boolean;
  onClose: () => void;
  onToggle: () => void;
}

const INITIAL_SUGGESTIONS = [
  'Bagaimana syarat & perizinan Dapur MBG?',
  'Berapa biaya & modal minimal PT PMA?',
  'Apa bedanya PT Lokal dan CV?',
  'Bagaimana cara mengurus PBG & SLF gedung?',
  'Berapa lama proses KITAS Investor?',
];

export const ChatbotWidget: React.FC<ChatbotWidgetProps> = ({ isOpen, onClose, onToggle }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      sender: 'bot',
      text: 'Halo! Selamat datang di S.A. Consulting 👋 Saya Sinar, Asisten AI Legal yang siap membantu Anda menjawab pertanyaan perizinan usaha, Dapur MBG, PT PMA, PBG/SLF, KITAS, hingga HAKI.\n\nAda yang bisa Sinar bantu hari ini?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestions: INITIAL_SUGGESTIONS,
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputText;
    if (!query.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsLoading(true);

    // Log user chat message to Firebase
    logChatMessage('Guest', query, 'user');

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: query }),
      });

      const data = await response.json();

      const replyText = data.reply || 'Mohon maaf, terjadi kendala sinyal. Silakan coba kembali atau konsultasi via WhatsApp.';
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
      logChatMessage('Sinar Bot', replyText, 'bot');
    } catch (error) {
      const errorText = 'Halo! Sistem AI kami sedang dalam pemeliharaan singkat. Silakan konsultasi langsung via WhatsApp.';
      const errorMsg: ChatMessage = {
        id: `bot-err-${Date.now()}`,
        sender: 'bot',
        text: errorText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
      logChatMessage('Sinar Bot', errorText, 'bot');
    } finally {
      setIsLoading(false);
    }
  };

  const handleWaContact = (topic?: string) => {
    const msg = encodeURIComponent(`Halo S.A. Consulting, saya ingin bertanya lebih lanjut mengenai ${topic || 'perizinan usaha'}.`);
    window.open(`https://wa.me/6281290008892?text=${msg}`, '_blank');
  };

  return (
    <>
      {/* Chat Dialog Box */}
      {isOpen && (
        <div className="fixed bottom-20 right-4 sm:right-6 z-50 w-[92vw] sm:w-[400px] h-[550px] max-h-[78vh] bg-white rounded-3xl shadow-2xl border border-slate-200/90 flex flex-col overflow-hidden animate-fadeIn">
          {/* Header */}
          <div className="bg-[#1B254B] text-white px-5 py-4 flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20 relative">
                <Bot className="w-5 h-5 text-[#FF9F1C]" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#22C55E] border-2 border-[#1B254B] rounded-full" />
              </div>
              <div>
                <h3 className="font-extrabold text-sm tracking-tight text-white flex items-center gap-1.5">
                  <span>Sinar AI Legal Assistant</span>
                </h3>
                <p className="text-[10px] text-slate-300">Respon Otomatis 24/7 • PT. Sinergi Anugrah Nusantara</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-800/80 rounded-full transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div className="flex items-start gap-2 max-w-[88%]">
                  {msg.sender === 'bot' && (
                    <div className="w-7 h-7 rounded-full bg-[#1B254B] flex items-center justify-center text-white text-xs font-bold shrink-0 mt-1">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                  )}
                  <div
                    className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#F95716] text-white rounded-br-none shadow-sm font-medium'
                        : 'bg-white text-slate-800 border border-slate-200/80 rounded-bl-none shadow-xs'
                    }`}
                  >
                    <FormattedMessage text={msg.text} />
                  </div>
                </div>
                <span className="text-[10px] text-slate-400 mt-1 px-1">{msg.timestamp}</span>

                {msg.suggestions && msg.suggestions.length > 0 && (
                  <div className="mt-3 space-y-1.5 w-full pl-9">
                    <p className="text-[11px] font-bold text-slate-500">Rekomendasi Pertanyaan:</p>
                    <div className="flex flex-col gap-1.5">
                      {msg.suggestions.map((sug, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSendMessage(sug)}
                          className="text-left text-xs bg-white hover:bg-orange-50 text-[#1B254B] border border-slate-200 font-medium px-3 py-2 rounded-xl transition-colors cursor-pointer shadow-2xs"
                        >
                          💡 {sug}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex items-center gap-2 text-slate-500 text-xs pl-2">
                <Bot className="w-4 h-4 animate-spin text-[#F95716]" />
                <span className="font-semibold text-slate-700">Sinar AI sedang mengetik jawaban...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick WA Bar */}
          <div className="bg-slate-100 px-4 py-2 border-t border-slate-200 flex items-center justify-between text-xs text-slate-700 font-semibold">
            <span>Butuh bantuan konsultan manusia?</span>
            <button
              onClick={() => handleWaContact('Konsultasi via AI Chat')}
              className="flex items-center gap-1 text-[#F95716] font-bold hover:underline cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Hubungi WA</span>
            </button>
          </div>

          {/* Input Box */}
          <div className="p-3 bg-white border-t border-slate-200">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ketik pertanyaan perizinan..."
                className="flex-1 bg-slate-100 focus:bg-white text-slate-800 text-xs px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#F95716]"
              />
              <button
                type="submit"
                disabled={!inputText.trim() || isLoading}
                className="w-10 h-10 bg-[#F95716] hover:bg-[#e04808] disabled:opacity-50 text-white rounded-2xl flex items-center justify-center shadow-md transition-all cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
