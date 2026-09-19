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
  HelpCircle,
  Clock,
  Pin,
  Bookmark,
  Plus,
  Trash2,
  Edit2,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';
import type { StudyNote, StudySource } from '../../types/study';

interface StudyChatAndNotesProps {
  sources: StudySource[];
  notes: StudyNote[];
  notebookTitle: string;
  onAddNote: (title: string, content: string, tags?: string[]) => void;
  onDeleteNote: (id: string) => void;
  onAskStudyQuestion: (question: string) => Promise<string>;
}

export function StudyChatAndNotes({
  sources,
  notes,
  notebookTitle,
  onAddNote,
  onDeleteNote,
  onAskStudyQuestion,
}: StudyChatAndNotesProps) {
  const [activeTab, setActiveTab] = useState<'chat' | 'notes'>('chat');
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; text: string; citations?: string[] }[]>([
    {
      role: 'assistant',
      text: `Hello! I am your AI Study Copilot for "${notebookTitle}". I am grounded exclusively in your active study sources. Ask me to clarify formulas, summarize chapters, quiz you on definitions, or draft study notes.`,
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  // New Note modal/inline form
  const [isCreatingNote, setIsCreatingNote] = useState(false);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [noteTags, setNoteTags] = useState('');

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim() || isSending) return;

    const userQ = inputText.trim();
    setInputText('');
    setMessages((prev) => [...prev, { role: 'user', text: userQ }]);
    setIsSending(true);

    try {
      const ans = await onAskStudyQuestion(userQ);
      setMessages((prev) => [...prev, { role: 'assistant', text: ans }]);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: 'I could not process the query against your sources. Please ensure at least one source document is activated.',
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const handleCreateNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim() || !noteContent.trim()) return;
    const tags = noteTags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    onAddNote(noteTitle.trim(), noteContent.trim(), tags);
    setNoteTitle('');
    setNoteContent('');
    setNoteTags('');
    setIsCreatingNote(false);
    setActiveTab('notes');
  };

  const handleSaveAnswerToNotes = (text: string) => {
    const lines = text.split('\n').filter(Boolean);
    const title = lines[0]?.replace(/[#*`]/g, '').slice(0, 36) || 'Study Note';
    onAddNote(title, text, ['Generated', 'Study']);
    setActiveTab('notes');
  };

  const activeSourcesCount = sources.filter((s) => s.isActive).length;

  return (
    <div id="study-chat-notes-area" className="flex-1 flex flex-col h-full bg-[#080808] overflow-hidden relative">
      {/* Top Bar for Switcher */}
      <div className="h-12 border-b border-white/10 bg-[#0d0d0d] px-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setActiveTab('chat')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              activeTab === 'chat'
                ? 'bg-primary/20 text-primary border border-primary/40 font-semibold'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Chat & Query
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('notes')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              activeTab === 'notes'
                ? 'bg-primary/20 text-primary border border-primary/40 font-semibold'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <span>Saved Notes</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-white/10 text-gray-300">
              {notes.length}
            </span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          {activeTab === 'notes' ? (
            <button
              type="button"
              onClick={() => setIsCreatingNote(true)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-primary text-black font-semibold text-xs hover:brightness-110 cursor-pointer shadow-sm"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New Note</span>
            </button>
          ) : (
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{activeSourcesCount} Sources Grounded</span>
            </div>
          )}
        </div>
      </div>

      {/* TAB 1: CHAT AREA */}
      {activeTab === 'chat' && (
        <div className="flex-1 flex flex-col h-full overflow-hidden">
          {/* Messages Scroll Area */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 scrollbar-thin scrollbar-thumb-white/10">
            {messages.map((msg, idx) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={idx}
                  className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
                >
                  <div
                    className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs shrink-0 ${
                      isUser
                        ? 'bg-primary text-black font-bold'
                        : 'bg-white/10 border border-white/15 text-primary'
                    }`}
                  >
                    {isUser ? <User className="w-3.5 h-3.5" /> : <Bot className="w-4 h-4" />}
                  </div>

                  <div
                    className={`max-w-[85%] sm:max-w-[80%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                      isUser
                        ? 'bg-primary text-black font-medium'
                        : 'bg-[#141414] border border-white/10 text-[#E1E0CC] font-light shadow-md'
                    }`}
                  >
                    <div className="whitespace-pre-wrap">{msg.text}</div>

                    {/* Assistant Actions: Copy and Save to Notes */}
                    {!isUser && (
                      <div className="flex items-center gap-3 mt-3 pt-2 border-t border-white/10 text-[11px] font-mono text-gray-400">
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard.writeText(msg.text);
                            setCopiedIndex(idx);
                            setTimeout(() => setCopiedIndex(null), 2000);
                          }}
                          className="hover:text-white flex items-center gap-1 cursor-pointer"
                        >
                          {copiedIndex === idx ? (
                            <Check className="w-3 h-3 text-emerald-400" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                          <span>{copiedIndex === idx ? 'Copied' : 'Copy'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleSaveAnswerToNotes(msg.text)}
                          className="hover:text-primary flex items-center gap-1 cursor-pointer"
                        >
                          <Bookmark className="w-3 h-3 text-primary" />
                          <span>Save to Notes</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {isSending && (
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-xl bg-white/10 border border-white/15 text-primary flex items-center justify-center shrink-0 animate-pulse">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="rounded-2xl p-4 bg-[#141414] border border-white/10 text-xs text-gray-400 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
                  <span>Synthesizing answer from course sources...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Prompt suggestions pills */}
          <div className="px-4 py-2 bg-[#0c0c0c] border-t border-white/5 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
            <span className="text-[10px] font-mono uppercase text-gray-500 shrink-0">Try asking:</span>
            {[
              'Explain the core mechanism in simple terms',
              'What are the 3 most likely exam trap questions?',
              'Summarize key formulas with variable definitions',
              'Create a 5-step breakdown',
            ].map((sug, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setInputText(sug);
                }}
                className="px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] text-gray-300 hover:text-white whitespace-nowrap cursor-pointer transition-colors"
              >
                {sug}
              </button>
            ))}
          </div>

          {/* Chat Input Bar */}
          <form
            onSubmit={handleSendMessage}
            className="p-3 sm:p-4 bg-[#0d0d0d] border-t border-white/10 flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask anything grounded in your study materials..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 bg-black/60 border border-white/15 focus:border-primary rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#E1E0CC] placeholder:text-gray-500 focus:outline-none transition-colors"
            />
            <button
              type="submit"
              disabled={!inputText.trim() || isSending}
              className="px-4 py-2.5 rounded-xl bg-primary text-black font-semibold text-xs sm:text-sm hover:brightness-110 disabled:opacity-40 transition-all cursor-pointer flex items-center gap-1.5"
            >
              <span>Ask</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* TAB 2: SAVED NOTES & MEMOS */}
      {activeTab === 'notes' && (
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 scrollbar-thin scrollbar-thumb-white/10">
          {/* Create note inline */}
          {isCreatingNote && (
            <div className="p-4 rounded-2xl border border-primary/40 bg-[#121212] space-y-3 shadow-lg animate-fadeIn">
              <div className="flex items-center justify-between text-xs font-semibold text-primary">
                <span>Add Study Note</span>
                <button
                  type="button"
                  onClick={() => setIsCreatingNote(false)}
                  className="text-gray-400 hover:text-white"
                >
                  Cancel
                </button>
              </div>
              <input
                type="text"
                placeholder="Note title (e.g. Backpropagation Derivation Steps)"
                value={noteTitle}
                onChange={(e) => setNoteTitle(e.target.value)}
                className="w-full px-3 py-2 bg-black border border-white/15 rounded-lg text-xs text-white focus:outline-none focus:border-primary"
              />
              <textarea
                rows={4}
                placeholder="Note body or bullet points..."
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                className="w-full px-3 py-2 bg-black border border-white/15 rounded-lg text-xs text-white focus:outline-none focus:border-primary font-mono"
              />
              <input
                type="text"
                placeholder="Tags comma-separated (e.g. Formulas, ExamPrep, Midterm)"
                value={noteTags}
                onChange={(e) => setNoteTags(e.target.value)}
                className="w-full px-3 py-1.5 bg-black border border-white/15 rounded-lg text-xs text-white focus:outline-none focus:border-primary"
              />
              <button
                type="button"
                onClick={handleCreateNoteSubmit}
                className="px-4 py-2 rounded-lg bg-primary text-black font-semibold text-xs hover:brightness-110 cursor-pointer"
              >
                Save Note
              </button>
            </div>
          )}

          {notes.length === 0 ? (
            <div className="text-center py-16 text-gray-500 text-xs">
              No notes saved yet. Click "New Note" or save AI answers directly from the chat.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {notes.map((note) => (
                <div
                  key={note.id}
                  className="rounded-2xl border border-white/10 bg-[#141414] p-4.5 space-y-3 flex flex-col justify-between shadow-md hover:border-white/20 transition-all group relative"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-xs sm:text-sm font-semibold text-[#E1E0CC] flex items-center gap-1.5">
                        {note.pinned && <Pin className="w-3.5 h-3.5 text-primary fill-current" />}
                        <span>{note.title}</span>
                      </h3>
                      <button
                        type="button"
                        onClick={() => onDeleteNote(note.id)}
                        className="opacity-0 group-hover:opacity-100 text-gray-500 hover:text-red-400 p-1 transition-opacity cursor-pointer"
                        title="Delete note"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-xs text-gray-300 leading-relaxed whitespace-pre-wrap font-light mt-2">
                      {note.content}
                    </p>
                  </div>

                  {note.tags && note.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
                      {note.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded-full text-[10px] bg-white/5 border border-white/10 text-gray-400 font-mono"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
