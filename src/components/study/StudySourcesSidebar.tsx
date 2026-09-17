import { useState, useRef } from 'react';
import {
  FileText,
  Upload,
  Plus,
  Trash2,
  Check,
  Search,
  ExternalLink,
  Filter,
  CheckSquare,
  Square,
  AlertCircle,
  FileCode,
  BookOpen,
} from 'lucide-react';
import type { StudySource } from '../../types/study';

interface StudySourcesSidebarProps {
  sources: StudySource[];
  onToggleSource: (id: string) => void;
  onAddSource: (title: string, content: string, type: StudySource['type']) => void;
  onDeleteSource: (id: string) => void;
  onSelectAll: (select: boolean) => void;
}

export function StudySourcesSidebar({
  sources,
  onToggleSource,
  onAddSource,
  onDeleteSource,
  onSelectAll,
}: StudySourcesSidebarProps) {
  const [isAddingText, setIsAddingText] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeCount = sources.filter((s) => s.isActive).length;
  const filteredSources = sources.filter((s) =>
    s.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const text = await file.text();
      onAddSource(file.name, text, file.name.endsWith('.pdf') ? 'pdf' : 'text');
    }

    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleAddTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;
    onAddSource(newTitle.trim(), newContent.trim(), 'notes');
    setNewTitle('');
    setNewContent('');
    setIsAddingText(false);
  };

  return (
    <aside
      id="study-sources-sidebar"
      className="w-full md:w-80 lg:w-88 border-r border-white/10 bg-[#0a0a0a] flex flex-col shrink-0 h-full overflow-hidden"
    >
      {/* Header */}
      <div className="p-4 border-b border-white/10 bg-[#0d0d0d] space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-primary" />
            <h2 className="text-sm font-semibold text-[#E1E0CC]">Sources & Notes</h2>
          </div>
          <span className="text-[11px] font-mono text-gray-400">
            {activeCount}/{sources.length} active
          </span>
        </div>

        {/* Action Buttons: Add File / Add Text */}
        <div className="grid grid-cols-2 gap-2">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            multiple
            accept=".txt,.pdf,.md,.doc,.docx"
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-gray-200 font-medium transition-all cursor-pointer shadow-sm hover:border-white/20"
          >
            <Upload className="w-3.5 h-3.5 text-primary" />
            <span>Upload File</span>
          </button>

          <button
            type="button"
            onClick={() => setIsAddingText(true)}
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-primary/15 hover:bg-primary/25 border border-primary/30 text-xs text-primary font-medium transition-all cursor-pointer shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Paste Notes</span>
          </button>
        </div>

        {/* Quick Search */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-gray-500" />
          <input
            type="text"
            placeholder="Search study sources..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8.5 pr-3 py-1.5 bg-black/60 border border-white/10 rounded-lg text-xs text-[#E1E0CC] placeholder:text-gray-500 focus:outline-none focus:border-primary"
          />
        </div>

        {/* Bulk toggle */}
        <div className="flex items-center justify-between text-[11px] pt-1 text-gray-400">
          <span>Ground answers in:</span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => onSelectAll(true)}
              className="hover:text-primary transition-colors cursor-pointer"
            >
              Select All
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => onSelectAll(false)}
              className="hover:text-primary transition-colors cursor-pointer"
            >
              Clear All
            </button>
          </div>
        </div>
      </div>

      {/* Add Text Modal/Form Drawer */}
      {isAddingText && (
        <div className="p-3.5 border-b border-primary/30 bg-[#121212] space-y-2.5 animate-fadeIn">
          <div className="flex items-center justify-between text-xs font-semibold text-primary">
            <span>Paste Lecture / Syllabus Notes</span>
            <button
              type="button"
              onClick={() => setIsAddingText(false)}
              className="text-gray-400 hover:text-white"
            >
              Cancel
            </button>
          </div>
          <input
            type="text"
            placeholder="Document title (e.g., Week 4 Concurrency Notes)"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="w-full px-2.5 py-1.5 bg-black border border-white/15 rounded text-xs text-white focus:outline-none focus:border-primary"
          />
          <textarea
            rows={4}
            placeholder="Paste syllabus, formulas, lecture transcript, or study summary..."
            value={newContent}
            onChange={(e) => setNewContent(e.target.value)}
            className="w-full px-2.5 py-1.5 bg-black border border-white/15 rounded text-xs text-white focus:outline-none focus:border-primary font-mono"
          />
          <button
            type="button"
            onClick={handleAddTextSubmit}
            disabled={!newTitle.trim() || !newContent.trim()}
            className="w-full py-1.5 rounded-lg bg-primary text-black font-semibold text-xs hover:brightness-110 disabled:opacity-40 cursor-pointer"
          >
            Add to Notebook
          </button>
        </div>
      )}

      {/* Sources List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2 scrollbar-thin scrollbar-thumb-white/10">
        {filteredSources.length === 0 ? (
          <div className="p-6 text-center text-xs text-gray-500">
            No sources found. Add lecture slides or notes to get started.
          </div>
        ) : (
          filteredSources.map((source) => (
            <div
              key={source.id}
              className={`p-3 rounded-xl border transition-all flex items-start justify-between gap-2.5 group ${
                source.isActive
                  ? 'bg-[#141414] border-white/15 shadow-sm'
                  : 'bg-black/30 border-white/5 opacity-60'
              }`}
            >
              <div
                onClick={() => onToggleSource(source.id)}
                className="flex items-start gap-2.5 flex-1 min-w-0 cursor-pointer"
              >
                <button
                  type="button"
                  className="mt-0.5 text-gray-400 hover:text-primary transition-colors shrink-0"
                >
                  {source.isActive ? (
                    <CheckSquare className="w-4 h-4 text-primary" />
                  ) : (
                    <Square className="w-4 h-4" />
                  )}
                </button>

                <div className="min-w-0 flex-1">
                  <h4 className="text-xs font-medium text-[#E1E0CC] truncate group-hover:text-primary transition-colors">
                    {source.title}
                  </h4>
                  <div className="flex items-center gap-2 mt-1 text-[10px] font-mono text-gray-500">
                    <span className="uppercase">{source.type}</span>
                    <span>•</span>
                    <span>{(source.charCount / 1000).toFixed(1)}k chars</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onDeleteSource(source.id)}
                className="p-1 rounded opacity-0 group-hover:opacity-100 text-gray-500 hover:text-red-400 hover:bg-white/5 transition-all cursor-pointer"
                title="Remove source"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))
        )}
      </div>
    </aside>
  );
}
