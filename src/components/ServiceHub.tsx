import { useState } from 'react';
import {
  Sparkles,
  BookOpen,
  Database,
  Layers,
  ArrowRight,
  Plus,
  Search,
  Clock,
  ChevronRight,
  Headphones,
  FileText,
  Award,
  HelpCircle,
  FolderPlus,
  Trash2,
  Share2,
  ExternalLink,
  LogOut,
} from 'lucide-react';
import type { StudyNotebook } from '../types/study';

interface ServiceHubProps {
  userEmail: string;
  notebooks: StudyNotebook[];
  onOpenRAG: () => void;
  onOpenStudyNotebook: (notebookId: string) => void;
  onCreateNewNotebook: (title: string, description: string, emoji?: string) => void;
  onDeleteNotebook: (notebookId: string) => void;
  onSignOut: () => void;
}

export function ServiceHub({
  userEmail,
  notebooks,
  onOpenRAG,
  onOpenStudyNotebook,
  onCreateNewNotebook,
  onDeleteNotebook,
  onSignOut,
}: ServiceHubProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreatingModal, setIsCreatingModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newEmoji, setNewEmoji] = useState('📚');

  const filteredNotebooks = notebooks.filter(
    (nb) =>
      nb.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      nb.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onCreateNewNotebook(newTitle.trim(), newDescription.trim(), newEmoji || '📚');
    setNewTitle('');
    setNewDescription('');
    setIsCreatingModal(false);
  };

  const emojiOptions = ['📚', '🧠', '💻', '🧪', '⚖️', '🩺', '📐', '🌍', '📈', '🔬'];

  return (
    <div
      id="service-hub-dashboard"
      className="min-h-screen bg-black text-[#E1E0CC] selection:bg-[#DEDBC8] selection:text-black font-sans flex flex-col"
    >
      {/* TOP NAVIGATION BAR (Google Notebook style) */}
      <header className="h-16 border-b border-white/10 bg-[#0c0c0c] px-6 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary to-[#fffae0] text-black flex items-center justify-center font-bold text-base shadow-md">
            L
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-base tracking-tight text-[#E1E0CC]">Lexis AI</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-medium bg-white/10 text-gray-300 border border-white/10">
                Workspace Portal
              </span>
            </div>
          </div>
        </div>

        {/* Right side controls */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-gray-400">
            <span>Logged in as</span>
            <span className="text-primary font-medium">{userEmail}</span>
          </div>

          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-xs text-gray-300 hover:text-white transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </header>

      {/* HERO / SERVICE SELECTION SECTION */}
      <div className="max-w-7xl mx-auto w-full px-6 py-8 sm:py-12 space-y-10 flex-1">
        {/* Welcome Banner */}
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-4xl font-serif text-[#E1E0CC] tracking-tight">
            Welcome to your Knowledge & Study Hub
          </h1>
          <p className="text-sm sm:text-base text-gray-400 max-w-2xl font-light leading-relaxed">
            Select a service below. Choose the <strong className="text-[#E1E0CC]">RAG Workspace</strong> for raw document retrieval and vector queries, or open the <strong className="text-primary">Notebook Study Platform</strong> for audio podcasts, practice quizzes, and exam study guides.
          </p>
        </div>

        {/* TWO PRIMARY SERVICES CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* SERVICE 1: RAG WORKSPACE */}
          <div
            id="service-card-rag"
            onClick={onOpenRAG}
            className="rounded-3xl border border-white/10 bg-gradient-to-b from-[#121212] to-[#0a0a0a] p-7 flex flex-col justify-between hover:border-primary/50 transition-all cursor-pointer group shadow-xl hover:shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors pointer-events-none" />

            <div className="space-y-4 relative z-10">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/15 flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
                  <Database className="w-6 h-6" />
                </div>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-white/5 border border-white/10 text-gray-400">
                  Vector Engine
                </span>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-[#E1E0CC] group-hover:text-primary transition-colors flex items-center gap-2">
                  <span>RAG Intelligence Workspace</span>
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </h2>
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-light mt-2">
                  Upload PDF, DOCX, and TXT files. Configure custom chunk sizes, overlap tokens, top-K retrieval parameters, and inspect similarity scores with strict zero-hallucination citations.
                </p>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="px-2.5 py-1 rounded-lg bg-black/60 border border-white/10 text-[11px] text-gray-300 font-mono">
                  Cosine Similarity
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-black/60 border border-white/10 text-[11px] text-gray-300 font-mono">
                  Chunk Inspector
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-black/60 border border-white/10 text-[11px] text-gray-300 font-mono">
                  Zero Hallucination
                </span>
              </div>
            </div>

            <div className="pt-6 border-t border-white/5 flex items-center justify-between text-xs text-primary font-medium mt-6">
              <span>Launch RAG Pipeline</span>
              <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
            </div>
          </div>

          {/* SERVICE 2: NOTEBOOK STUDY PLATFORM */}
          <div
            id="service-card-study"
            onClick={() => onOpenStudyNotebook(notebooks[0]?.id || 'nb_dl_prep_2026')}
            className="rounded-3xl border border-primary/30 bg-gradient-to-b from-[#161614] to-[#0c0c0b] p-7 flex flex-col justify-between hover:border-primary transition-all cursor-pointer group shadow-xl hover:shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-colors pointer-events-none" />

            <div className="space-y-4 relative z-10">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-primary/20 border border-primary/40 flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
                  <Sparkles className="w-6 h-6" />
                </div>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-primary/20 text-primary border border-primary/30 font-semibold">
                  Google NotebookLM Replica
                </span>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-[#E1E0CC] group-hover:text-primary transition-colors flex items-center gap-2">
                  <span>NotebookLM Exam & Study Platform</span>
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </h2>
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-light mt-2">
                  Complete NotebookLM environment for students: 2-host Audio Overview podcasts, flippable flashcards, interactive practice exam quizzes with instant grading, study guides, and FAQ breakdowns.
                </p>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="px-2.5 py-1 rounded-lg bg-black/60 border border-white/10 text-[11px] text-gray-300 font-mono flex items-center gap-1">
                  <Headphones className="w-3 h-3 text-primary" /> Audio Overview
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-black/60 border border-white/10 text-[11px] text-gray-300 font-mono flex items-center gap-1">
                  <Layers className="w-3 h-3 text-primary" /> Flashcards
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-black/60 border border-white/10 text-[11px] text-gray-300 font-mono flex items-center gap-1">
                  <Award className="w-3 h-3 text-primary" /> Practice Quizzes
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-black/60 border border-white/10 text-[11px] text-gray-300 font-mono flex items-center gap-1">
                  <BookOpen className="w-3 h-3 text-primary" /> Study Guides
                </span>
              </div>
            </div>

            <div className="pt-6 border-t border-white/5 flex items-center justify-between text-xs text-primary font-medium mt-6">
              <span>Open Study Notebooks ({notebooks.length})</span>
              <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
            </div>
          </div>
        </div>

        {/* SECTION: NOTEBOOKLM RECENT NOTEBOOKS (Google NotebookLM Dashboard Layout) */}
        <div className="space-y-5 pt-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-[#E1E0CC] flex items-center gap-2">
                <span>Your Study Notebooks</span>
                <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-white/10 text-gray-300">
                  {notebooks.length}
                </span>
              </h2>
              <p className="text-xs text-gray-400 mt-0.5">
                Organized workspaces containing textbooks, lecture notes, audio podcasts, and flashcards
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-gray-500" />
                <input
                  type="text"
                  placeholder="Search notebooks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8.5 pr-3 py-1.5 bg-[#141414] border border-white/10 rounded-xl text-xs text-[#E1E0CC] placeholder:text-gray-500 focus:outline-none focus:border-primary w-48 sm:w-60"
                />
              </div>

              <button
                type="button"
                onClick={() => setIsCreatingModal(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary text-black font-semibold text-xs hover:brightness-110 transition-all cursor-pointer shadow-md"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>New Notebook</span>
              </button>
            </div>
          </div>

          {/* Notebooks Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* Create Card Button */}
            <div
              onClick={() => setIsCreatingModal(true)}
              className="rounded-2xl border-2 border-dashed border-white/15 hover:border-primary/60 bg-[#0d0d0d]/50 hover:bg-[#121212] p-6 flex flex-col items-center justify-center text-center gap-3 min-h-[190px] cursor-pointer transition-all group"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 group-hover:text-primary group-hover:border-primary/40 transition-colors">
                <Plus className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#E1E0CC] group-hover:text-primary transition-colors">
                  Create New Notebook
                </h3>
                <p className="text-xs text-gray-400 mt-1">Upload syllabus, PDF notes, or lecture transcripts</p>
              </div>
            </div>

            {/* Existing Notebooks */}
            {filteredNotebooks.map((nb) => (
              <div
                key={nb.id}
                onClick={() => onOpenStudyNotebook(nb.id)}
                className="rounded-2xl border border-white/10 bg-[#121212] p-5.5 flex flex-col justify-between hover:border-primary/50 transition-all cursor-pointer group shadow-md hover:shadow-xl relative"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    {nb.id === 'nb_dl_prep_2026' || nb.title?.toLowerCase().includes('deep learning') ? (
                      <div className="w-8 h-8 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
                        <BookOpen className="w-4 h-4" />
                      </div>
                    ) : (
                      <span className="text-2xl">{nb.emoji && nb.emoji !== '🧠' ? nb.emoji : '📚'}</span>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteNotebook(nb.id);
                      }}
                      className="p-1 rounded opacity-0 group-hover:opacity-100 text-gray-500 hover:text-red-400 hover:bg-white/5 transition-all cursor-pointer"
                      title="Delete notebook"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-[#E1E0CC] group-hover:text-primary transition-colors line-clamp-1">
                      {nb.title}
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed font-light mt-1 line-clamp-2">
                      {nb.description || 'No description provided.'}
                    </p>
                  </div>
                </div>

                {/* Footer metadata */}
                <div className="pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-gray-500 mt-4">
                  <span>{nb.sources?.length || 0} sources</span>
                  <span>{nb.notes?.length || 0} notes</span>
                  <span className="text-primary group-hover:translate-x-0.5 transition-transform">
                    Open &rarr;
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CREATE NEW NOTEBOOK MODAL */}
      {isCreatingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md rounded-3xl border border-white/15 bg-[#121212] p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="text-base font-semibold text-[#E1E0CC]">Create Study Notebook</h3>
              <button
                type="button"
                onClick={() => setIsCreatingModal(false)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-4">
              {/* Emoji selector */}
              <div>
                <label className="block text-xs font-mono uppercase text-gray-400 mb-1.5">
                  Notebook Icon
                </label>
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  {emojiOptions.map((em) => (
                    <button
                      key={em}
                      type="button"
                      onClick={() => setNewEmoji(em)}
                      className={`w-9 h-9 rounded-xl text-lg flex items-center justify-center transition-all cursor-pointer ${
                        newEmoji === em
                          ? 'bg-primary/20 border-2 border-primary scale-105'
                          : 'bg-white/5 border border-white/10 hover:bg-white/10'
                      }`}
                    >
                      {em}
                    </button>
                  ))}
                </div>
              </div>

              {/* Title */}
              <div>
                <label className="block text-xs font-mono uppercase text-gray-400 mb-1.5">
                  Notebook Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Distributed Systems Midterm Review"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-black border border-white/15 rounded-xl text-sm text-white focus:outline-none focus:border-primary"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-mono uppercase text-gray-400 mb-1.5">
                  Description / Topics
                </label>
                <textarea
                  rows={3}
                  placeholder="e.g. Raft consensus, Byzantine fault tolerance, Paxos, Vector clocks..."
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-black border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-primary"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCreatingModal(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-gray-300 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!newTitle.trim()}
                  className="px-5 py-2 rounded-xl bg-primary text-black font-semibold text-xs hover:brightness-110 disabled:opacity-40 cursor-pointer shadow-md"
                >
                  Create Notebook
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
