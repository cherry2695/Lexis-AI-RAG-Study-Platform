import { useState } from 'react';
import {
  FileText,
  Plus,
  Search,
  Pin,
  Trash2,
  Copy,
  Check,
  Tag,
  BookOpen,
  Sparkles,
} from 'lucide-react';
import type { StudyNote } from '../../types/study';

interface StudyNotesPageProps {
  notebookTitle: string;
  notes: StudyNote[];
  onAddNote: (title: string, content: string, tags?: string[]) => void;
  onDeleteNote: (id: string) => void;
}

export function StudyNotesPage({
  notebookTitle,
  notes,
  onAddNote,
  onDeleteNote,
}: StudyNotesPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newTags, setNewTags] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    const tags = newTags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    onAddNote(newTitle.trim(), newContent.trim(), tags);
    setNewTitle('');
    setNewContent('');
    setNewTags('');
    setIsCreating(false);
  };

  const handleCopyNote = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Collect all unique tags
  const allTags = Array.from(new Set(notes.flatMap((n) => n.tags || [])));

  const filteredNotes = notes.filter((n) => {
    const matchesSearch =
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = selectedTag ? n.tags?.includes(selectedTag) : true;
    return matchesSearch && matchesTag;
  });

  return (
    <div id="study-notes-page" className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-8 animate-fadeIn font-sans text-neutral-100">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-primary/20 text-primary border border-primary/30 flex items-center gap-1.5">
              <FileText className="w-3 h-3 text-primary" /> Study Notes & Synthesis
            </span>
            <span className="text-xs font-mono text-neutral-400">{notes.length} notes saved</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-sans text-white tracking-tight">
            Saved Course Notes & Key Formulas
          </h1>
          <p className="text-xs sm:text-sm text-neutral-300 font-normal mt-1 leading-relaxed">
            Personal study notes, equation derivations, and answers saved directly from your AI study copilot.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsCreating(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-black font-semibold text-xs hover:brightness-110 transition-all cursor-pointer shadow-md shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>New Note</span>
        </button>
      </div>

      {/* SEARCH AND TAG FILTER BAR */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-gray-500" />
          <input
            type="text"
            placeholder="Search saved notes and formulas..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#121212] border border-white/10 rounded-xl text-xs text-white placeholder:text-gray-500 focus:outline-none focus:border-primary"
          />
        </div>

        {allTags.length > 0 && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setSelectedTag(null)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                selectedTag === null
                  ? 'bg-primary text-black font-bold'
                  : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white'
              }`}
            >
              All
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                  selectedTag === tag
                    ? 'bg-primary text-black font-bold'
                    : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white'
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* CREATE NOTE FORM MODAL/INLINE */}
      {isCreating && (
        <div className="rounded-3xl border border-primary/40 bg-[#141414] p-6 shadow-2xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <h3 className="text-sm font-semibold text-[#E1E0CC] flex items-center gap-2">
              <Plus className="w-4 h-4 text-primary" />
              <span>Create New Study Note</span>
            </h3>
            <button
              type="button"
              onClick={() => setIsCreating(false)}
              className="text-gray-400 hover:text-white text-sm"
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleCreateSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-mono uppercase text-gray-400 mb-1">
                Note Title
              </label>
              <input
                type="text"
                required
                placeholder="e.g. LSTM Gate Equations & Forward Pass"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full px-3.5 py-2 bg-black border border-white/15 rounded-xl text-xs sm:text-sm text-white focus:outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-gray-400 mb-1">
                Note Content
              </label>
              <textarea
                rows={5}
                required
                placeholder="Write your equations, bullet points, or lecture takeaways..."
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-black border border-white/15 rounded-xl text-xs sm:text-sm text-white focus:outline-none focus:border-primary font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-gray-400 mb-1">
                Tags (comma separated)
              </label>
              <input
                type="text"
                placeholder="e.g. Formulas, ExamPrep, Midterm"
                value={newTags}
                onChange={(e) => setNewTags(e.target.value)}
                className="w-full px-3.5 py-2 bg-black border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsCreating(false)}
                className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-gray-300 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-primary text-black font-semibold text-xs hover:brightness-110 cursor-pointer shadow-md"
              >
                Save Note
              </button>
            </div>
          </form>
        </div>
      )}

      {/* NOTES GRID (Smooth full vertical scrolling) */}
      {filteredNotes.length === 0 ? (
        <div className="rounded-3xl border border-white/10 bg-[#121212] p-12 text-center space-y-4">
          <FileText className="w-10 h-10 text-primary mx-auto opacity-80" />
          <h3 className="text-base font-semibold text-[#E1E0CC]">No Notes Found</h3>
          <p className="text-xs text-gray-400 max-w-md mx-auto">
            {searchQuery
              ? 'No notes matched your search query. Try searching for different keywords.'
              : 'Create your first note using the button above or save answers directly while chatting with the AI Study Copilot.'}
          </p>
          <button
            type="button"
            onClick={() => setIsCreating(true)}
            className="px-5 py-2 rounded-xl bg-primary text-black font-semibold text-xs hover:brightness-110 cursor-pointer"
          >
            Create Note
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredNotes.map((note) => (
            <div
              key={note.id}
              className="rounded-3xl border border-white/10 bg-[#121212] p-6 space-y-4 shadow-lg hover:border-white/20 transition-all flex flex-col justify-between group relative"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm sm:text-base font-semibold text-[#E1E0CC] flex items-center gap-1.5">
                    {note.pinned && <Pin className="w-3.5 h-3.5 text-primary fill-current" />}
                    <span>{note.title}</span>
                  </h3>

                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      type="button"
                      onClick={() => handleCopyNote(note.id, `${note.title}\n\n${note.content}`)}
                      className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 cursor-pointer"
                      title="Copy note content"
                    >
                      {copiedId === note.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteNote(note.id)}
                      className="p-1.5 rounded-lg text-gray-400 hover:text-red-400 hover:bg-white/5 cursor-pointer"
                      title="Delete note"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed whitespace-pre-wrap">
                  {note.content}
                </p>
              </div>

              {/* Tags & timestamp footer */}
              <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs">
                <div className="flex flex-wrap gap-1.5">
                  {note.tags?.map((t, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-white/5 border border-white/10 text-gray-400"
                    >
                      #{t}
                    </span>
                  ))}
                </div>

                <span className="text-[11px] font-mono text-gray-500">
                  {new Date(note.createdAt).toLocaleDateString([], {
                    month: 'short',
                    day: 'numeric',
                  })}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
