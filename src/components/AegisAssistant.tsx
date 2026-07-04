/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, Mic, Send, MessageCircle, Volume2, Shield, User, HelpCircle, 
  Info, X, ArrowLeft, MoreVertical, Smile, Paperclip 
} from 'lucide-react';
import { GuardianPersona } from '../types';

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  time: string;
}

interface AegisAssistantProps {
  persona: GuardianPersona;
  setPersona: (p: GuardianPersona) => void;
  activeRouteId: string;
  onNavigateToTab: (tab: string) => void;
}

function FormattedMessage({ text }: { text: string }) {
  if (!text) return null;

  // Split by markdown code blocks if any
  const parts = text.split(/(```[\s\S]*?```)/g);

  return (
    <div className="space-y-2 whitespace-pre-wrap">
      {parts.map((part, index) => {
        if (part.startsWith('```') && part.endsWith('```')) {
          const lines = part.slice(3, -3).trim().split('\n');
          const firstLine = lines[0];
          const hasLang = /^[a-zA-Z0-9_-]+$/.test(firstLine);
          const lang = hasLang ? firstLine : '';
          const code = hasLang ? lines.slice(1).join('\n') : lines.join('\n');

          return (
            <div key={index} className="my-2 border border-white/10 rounded-xl overflow-hidden bg-black/40 font-mono text-[10px] leading-relaxed">
              {lang && (
                <div className="bg-white/5 px-3 py-1 border-b border-white/10 text-zinc-400 flex justify-between items-center text-[8px] tracking-wider uppercase font-bold">
                  <span>{lang}</span>
                </div>
              )}
              <pre className="p-3 overflow-x-auto text-yellow-100/90 text-left select-text">{code}</pre>
            </div>
          );
        }

        // For non-code segments, parse list items and paragraphs
        const lines = part.split('\n');
        return (
          <div key={index} className="space-y-1">
            {lines.map((line, lineIdx) => {
              const trimmed = line.trim();
              if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
                return (
                  <div key={lineIdx} className="flex items-start gap-1.5 pl-2 text-left">
                    <span className="text-[#E9C400] text-[10px] mt-1 shrink-0">•</span>
                    <span className="text-zinc-100">{trimmed.substring(2)}</span>
                  </div>
                );
              }
              if (/^\d+\.\s/.test(trimmed)) {
                const dotIdx = trimmed.indexOf('.');
                const num = trimmed.substring(0, dotIdx);
                const content = trimmed.substring(dotIdx + 1).trim();
                return (
                  <div key={lineIdx} className="flex items-start gap-1.5 pl-2 text-left">
                    <span className="text-[#E9C400] text-[10px] font-mono font-bold shrink-0">{num}.</span>
                    <span className="text-zinc-100">{content}</span>
                  </div>
                );
              }
              return (
                <p key={lineIdx} className="min-h-[4px] text-zinc-100 text-left">
                  {line}
                </p>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

export default function AegisAssistant({
  persona,
  setPersona,
  activeRouteId,
  onNavigateToTab,
}: AegisAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init-1',
      sender: 'assistant',
      text: "Welcome back. I am Nova, your personal safety companion. Where are you traveling tonight, or do you have any safety concerns?",
      time: 'Just now',
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [waveformBars, setWaveformBars] = useState<number[]>([4, 10, 6, 12, 5, 8, 4]);
  const [chatProvider, setChatProvider] = useState<'gemini' | 'fallback' | 'fallback-simulator' | null>(null);
  const [showApiGuide, setShowApiGuide] = useState(false);

  // Document uploading & emoji support states
  const [attachedFile, setAttachedFile] = useState<{ name: string; size: string; type: string } | null>(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const chatContainerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const textInputRef = useRef<HTMLInputElement | null>(null);

  // Auto scroll
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isThinking]);

  // Simulate microphone levels during listening
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isListening) {
      interval = setInterval(() => {
        setWaveformBars(Array.from({ length: 9 }, () => Math.floor(Math.random() * 16 + 4)));
      }, 100);
    } else {
      setWaveformBars([4, 10, 6, 12, 5, 8, 4]);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isListening]);

  // Trigger Gemini API Server-Side Call
  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() && !attachedFile) return;
    
    let finalMessageText = textToSend;
    if (attachedFile) {
      finalMessageText = `${textToSend.trim() ? textToSend + '\n\n' : ''}📎 Attached Document: ${attachedFile.name} (${attachedFile.size})`;
    }
    
    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: finalMessageText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setAttachedFile(null); // Clear active attachment
    setIsThinking(true);

    try {
      // Fetch response from server-side Gemini endpoint
      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: finalMessageText,
          history: messages.slice(-6).map(m => ({ sender: m.sender, text: m.text })), // Send last 6 messages as context
          persona,
        }),
      });

      if (!response.ok) {
        throw new Error('API server-side error');
      }

      const data = await response.json();
      
      if (data.provider) {
        setChatProvider(data.provider);
      }

      const assistantMsg: Message = {
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        text: data.text || "I am here keeping watch. Let's proceed safely.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (error) {
      console.error('Failed to chat with Gemini:', error);
      setChatProvider('fallback');
      
      // Fallback
      const assistantMsg: Message = {
        id: `msg-fail-${Date.now()}`,
        sender: 'assistant',
        text: "I am here keeping watch and ready to assist. Please let me know if anything changes.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } finally {
      setIsThinking(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const sizeStr = file.size > 1024 * 1024 
        ? `${(file.size / (1024 * 1024)).toFixed(1)} MB` 
        : `${(file.size / 1024).toFixed(1)} KB`;
      setAttachedFile({
        name: file.name,
        size: sizeStr,
        type: file.type
      });
      // Reset input value to allow uploading the same file again if desired
      e.target.value = '';
    }
  };

  const handleAddEmoji = (emoji: string) => {
    setInputValue(prev => prev + emoji);
    // Return focus to the message input field
    setTimeout(() => {
      textInputRef.current?.focus();
    }, 50);
  };

  const toggleMicListening = () => {
    if (isListening) {
      setIsListening(false);
      // Trigger random safety query on microphone finish
      const queries = [
        "Is my commute home safe?",
        "Help me review alternate routes",
        "Generate a de-escalation call",
        "I feel unsafe right now"
      ];
      const selected = queries[Math.floor(Math.random() * queries.length)];
      handleSendMessage(selected);
    } else {
      setIsListening(true);
    }
  };

  const quickPrompts = [
    { text: 'I feel unsafe', action: () => handleSendMessage('I feel unsafe right now, what should I do?') },
    { text: 'Suggest safe place', action: () => handleSendMessage('Is there any safe patrolled area near MG Road?') },
    { text: 'Analyze route', action: () => handleSendMessage('Can you analyze the security status of my active route?') },
    { text: 'Fake Call', action: () => handleSendMessage('Generate a fake call for me to exit this conversation') }
  ];

  return (
    <div className="flex-1 flex flex-col justify-between font-sans text-white h-full select-none overflow-hidden relative bg-[#090A0E]">
      
      {/* WhatsApp/Complaint Center Style Premium Header */}
      <div className="bg-[#101216] border-b border-white/[0.04] px-4 py-3 flex items-center justify-between relative z-20 shadow-md">
        <div className="flex items-center gap-3">
          {/* Arrow Left Back button */}
          <button 
            onClick={() => onNavigateToTab('home')}
            className="w-8 h-8 rounded-full hover:bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white transition-all cursor-pointer active:scale-95"
          >
            <ArrowLeft size={18} />
          </button>
          
          {/* Chat Title and Subtitle Status */}
          <div className="flex flex-col text-left">
            <span className="text-sm font-bold text-white tracking-wide">Complaint Center</span>
            <span className="text-[10px] text-green-400 font-semibold flex items-center gap-1 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              Online
            </span>
          </div>
        </div>

        {/* More Options Menu / Persona Selector dropdown */}
        <div className="flex items-center gap-1">
          {/* Persona quick indicator */}
          <span className="text-[8px] font-mono tracking-wider bg-[#E9C400]/10 border border-[#E9C400]/25 text-[#E9C400] font-black uppercase px-2 py-0.5 rounded-full">
            {persona}
          </span>
          
          <div className="relative group">
            <button className="w-8 h-8 rounded-full hover:bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white transition-all cursor-pointer">
              <MoreVertical size={18} />
            </button>
            
            {/* Interactive dropdown menu inside the three dots */}
            <div className="absolute right-0 top-8 w-36 bg-[#16181F] border border-white/[0.08] rounded-xl shadow-2xl py-1.5 hidden group-hover:block hover:block z-30 font-sans text-[10px] text-left">
              <div className="px-3 py-1 text-zinc-500 font-bold uppercase border-b border-white/[0.04] mb-1.5 text-[8px] tracking-wider font-mono">
                Guardian Mode
              </div>
              {(['Protective', 'Calm', 'Emergency'] as GuardianPersona[]).map((p) => (
                <button
                  key={p}
                  onClick={() => setPersona(p)}
                  className={`w-full px-3 py-1.5 text-left transition-colors flex items-center justify-between ${
                    persona === p 
                      ? 'text-[#E9C400] bg-white/5 font-bold' 
                      : 'text-zinc-300 hover:bg-white/[0.02] hover:text-white'
                  }`}
                >
                  <span>{p}</span>
                  {persona === p && <span className="w-1.5 h-1.5 rounded-full bg-[#E9C400]" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Message History Terminal with customized bubbles */}
      <div 
        ref={chatContainerRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-zinc-800/40 bg-[#090A0F]"
      >
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex items-end gap-2.5 max-w-[85%] ${
                msg.sender === 'user' ? 'ml-auto justify-end' : 'mr-auto justify-start'
              }`}
            >
              {/* Avatar shown for assistant messages */}
              {msg.sender === 'assistant' && (
                <div className="w-7 h-7 rounded-full border border-purple-500/30 overflow-hidden flex-shrink-0 relative shadow-md bg-[#1F222A] self-start mt-0.5">
                  <img 
                    src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=120&h=120" 
                    alt="Guardian" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-0 right-0 w-1.5 h-1.5 bg-green-500 border border-[#090A0F] rounded-full" />
                </div>
              )}

              {/* Chat Bubble container */}
              <div className={`p-3.5 px-4 rounded-[20px] text-[12px] leading-relaxed text-left relative shadow-lg ${
                msg.sender === 'user'
                  ? 'bg-[#034C3C] border border-teal-500/10 text-white rounded-tr-none shadow-[0_4px_12px_rgba(3,76,60,0.1)]'
                  : 'bg-[#1F222A] border border-white/[0.03] text-zinc-100 rounded-tl-none'
              }`}>
                {/* User message includes a mini circular lock safety badge inside on the right */}
                {msg.sender === 'user' ? (
                  <div className="flex items-start gap-3">
                    <div className="flex-1 pr-2">
                      <FormattedMessage text={msg.text} />
                    </div>
                    <div className="w-5 h-5 rounded-full bg-teal-400/20 border border-teal-400/30 flex items-center justify-center text-teal-300 shrink-0 mt-0.5 shadow-sm">
                      <Shield size={10} className="fill-teal-300" />
                    </div>
                  </div>
                ) : (
                  <FormattedMessage text={msg.text} />
                )}

                {/* Micro time container matching standard WhatsApp stamp style */}
                <span className="block text-[8px] text-zinc-400/50 font-mono mt-1 text-right select-none">
                  {msg.time}
                </span>
              </div>
            </motion.div>
          ))}

          {/* Thinking status bubble with avatar */}
          {isThinking && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-end gap-2.5 mr-auto max-w-[85%] justify-start"
            >
              <div className="w-7 h-7 rounded-full border border-purple-500/30 overflow-hidden flex-shrink-0 relative bg-[#1F222A] self-start mt-0.5">
                <img 
                  src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=120&h=120" 
                  alt="Guardian" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-3 bg-[#1F222A] border border-white/[0.03] rounded-[20px] rounded-tl-none text-xs text-gray-400 flex items-center gap-1.5 shadow-md">
                <span className="w-1.5 h-1.5 bg-[#E9C400] rounded-full animate-bounce" />
                <span className="w-1.5 h-1.5 bg-[#E9C400] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                <span className="w-1.5 h-1.5 bg-[#E9C400] rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Simulator Warning Banner */}
      {(chatProvider === 'fallback' || chatProvider === 'fallback-simulator') && (
        <div className="mx-4 mb-2 p-2.5 bg-[#E9C400]/5 border border-[#E9C400]/20 rounded-xl text-left flex items-start gap-2.5 backdrop-blur-md">
          <Sparkles size={14} className="text-[#E9C400] shrink-0 mt-0.5 animate-pulse" />
          <div className="flex-1">
            <p className="text-[9px] font-bold text-white uppercase tracking-wider">Nova Simulator Active</p>
            <p className="text-[8px] text-zinc-400 leading-tight mt-0.5">Nova is replying with local safety presets. Setup your real Gemini API Key to unleash unlimited general knowledge and conversational intelligence.</p>
          </div>
          <button 
            onClick={() => setShowApiGuide(true)} 
            className="px-2 py-0.5 bg-[#E9C400] hover:bg-[#E9C400]/80 text-[8px] font-bold font-mono tracking-wider uppercase rounded text-[#09090F] cursor-pointer transition-all active:scale-95"
          >
            Setup
          </button>
        </div>
      )}

      {/* Quick stress action prompts */}
      <div className="px-4 py-1 flex gap-1.5 overflow-x-auto scrollbar-none select-none">
        {quickPrompts.map((q, i) => (
          <button
            key={i}
            onClick={q.action}
            className="whitespace-nowrap px-3 py-1.5 bg-white/[0.02] hover:bg-white/[0.05] border border-white/10 rounded-xl text-[10px] text-zinc-300 font-medium transition-all active:scale-95 cursor-pointer"
          >
            {q.text}
          </button>
        ))}
      </div>

      {/* Bottom controls & typing core replicating standard WhatsApp styles */}
      <div className="bg-[#0B0C10] border-t border-white/[0.03] p-4 flex flex-col gap-2 z-10 relative">
        
        {/* Attachment preview bar if any file is attached */}
        {attachedFile && (
          <div className="mb-1 p-2 bg-purple-500/10 border border-purple-500/25 rounded-xl flex items-center justify-between text-left">
            <div className="flex items-center gap-2">
              <Paperclip size={14} className="text-[#00E5FF]" />
              <div className="min-w-0">
                <p className="text-[10px] font-medium text-white truncate max-w-[180px]">{attachedFile.name}</p>
                <p className="text-[8px] text-zinc-400 font-mono">{attachedFile.size}</p>
              </div>
            </div>
            <button 
              onClick={() => setAttachedFile(null)}
              className="w-5 h-5 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer"
            >
              <X size={10} />
            </button>
          </div>
        )}

        {/* Floating Emoji Picker */}
        <AnimatePresence>
          {showEmojiPicker && (
            <motion.div 
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute bottom-20 right-14 bg-[#161821]/95 border border-purple-500/20 rounded-2xl p-2.5 shadow-[0_12px_30px_rgba(0,0,0,0.5)] flex flex-wrap gap-1.5 w-[200px] z-50 backdrop-blur-md"
            >
              {['🛡️', '🚨', '🆘', '📍', '💬', '❤️', '👍', '😊', '👋', '🚶‍♀️', '📱', '⚠️', '🔍', '🚔', '🤝', '🔒'].map((emoji) => (
                <button
                  key={emoji}
                  onClick={() => {
                    handleAddEmoji(emoji);
                    setShowEmojiPicker(false);
                  }}
                  type="button"
                  className="text-sm hover:bg-white/10 p-1 rounded-lg cursor-pointer transition-all active:scale-90"
                >
                  {emoji}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hidden File Input Element */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          id="assistant-document-picker"
        />

        {/* If listening: show pulsing voice wave HUD */}
        {isListening ? (
          <div className="flex items-center justify-between bg-red-950/20 border border-red-500/25 rounded-2xl p-3 animate-pulse">
            <span className="text-[10px] font-mono text-red-400 font-bold uppercase tracking-widest flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
              VOICE ACTIVE
            </span>
            <div className="flex gap-1 items-center h-4">
              {waveformBars.map((h, i) => (
                <div 
                  key={i} 
                  className="w-0.5 bg-red-500 rounded-full" 
                  style={{ height: `${h}px` }}
                />
              ))}
            </div>
            <button
              onClick={toggleMicListening}
              className="px-3 py-1 bg-red-600 hover:bg-red-500 text-white font-display text-[10px] font-bold rounded-lg uppercase tracking-wider cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2.5">
            
            {/* Pill-shaped text input bar */}
            <div className="flex-1 bg-[#171921] border border-white/[0.04] rounded-full px-4 py-1.5 flex items-center shadow-inner relative">
              <input
                ref={textInputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputValue)}
                placeholder={attachedFile ? "Add a caption..." : "Type a message..."}
                className="flex-1 bg-transparent border-none text-xs text-white focus:outline-none placeholder-zinc-500 py-1.5 text-left"
              />
              
              {/* Sticker/Emoji & Paperclip icons */}
              <div className="flex items-center gap-3 text-zinc-400 pl-2">
                <button 
                  onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                  className={`hover:text-white transition-colors cursor-pointer active:scale-95 ${showEmojiPicker ? 'text-[#00E5FF]' : ''}`}
                >
                  <Smile size={18} />
                </button>
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className={`hover:text-white transition-colors cursor-pointer active:scale-95 ${attachedFile ? 'text-[#00E5FF]' : ''}`}
                >
                  <Paperclip size={16} />
                </button>
              </div>
            </div>
 
            {/* Separate Circular Mic or Send button on the right */}
            <button
              onClick={() => {
                if (inputValue.trim() || attachedFile) {
                  handleSendMessage(inputValue);
                } else {
                  toggleMicListening();
                }
              }}
              className="w-10 h-10 rounded-full bg-[#1E5AF1] hover:bg-[#1E5AF1]/90 flex items-center justify-center text-white shadow-lg transition-all active:scale-90 shrink-0 cursor-pointer"
            >
              {inputValue.trim() || attachedFile ? (
                <Send size={16} />
              ) : (
                <Mic size={16} />
              )}
            </button>
 
          </div>
        )}

        <div className="text-center mt-1">
          <p className="text-[9px] text-zinc-600 leading-none font-mono">
            Powered by Google Gemini
          </p>
        </div>
      </div>

      {/* Setup Gemini API Key Modal Overlay */}
      <AnimatePresence>
        {showApiGuide && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 bg-[#060309]/95 backdrop-blur-md p-5 flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-center pb-4 border-b border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <Sparkles size={16} className="text-[#E9C400] animate-pulse" />
                  <span className="text-xs font-mono tracking-wider uppercase font-bold text-white">Gemini API Activation</span>
                </div>
                <button 
                  onClick={() => setShowApiGuide(false)}
                  className="w-6 h-6 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer transition-all"
                >
                  <X size={12} />
                </button>
              </div>

              <div className="mt-5 space-y-4 text-left overflow-y-auto max-h-[380px] pr-1 scrollbar-thin">
                <p className="text-[11px] text-zinc-300 leading-relaxed">
                  Activating the Gemini API links Nova directly with Google's advanced models, enabling deep reasoning, coding assistance, math solving, and real-time knowledge.
                </p>

                <div className="bg-white/[0.02] border border-white/[0.05] p-3 rounded-xl space-y-2 font-sans">
                  <p className="text-[10px] font-bold text-[#E9C400] uppercase tracking-wider">How to configure:</p>
                  <ol className="list-decimal list-inside space-y-2 text-[10px] text-zinc-400 leading-relaxed">
                    <li>Open the workspace <strong className="text-white">Settings</strong> (⚙️ gear icon in top-right of the screen).</li>
                    <li>Navigate to the <strong className="text-white">Secrets</strong> tab in the Settings panel.</li>
                    <li>Create a new secret key named: <code className="text-[#E9C400] font-mono bg-white/5 px-1 py-0.5 rounded text-[9px]">GEMINI_API_KEY</code></li>
                    <li>Paste your Gemini API key in the value input and click <strong className="text-white">Save Secret</strong>.</li>
                    <li>The system will automatically recognize the key on the next chat turn!</li>
                  </ol>
                </div>

                <div className="bg-blue-500/5 border border-blue-500/10 p-3 rounded-xl text-left">
                  <p className="text-[9px] font-bold text-blue-400 uppercase tracking-wider flex items-center gap-1">
                    <Info size={11} /> Key Security Check
                  </p>
                  <p className="text-[8px] text-zinc-400 leading-relaxed mt-1">
                    Your API Key is kept 100% secure. It is strictly executed server-side in the private cloud container and is never sent to the browser or made public.
                  </p>
                </div>
              </div>
            </div>

            <button 
              onClick={() => setShowApiGuide(false)}
              className="w-full py-2.5 bg-[#E9C400] hover:bg-[#E9C400]/90 text-zinc-950 font-mono text-[10px] tracking-widest font-bold uppercase rounded-xl shadow-lg hover:shadow-[#E9C400]/10 transition-all cursor-pointer"
            >
              Acknowledge & Close
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
