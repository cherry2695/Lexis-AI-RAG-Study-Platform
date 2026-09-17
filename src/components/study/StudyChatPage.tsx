import { useState, useRef, useEffect } from 'react';
import {
  Send,
  Sparkles,
  Bot,
  User,
  Copy,
  Check,
  RotateCcw,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  BookmarkPlus,
  HelpCircle,
  Lightbulb,
  FileText,
} from 'lucide-react';
import type { StudySource } from '../../types/study';
import { StudyStructuredAnswer } from './StudyStructuredAnswer';

interface StudyChatPageProps {
  notebookTitle: string;
  sources: StudySource[];
  onAskStudyQuestion: (question: string) => Promise<string>;
  onSaveAnswerAsNote: (text: string) => void;
  onOpenSourcesDrawer?: () => void;
}

export function StudyChatPage({
  notebookTitle,
  sources,
  onAskStudyQuestion,
  onSaveAnswerAsNote,
  onOpenSourcesDrawer,
}: StudyChatPageProps) {
  const [messages, setMessages] = useState<{
    role: 'user' | 'assistant';
    text: string;
    timestamp?: string;
  }[]>([
    {
      role: 'assistant',
      text: `### 1. Direct Definition & Welcome
Welcome to your AI Study Copilot for **${notebookTitle}**. I synthesize structured, high-yield answers grounded strictly in your active course notes.

### 2. Capabilities & What You Can Ask
- **Conceptual Definitions**: Plain-language explanations paired with academic rigor.
- **Formulas & Architecture**: Step-by-step breakdown of equations, parameter weights, and layers.
- **Exam Traps & Prep**: High-frequency exam questions, critical distinctions, and test pitfalls.

### 3. Getting Started
Ask any question below, or select a suggested prompt to explore your notes.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [inputText, setInputText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [savedIndex, setSavedIndex] = useState<number | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const activeSourcesCount = sources.filter((s) => s.isActive).length;

  const scrollToBottom = (behavior: ScrollBehavior = 'smooth') => {
    messagesEndRef.current?.scrollIntoView({ behavior });
  };

  useEffect(() => {
    scrollToBottom('smooth');
  }, [messages, isSending]);

  const handleSendMessage = async (customPrompt?: string) => {
    const q = (customPrompt || inputText).trim();
    if (!q || isSending) return;

    setInputText('');
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages((prev) => [...prev, { role: 'user', text: q, timestamp: time }]);
    setIsSending(true);

    try {
      const ans = await onAskStudyQuestion(q);
      const ansTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setMessages((prev) => [...prev, { role: 'assistant', text: ans, timestamp: ansTime }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: '### 1. Error Notice\nI encountered an error querying your active study sources. Please ensure at least one source document is activated in the left sidebar.',
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const handleCopy = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleSaveToNote = (text: string, idx: number) => {
    onSaveAnswerAsNote(text);
    setSavedIndex(idx);
    setTimeout(() => setSavedIndex(null), 2500);
  };

  const suggestedQuestions = [
    'Neural Networks simple definition',
    'Explain the core mathematical formula in simple terms',
    'What are the most common exam traps or pitfalls for this topic?',
    'Compare RNN vs LSTM vs Transformer architecture',
  ];

  return (
    <div id="study-chat-page" className="w-full h-full flex flex-col bg-black overflow-hidden relative font-sans text-neutral-100">
      {/* Top Context Sub-header */}
      <div className="h-12 border-b border-white/10 bg-[#0c0c0c] px-4 sm:px-6 flex items-center justify-between shrink-0 z-10">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-mono text-neutral-300">
            AI Study Copilot • Grounded in {activeSourcesCount} active source{activeSourcesCount === 1 ? '' : 's'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {onOpenSourcesDrawer && (
            <button
              type="button"
              onClick={onOpenSourcesDrawer}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-mono text-gray-300 hover:text-white transition-colors cursor-pointer"
            >
              <FileText className="w-3 h-3 text-primary" />
              <span>Manage Sources</span>
            </button>
          )}

          <button
            type="button"
            onClick={() =>
              setMessages([
                {
                  role: 'assistant',
                  text: `Chat cleared. Grounded in "${notebookTitle}". What would you like to explore next?`,
                  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                },
              ])
            }
            className="p-1.5 rounded-lg text-gray-500 hover:text-gray-300 hover:bg-white/5 transition-colors cursor-pointer"
            title="Reset Chat History"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* MESSAGES SCROLL AREA (Smooth vertical scrollable container) */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 space-y-6 scroll-smooth scrollbar-thin scrollbar-thumb-white/10">
        <div className="max-w-4xl mx-auto space-y-6">
          {messages.map((msg, idx) => {
            const isUser = msg.role === 'user';

            return (
              <div
                key={idx}
                className={`flex items-start gap-3.5 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
              >
                {/* Avatar */}
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs shrink-0 shadow-sm ${
                    isUser
                      ? 'bg-primary text-black font-bold'
                      : 'bg-white/10 border border-white/15 text-primary'
                  }`}
                >
                  {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4.5 h-4.5" />}
                </div>

                {/* Message Bubble */}
                <div
                  className={`max-w-[90%] sm:max-w-[82%] rounded-3xl p-5 text-xs sm:text-sm leading-relaxed ${
                    isUser
                      ? 'bg-primary text-black font-medium shadow-md'
                      : 'bg-[#121212] border border-white/10 text-neutral-100 shadow-xl'
                  }`}
                >
                  {isUser ? (
                    <div className="whitespace-pre-wrap font-medium">{msg.text}</div>
                  ) : (
                    <StudyStructuredAnswer content={msg.text} />
                  )}

                  {/* Assistant Footer Actions */}
                  {!isUser && (
                    <div className="flex flex-wrap items-center justify-between gap-3 mt-4 pt-3 border-t border-white/10 text-[11px] font-mono text-gray-400">
                      <div className="flex items-center gap-1 text-[10px] text-emerald-400">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Strict Zero Hallucination Mode</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleCopy(msg.text, idx)}
                          className="inline-flex items-center gap-1 hover:text-white transition-colors cursor-pointer px-1.5 py-0.5 rounded hover:bg-white/5"
                        >
                          {copiedIndex === idx ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-400" />
                              <span className="text-emerald-400">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleSaveToNote(msg.text, idx)}
                          className="inline-flex items-center gap-1 text-primary hover:brightness-110 transition-all cursor-pointer px-1.5 py-0.5 rounded hover:bg-primary/10"
                        >
                          {savedIndex === idx ? (
                            <>
                              <Check className="w-3 h-3" />
                              <span>Saved to Notes</span>
                            </>
                          ) : (
                            <>
                              <BookmarkPlus className="w-3 h-3" />
                              <span>Save to Notes</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {/* Typing indicator */}
          {isSending && (
            <div className="flex items-start gap-3.5">
              <div className="w-8 h-8 rounded-xl bg-white/10 border border-white/15 text-primary flex items-center justify-center text-xs shrink-0">
                <Bot className="w-4.5 h-4.5 animate-pulse" />
              </div>
              <div className="rounded-3xl bg-[#121212] border border-white/10 p-4 text-xs text-gray-400 flex items-center gap-2 shadow-lg">
                <Sparkles className="w-3.5 h-3.5 text-primary animate-spin" />
                <span>Searching source vectors and synthesizing answer...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} className="h-4" />
        </div>
      </div>

      {/* BOTTOM ANCHORED PROMPT BAR & SUGGESTIONS */}
      <div className="border-t border-white/10 bg-[#0c0c0c] p-4 sm:p-5 shrink-0 z-10">
        <div className="max-w-4xl mx-auto space-y-3">
          {/* Quick Suggestion Pills */}
          {messages.length <= 5 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <span className="text-[10px] font-mono text-gray-500 uppercase shrink-0 flex items-center gap-1">
                <Lightbulb className="w-3 h-3 text-primary" /> Suggestions:
              </span>
              {suggestedQuestions.map((q, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleSendMessage(q)}
                  className="px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary/40 text-[11px] text-gray-300 hover:text-white transition-all whitespace-nowrap cursor-pointer shrink-0"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2 relative"
          >
            <input
              type="text"
              placeholder={`Ask any question about "${notebookTitle}"...`}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              disabled={isSending}
              className="flex-1 px-4 py-3.5 bg-[#141414] border border-white/15 focus:border-primary rounded-2xl text-xs sm:text-sm text-white placeholder:text-gray-500 focus:outline-none transition-all pr-12 shadow-inner"
            />

            <button
              type="submit"
              disabled={!inputText.trim() || isSending}
              className="absolute right-2 p-2.5 rounded-xl bg-primary text-black font-semibold hover:brightness-110 disabled:opacity-30 disabled:hover:brightness-100 transition-all cursor-pointer shadow-md"
              title="Send question"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          <div className="flex items-center justify-between text-[10px] font-mono text-gray-500 px-1">
            <span>Press Enter to send</span>
            <span>All responses grounded strictly in active course documents</span>
          </div>
        </div>
      </div>
    </div>
  );
}
