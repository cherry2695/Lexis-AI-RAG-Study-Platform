import { useState, useRef, useEffect, type FormEvent, type ChangeEvent } from 'react';
import {
  Send,
  Sparkles,
  Bot,
  User,
  Clock,
  Trash2,
  Copy,
  Check,
  ShieldCheck,
  Cpu,
  Layers,
  ArrowRight,
  Paperclip,
  Upload,
  AlertCircle,
  Database,
  Sliders,
  Plus,
  Edit2,
  X,
  MessageSquare,
} from 'lucide-react';
import type { ChatMessage, DocumentItem, RAGSettings } from '../../types/rag';
import { CitationView } from './CitationView';
import { StructuredMarkdownAnswer } from './StructuredMarkdownAnswer';

interface ChatAreaProps {
  messages: ChatMessage[];
  documents: DocumentItem[];
  settings: RAGSettings;
  activeSessionTitle?: string;
  onCreateNewChat?: () => void;
  onRenameActiveSession?: (newTitle: string) => void;
  onSendMessage: (query: string) => Promise<void>;
  onClearChat: () => void;
  isLoading: boolean;
  onOpenInspector: () => void;
  onOpenSettings?: () => void;
  onUploadFile?: (file: File) => Promise<void>;
}

export function ChatArea({
  messages,
  documents,
  settings,
  activeSessionTitle = 'New Chat',
  onCreateNewChat,
  onRenameActiveSession,
  onSendMessage,
  onClearChat,
  isLoading,
  onOpenInspector,
  onOpenSettings,
  onUploadFile,
}: ChatAreaProps) {
  const [inputText, setInputText] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [titleInput, setTitleInput] = useState(activeSessionTitle);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const quickFileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setTitleInput(activeSessionTitle);
  }, [activeSessionTitle]);

  const activeDocuments = documents.filter((d) => d.isActive);
  const totalActiveChunks = activeDocuments.reduce((acc, d) => acc + d.chunks.length, 0);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!inputText.trim() || isLoading) return;
    const query = inputText.trim();
    setInputText('');
    await onSendMessage(query);
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSaveTitle = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (titleInput.trim() && onRenameActiveSession) {
      onRenameActiveSession(titleInput.trim());
    }
    setIsEditingTitle(false);
  };

  const handleQuickFileSelect = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0 || !onUploadFile) return;
    for (let i = 0; i < files.length; i++) {
      await onUploadFile(files[i]);
    }
    if (quickFileInputRef.current) {
      quickFileInputRef.current.value = '';
    }
  };

  const samplePrompts = [
    'What is Lexis AI guaranteed uptime SLA?',
    'What was the Q1 2026 ARR and gross margin?',
    'What are the security certifications in the architecture spec?',
    'Who won the 1994 FIFA World Cup? [Not In Context Test]',
  ];

  return (
    <div id="rag-chat-area" className="flex-1 flex flex-col h-full bg-[#080808] text-[#E1E0CC] overflow-hidden relative">
      {/* Top App Bar inside Chat Area */}
      <header className="px-4 sm:px-6 py-2.5 border-b border-white/10 bg-[#0c0c0c]/90 backdrop-blur-md flex items-center justify-between shrink-0 z-10">
        <div className="flex items-center gap-2.5 min-w-0 max-w-[50%]">
          {/* Active Conversation Title & Rename */}
          {isEditingTitle ? (
            <form onSubmit={handleSaveTitle} className="flex items-center gap-1.5">
              <input
                type="text"
                value={titleInput}
                onChange={(e) => setTitleInput(e.target.value)}
                autoFocus
                className="px-2 py-0.5 text-xs rounded bg-black border border-primary text-[#E1E0CC] focus:outline-none max-w-[160px] sm:max-w-[240px]"
              />
              <button
                type="submit"
                className="p-1 rounded bg-primary/20 text-primary hover:bg-primary/30 cursor-pointer"
                title="Save title"
              >
                <Check className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIsEditingTitle(false)}
                className="p-1 rounded bg-white/10 text-gray-400 hover:bg-white/20 cursor-pointer"
                title="Cancel"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </form>
          ) : (
            <div
              onClick={() => setIsEditingTitle(true)}
              className="flex items-center gap-1.5 cursor-pointer group truncate"
              title="Click to rename this conversation"
            >
              <span className="font-semibold text-xs sm:text-sm text-[#E1E0CC] tracking-tight truncate max-w-[140px] sm:max-w-[260px]">
                {activeSessionTitle}
              </span>
              <Edit2 className="w-3 h-3 text-gray-500 group-hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
            </div>
          )}

          <span className="text-white/20 hidden sm:inline">|</span>

          <div className="hidden sm:flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-gray-400">
              RAG Live
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-1.5 text-[11px] font-mono text-primary/70">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Zero Hallucination Guardrail</span>
          </div>
        </div>

        {/* Right Actions: + New Chat, Settings, Clear Chat */}
        <div className="flex items-center gap-2">
          {onCreateNewChat && (
            <button
              type="button"
              id="btn-chat-header-new-chat"
              onClick={onCreateNewChat}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/15 hover:bg-primary/25 border border-primary/30 hover:border-primary/50 text-xs text-primary font-medium transition-all shadow-sm cursor-pointer"
              title="Create a new conversation thread"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New Chat</span>
            </button>
          )}

          {onOpenSettings && (
            <button
              type="button"
              onClick={onOpenSettings}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-xs text-gray-300 hover:text-[#E1E0CC] transition-colors cursor-pointer"
              title="Pipeline Configuration"
            >
              <Sliders className="w-3.5 h-3.5 text-primary" />
              <span className="hidden md:inline">Settings</span>
            </button>
          )}

          {messages.length > 0 && (
            <button
              type="button"
              onClick={onClearChat}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-xs text-gray-400 hover:text-red-300 hover:border-red-500/30 transition-colors cursor-pointer"
              title="Clear messages in this conversation"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Clear Messages</span>
            </button>
          )}
        </div>
      </header>

      {/* Messages Scroll View (Centered ChatGPT-Style Layout) */}
      <div className="flex-1 overflow-y-auto custom-scrollbar px-4 sm:px-6 pt-6 pb-36">
        <div className="max-w-3xl lg:max-w-4xl mx-auto w-full space-y-7">
          {messages.length === 0 ? (
            /* Empty State Hero */
            <div className="min-h-[50vh] flex flex-col items-center justify-center text-center max-w-xl mx-auto py-10">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-4 shadow-xl">
                <Sparkles className="w-7 h-7" />
              </div>
              <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-[#E1E0CC] mb-2">
                Lexis RAG Intelligence Assistant
              </h3>
              <p className="text-xs sm:text-sm text-primary/70 font-light max-w-md leading-relaxed mb-6">
                Ask questions across your uploaded documents. Answers are strictly synthesized
                from retrieved vector chunks with exact citations.
              </p>

              {/* Quick Prompt Cards */}
              <div className="w-full space-y-2 text-left">
                <p className="text-[10px] uppercase font-mono tracking-widest text-primary/50 text-center mb-2">
                  Try asking a sample question:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {samplePrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => {
                        setInputText(prompt);
                        inputRef.current?.focus();
                      }}
                      className="p-3.5 rounded-2xl bg-[#121212] border border-white/10 hover:border-primary/50 hover:bg-[#181818] text-xs text-[#E1E0CC]/80 hover:text-[#E1E0CC] transition-all text-left flex items-center justify-between group cursor-pointer shadow-sm"
                    >
                      <span className="truncate pr-2">{prompt}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-primary shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                {msg.role === 'user' ? (
                  /* User Message: Sleek right-aligned capsule */
                  <div className="max-w-[85%] sm:max-w-[75%] rounded-3xl rounded-br-sm px-5 py-3.5 bg-[#1E1E1E] text-[#E1E0CC] border border-white/10 shadow-md">
                    <div className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap font-normal">
                      {msg.text}
                    </div>
                  </div>
                ) : (
                  /* Lexis AI Response: Full-width left stream with distinct header & typography */
                  <div className="w-full rounded-2xl p-4 sm:p-5 bg-transparent text-[#E1E0CC] border border-white/10 bg-[#101010]/80 shadow-lg">
                    {/* Assistant Header */}
                    <div className="flex items-center justify-between gap-3 mb-3.5 pb-2.5 border-b border-white/10">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary text-xs font-mono font-bold shadow-inner">
                          <Bot className="w-4 h-4 text-primary" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-[#E1E0CC] tracking-tight">
                              Lexis AI
                            </span>
                            {msg.modelUsed && (
                              <span className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-[9px] font-mono text-primary/70">
                                {msg.modelUsed}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-gray-400 text-[10px] font-mono">
                        {msg.latencyMs !== undefined && (
                          <span className="hidden sm:flex items-center gap-1 text-primary/70 px-2 py-0.5 rounded bg-white/5 border border-white/10">
                            <Clock className="w-3 h-3" />
                            {msg.latencyMs}ms
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => handleCopy(msg.text, msg.id)}
                          title="Copy answer"
                          className="p-1.5 rounded-lg border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-primary transition-colors cursor-pointer"
                        >
                          {copiedId === msg.id ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Answer Content */}
                    <div className="py-1">
                      <StructuredMarkdownAnswer
                        content={msg.text}
                        isNotFound={msg.isNotFound}
                      />
                    </div>

                    {/* Citations and Retrieved Context Drawer */}
                    <CitationView
                      chunks={msg.retrievedChunks || []}
                      isNotFound={msg.isNotFound}
                    />
                  </div>
                )}
              </div>
            ))
          )}

          {/* Loading Indicator */}
          {isLoading && (
            <div className="flex items-start">
              <div className="max-w-md rounded-2xl p-4 bg-[#141414] border border-white/10 text-xs text-primary/80 flex items-center gap-3 shadow-lg">
                <div className="w-4 h-4 rounded-full border-2 border-primary border-t-transparent animate-spin shrink-0" />
                <div className="font-mono text-xs">
                  <span>Retrieving Top-{settings.topK} vector chunks & synthesizing grounded response...</span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Floating Centered Input Bar (ChatGPT-Style) */}
      <div className="absolute bottom-0 left-0 right-0 p-4 pointer-events-none z-20">
        <div className="max-w-3xl lg:max-w-4xl mx-auto w-full pointer-events-auto">
          <form
            onSubmit={handleSubmit}
            className="bg-[#181818]/95 backdrop-blur-xl border border-white/15 hover:border-white/25 focus-within:border-primary/60 rounded-3xl p-2 sm:p-2.5 shadow-2xl shadow-black transition-all flex flex-col gap-1.5"
          >
            <div className="flex items-center gap-2 px-2 pt-0.5">
              {/* Attachment Shortcut for Document Upload */}
              {onUploadFile && (
                <>
                  <input
                    ref={quickFileInputRef}
                    type="file"
                    multiple
                    accept=".pdf,.txt,.docx,.md,.csv,.json"
                    onChange={handleQuickFileSelect}
                    className="hidden"
                    id="quick-file-upload-input"
                  />
                  <button
                    type="button"
                    title="Upload document to RAG index"
                    onClick={() => quickFileInputRef.current?.click()}
                    className="p-2 rounded-2xl text-gray-400 hover:text-primary hover:bg-white/5 border border-transparent hover:border-white/10 transition-all cursor-pointer shrink-0"
                  >
                    <Paperclip className="w-4 h-4" />
                  </button>
                </>
              )}

              {/* Main Input Text Field */}
              <input
                ref={inputRef}
                id="rag-query-input"
                type="text"
                placeholder={
                  totalActiveChunks === 0
                    ? 'Please upload or enable documents in the sidebar first...'
                    : 'Ask a question across your uploaded documents...'
                }
                disabled={isLoading || totalActiveChunks === 0}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 bg-transparent border-0 text-xs sm:text-sm text-[#E1E0CC] placeholder:text-gray-500 focus:outline-none focus:ring-0 disabled:opacity-50 py-2"
              />

              {/* Top-K Status Pill */}
              <div className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-xl bg-black/50 border border-white/10 text-[10px] font-mono text-primary/70 shrink-0">
                <Database className="w-3 h-3 text-primary" />
                <span>Top-{settings.topK}</span>
              </div>

              {/* Send Button */}
              <button
                id="rag-send-btn"
                type="submit"
                disabled={isLoading || !inputText.trim() || totalActiveChunks === 0}
                className="p-2.5 rounded-2xl bg-primary hover:bg-[#E1E0CC] text-black font-semibold transition-all disabled:opacity-30 disabled:hover:bg-primary cursor-pointer shadow-md shrink-0 flex items-center justify-center"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>

            {/* Disclaimer & Search Metrics Subtitle */}
            <div className="flex items-center justify-between text-[10px] text-gray-500 font-mono px-3 pb-1 border-t border-white/5 pt-1.5">
              <span>
                Searching {totalActiveChunks} chunks across {activeDocuments.length} active documents
              </span>
              <span className="text-primary/70 truncate pl-2">
                Strict Grounding Active: Zero Hallucination
              </span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

