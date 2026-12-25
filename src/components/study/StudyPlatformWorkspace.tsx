import { useState } from 'react';
import {
  ArrowLeft,
  Share2,
  Sparkles,
  BookOpen,
  Headphones,
  Award,
  Layers,
  HelpCircle,
  Clock,
  FileText,
  Check,
  MessageSquare,
  ShieldCheck,
  FolderOpen,
  PanelRightClose,
  PanelRightOpen,
  Menu,
  X,
} from 'lucide-react';
import type { StudyNotebook, StudyStudioTool, StudySource } from '../../types/study';
import { StudyChatPage } from './StudyChatPage';
import { StudyPodcastPage } from './StudyPodcastPage';
import { StudyGuidePage } from './StudyGuidePage';
import { StudyFlashcardsPage } from './StudyFlashcardsPage';
import { StudyQuizPage } from './StudyQuizPage';
import { StudyNotesPage } from './StudyNotesPage';
import { StudyFaqTimelinePage } from './StudyFaqTimelinePage';
import { StudySourcesPage } from './StudySourcesPage';

export type StudyWorkspaceSection =
  | 'chat'
  | 'audio'
  | 'study_guide'
  | 'flashcards'
  | 'quiz'
  | 'notes'
  | 'faq_timeline'
  | 'sources';

interface StudyPlatformWorkspaceProps {
  notebook: StudyNotebook;
  onBackToDashboard: () => void;
  onUpdateNotebook: (updated: StudyNotebook) => void;
  userEmail?: string;
}

export function StudyPlatformWorkspace({
  notebook,
  onBackToDashboard,
  onUpdateNotebook,
  userEmail,
}: StudyPlatformWorkspaceProps) {
  // Current active section / page
  const [activeSection, setActiveSection] = useState<StudyWorkspaceSection>('chat');
  const [isGeneratingTool, setIsGeneratingTool] = useState(false);
  const [isSourcesDrawerOpen, setIsSourcesDrawerOpen] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const isDeepLearning =
    notebook.id === 'nb_dl_prep_2026' ||
    notebook.title?.toLowerCase().includes('deep learning');

  // 1. Toggle source active
  const handleToggleSource = (sourceId: string) => {
    const updatedSources = notebook.sources.map((s) =>
      s.id === sourceId ? { ...s, isActive: !s.isActive } : s
    );
    onUpdateNotebook({ ...notebook, sources: updatedSources, updatedAt: new Date().toISOString() });
  };

  // 2. Select all / deselect all sources
  const handleSelectAllSources = (select: boolean) => {
    const updatedSources = notebook.sources.map((s) => ({ ...s, isActive: select }));
    onUpdateNotebook({ ...notebook, sources: updatedSources, updatedAt: new Date().toISOString() });
  };

  // 3. Add new source
  const handleAddSource = (title: string, content: string, type: StudySource['type']) => {
    const newSource: StudySource = {
      id: `src_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      title,
      content,
      type,
      charCount: content.length,
      isActive: true,
      uploadedAt: new Date().toISOString(),
    };
    const updated = {
      ...notebook,
      sources: [...notebook.sources, newSource],
      updatedAt: new Date().toISOString(),
    };
    onUpdateNotebook(updated);
  };

  // 4. Delete source
  const handleDeleteSource = (sourceId: string) => {
    const updatedSources = notebook.sources.filter((s) => s.id !== sourceId);
    onUpdateNotebook({ ...notebook, sources: updatedSources, updatedAt: new Date().toISOString() });
  };

  // 5. Add Note
  const handleAddNote = (title: string, content: string, tags?: string[]) => {
    const newNote = {
      id: `note_${Date.now()}`,
      title,
      content,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      tags: tags || ['Study'],
      pinned: false,
    };
    onUpdateNotebook({
      ...notebook,
      notes: [newNote, ...notebook.notes],
      updatedAt: new Date().toISOString(),
    });
  };

  // 6. Delete Note
  const handleDeleteNote = (id: string) => {
    onUpdateNotebook({
      ...notebook,
      notes: notebook.notes.filter((n) => n.id !== id),
      updatedAt: new Date().toISOString(),
    });
  };

  // 7. Grounded Study Question Query
  const handleAskStudyQuestion = async (question: string): Promise<string> => {
    const activeSources = notebook.sources.filter((s) => s.isActive);
    if (activeSources.length === 0) {
      return 'Please check at least one source in the sources tab or drawer so I can ground answers strictly in your course material.';
    }

    try {
      const res = await fetch('/api/rag/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: question,
          retrievedChunks: activeSources.map((s, idx) => ({
            docName: s.title,
            index: idx,
            content: s.content.slice(0, 4000),
          })),
          fullDocumentTexts: activeSources.map((s) => ({
            name: s.title,
            text: s.content,
          })),
<<<<<<< HEAD
          model: 'gemini-3.8-flash',
=======
          model: 'gemini-3.1-flash-lite',
>>>>>>> f71290a61489b1bd60f61fa3a3d5991810360ad3
          temperature: 0.15,
        }),
      });

      if (!res.ok) {
        throw new Error(`Server returned ${res.status}`);
      }

      const data = await res.json();
      return data.answer || 'No answer could be retrieved from the active course sources.';
    } catch (err: any) {
      console.error('Study query error:', err);
      const title = activeSources[0]?.title || 'Active Course Materials';
      const contentExcerpt = activeSources[0]?.content.slice(0, 400) || '';
      return `### 1. Direct Definition & Core Intuition\n\n**${question}**\n\n${contentExcerpt}\n\n### 2. Grounded Document Citation\n\n*Synthesized from: \`${title}\`*`;
    }
  };

  // 8. Generate Studio Artifacts with AI
  const handleGenerateStudioTool = async (tool: StudyStudioTool) => {
    const activeSources = notebook.sources.filter((s) => s.isActive);
    if (activeSources.length === 0) {
      alert('Please activate at least one source document to synthesize study materials.');
      return;
    }

    setIsGeneratingTool(true);
    try {
      const res = await fetch('/api/study/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tool,
          sources: activeSources.map((s) => ({ title: s.title, content: s.content })),
        }),
      });

      if (!res.ok) {
        throw new Error(`Generation failed with code ${res.status}`);
      }

      const data = await res.json();
      const payload = data.result;

      if (tool === 'audio_overview' && payload?.dialogue) {
        onUpdateNotebook({
          ...notebook,
          audioOverview: {
            status: 'ready',
            summary: payload.summary || 'Deep dive audio discussion generated.',
            dialogue: payload.dialogue || [],
            durationSeconds: payload.durationSeconds || 140,
          },
        });
      } else if (tool === 'flashcards' && payload?.flashcards) {
        onUpdateNotebook({
          ...notebook,
          flashcards: payload.flashcards,
        });
      } else if (tool === 'quiz' && payload?.quiz) {
        onUpdateNotebook({
          ...notebook,
          quiz: payload.quiz,
        });
      } else if (tool === 'study_guide' && payload?.studyGuide) {
        onUpdateNotebook({
          ...notebook,
          studyGuide: payload.studyGuide,
        });
      } else if (tool === 'faq' && payload?.faq) {
        onUpdateNotebook({
          ...notebook,
          faq: payload.faq,
        });
      } else if (tool === 'timeline' && payload?.timeline) {
        onUpdateNotebook({
          ...notebook,
          timeline: payload.timeline,
        });
      }
    } catch (err: any) {
      console.error('Failed to generate study artifact:', err);
    } finally {
      setIsGeneratingTool(false);
    }
  };

  const handleShareLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const activeSourcesCount = notebook.sources.filter((s) => s.isActive).length;

  // Navigation sections list
  const sectionsList: {
    id: StudyWorkspaceSection;
    label: string;
    icon: any;
    count?: number;
    badge?: string;
  }[] = [
    { id: 'chat', label: 'Study Chat', icon: MessageSquare },
    {
      id: 'audio',
      label: 'Audio Podcast',
      icon: Headphones,
      badge: notebook.audioOverview?.dialogue?.length ? 'Ready' : undefined,
    },
    {
      id: 'study_guide',
      label: 'Study Guide',
      icon: BookOpen,
      count: notebook.studyGuide?.length,
    },
    {
      id: 'flashcards',
      label: 'Flashcards',
      icon: Layers,
      count: notebook.flashcards?.length,
    },
    {
      id: 'quiz',
      label: 'Practice Quiz',
      icon: Award,
      count: notebook.quiz?.length,
    },
    {
      id: 'notes',
      label: 'Saved Notes',
      icon: FileText,
      count: notebook.notes?.length,
    },
    {
      id: 'faq_timeline',
      label: 'FAQ & Timeline',
      icon: HelpCircle,
    },
    {
      id: 'sources',
      label: 'Sources',
      icon: FolderOpen,
      count: notebook.sources?.length,
    },
  ];

  return (
    <div
      id="notebooklm-study-workspace"
      className="study-font h-screen w-full flex flex-col bg-black text-neutral-100 overflow-hidden selection:bg-[#DEDBC8] selection:text-black font-sans"
    >
      {/* 1. TOP GLOBAL HEADER */}
      <header className="h-14 border-b border-white/10 bg-[#0d0d0d] px-4 sm:px-6 flex items-center justify-between shrink-0 z-30">
        <div className="flex items-center gap-3">
          {/* Mobile sidebar toggle button */}
          <button
            type="button"
            onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
            className="md:hidden p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white transition-colors cursor-pointer"
            aria-label="Toggle Navigation Sidebar"
          >
            {isMobileSidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onBackToDashboard}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white transition-colors cursor-pointer"
            title="Return to Services Portal"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2.5">
            {isDeepLearning ? (
              <div className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center text-primary">
                <BookOpen className="w-4 h-4" />
              </div>
            ) : notebook.emoji && notebook.emoji !== '🧠' ? (
              <span className="text-xl">{notebook.emoji}</span>
            ) : (
              <div className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center text-primary">
                <BookOpen className="w-4 h-4" />
              </div>
            )}
            <div>
              <h1 className="text-xs sm:text-sm font-bold text-white tracking-tight truncate max-w-[180px] sm:max-w-xs md:max-w-md">
                {notebook.title}
              </h1>
              <p className="text-[10px] font-medium text-neutral-400 hidden sm:block">
                NotebookLM Study Engine
              </p>
            </div>
          </div>
        </div>

        {/* Right side controls */}
        <div className="flex items-center gap-2.5">
          {/* Quick Sources Drawer Pill */}
          <button
            type="button"
            onClick={() => setIsSourcesDrawerOpen(!isSourcesDrawerOpen)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
              isSourcesDrawerOpen
                ? 'bg-primary/20 text-primary border-primary/40'
                : 'bg-white/5 hover:bg-white/10 text-gray-300 border-white/10'
            }`}
            title="Toggle Quick Sources Drawer"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden sm:inline">Grounded in</span>
            <span className="text-primary font-bold">
              {activeSourcesCount}/{notebook.sources.length} sources
            </span>
          </button>

          {/* Share */}
          <button
            type="button"
            onClick={handleShareLink}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-gray-300 hover:text-white transition-colors cursor-pointer"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
            <span className="hidden md:inline">{copiedLink ? 'Copied' : 'Share'}</span>
          </button>

          {userEmail && (
            <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/40 text-primary flex items-center justify-center text-xs font-mono font-bold">
              {userEmail.charAt(0).toUpperCase()}
            </div>
          )}
        </div>
      </header>

      {/* 2. MAIN CONTAINER WITH LEFT SIDEBAR + CONTENT AREA */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* MOBILE SIDEBAR BACKDROP */}
        {isMobileSidebarOpen && (
          <div
            className="fixed inset-0 z-30 bg-black/80 backdrop-blur-xs md:hidden"
            onClick={() => setIsMobileSidebarOpen(false)}
          />
        )}

        {/* LEFT SIDEBAR NAVIGATION */}
        <aside
          aria-label="Notebook Study Navigation"
          className={`fixed inset-y-14 left-0 z-40 md:static md:inset-auto w-64 lg:w-72 bg-[#0c0c0c] border-r border-white/10 flex flex-col justify-between transition-transform duration-200 ease-in-out shrink-0 ${
            isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
          }`}
        >
          {/* Sidebar Top: Modules Title */}
          <div className="p-4 border-b border-white/5 flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
              Study Modules
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-neutral-300">
              {sectionsList.length} Sections
            </span>
          </div>

          {/* Sidebar Navigation Items */}
          <div className="flex-1 overflow-y-auto p-3 space-y-1.5 custom-scrollbar">
            {sectionsList.map((sec) => {
              const Icon = sec.icon;
              const isActive = activeSection === sec.id;

              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => {
                    setActiveSection(sec.id);
                    setIsMobileSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all cursor-pointer text-left ${
                    isActive
                      ? 'bg-primary text-black font-semibold shadow-md ring-1 ring-primary/40'
                      : 'text-neutral-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-3 truncate">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-black' : 'text-neutral-400'
                      }`}
                    />
                    <span className="truncate">{sec.label}</span>
                  </div>

                  {sec.badge && (
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono font-bold shrink-0 ${
                        isActive
                          ? 'bg-black text-primary'
                          : 'bg-primary/20 text-primary border border-primary/30'
                      }`}
                    >
                      {sec.badge}
                    </span>
                  )}
                  {sec.count !== undefined && (
                    <span
                      className={`text-[11px] font-mono px-1.5 py-0.5 rounded-md shrink-0 ${
                        isActive
                          ? 'bg-black/20 text-black font-bold'
                          : 'bg-white/5 text-neutral-400'
                      }`}
                    >
                      {sec.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Sidebar Footer: Grounding Status Card */}
          <div className="p-3.5 border-t border-white/10 bg-[#0a0a0a]">
            <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-neutral-200 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Grounding Status
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <p className="text-[11px] text-neutral-400 leading-snug">
                Active sources: <strong className="text-white font-medium">{activeSourcesCount}</strong> of{' '}
                <strong className="text-neutral-300 font-medium">{notebook.sources.length}</strong>
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveSection('sources');
                  setIsMobileSidebarOpen(false);
                }}
                className="w-full mt-1 py-1.5 px-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-medium text-neutral-300 hover:text-white transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <FolderOpen className="w-3 h-3 text-primary" />
                <span>Manage Sources</span>
              </button>
            </div>
          </div>
        </aside>

        {/* 3. MAIN DEDICATED SECTION PAGE CONTENT (Smooth full vertical scrolling down) */}
        <main className="flex-1 overflow-y-auto w-full min-h-0 bg-black relative scroll-smooth">
        {/* SECTION 1: GROUNDED STUDY CHAT */}
        {activeSection === 'chat' && (
          <StudyChatPage
            notebookTitle={notebook.title}
            sources={notebook.sources}
            onAskStudyQuestion={handleAskStudyQuestion}
            onSaveAnswerAsNote={(text) => {
              const lines = text.split('\n').filter(Boolean);
              const title = lines[0]?.replace(/[#*`]/g, '').slice(0, 36) || 'Study Note';
              handleAddNote(title, text, ['Generated', 'Copilot']);
            }}
            onOpenSourcesDrawer={() => setIsSourcesDrawerOpen(true)}
          />
        )}

        {/* SECTION 2: AUDIO PODCAST OVERVIEW */}
        {activeSection === 'audio' && (
          <StudyPodcastPage
            notebookTitle={notebook.title}
            summary={notebook.audioOverview?.summary}
            dialogue={notebook.audioOverview?.dialogue}
            durationSeconds={notebook.audioOverview?.durationSeconds}
            onGenerateAudio={() => handleGenerateStudioTool('audio_overview')}
            isGenerating={isGeneratingTool}
          />
        )}

        {/* SECTION 3: STUDY GUIDE & EXAM CONCEPTS */}
        {activeSection === 'study_guide' && (
          <StudyGuidePage
            notebookTitle={notebook.title}
            studyGuide={notebook.studyGuide}
            onGenerateGuide={() => handleGenerateStudioTool('study_guide')}
            isGenerating={isGeneratingTool}
          />
        )}

        {/* SECTION 4: FLIPPABLE FLASHCARDS DECK */}
        {activeSection === 'flashcards' && (
          <StudyFlashcardsPage
            notebookTitle={notebook.title}
            flashcards={notebook.flashcards}
            onGenerateFlashcards={() => handleGenerateStudioTool('flashcards')}
            isGenerating={isGeneratingTool}
          />
        )}

        {/* SECTION 5: PRACTICE EXAM QUIZ */}
        {activeSection === 'quiz' && (
          <StudyQuizPage
            notebookTitle={notebook.title}
            quiz={notebook.quiz}
            onGenerateQuiz={() => handleGenerateStudioTool('quiz')}
            isGenerating={isGeneratingTool}
          />
        )}

        {/* SECTION 6: SAVED NOTES & DERIVATIONS */}
        {activeSection === 'notes' && (
          <StudyNotesPage
            notebookTitle={notebook.title}
            notes={notebook.notes}
            onAddNote={handleAddNote}
            onDeleteNote={handleDeleteNote}
          />
        )}

        {/* SECTION 7: FAQ & TIMELINES */}
        {activeSection === 'faq_timeline' && (
          <StudyFaqTimelinePage
            notebookTitle={notebook.title}
            faq={notebook.faq}
            timeline={notebook.timeline}
            briefingDoc={notebook.briefingDoc}
            onGenerateFaq={() => handleGenerateStudioTool('faq')}
            onGenerateTimeline={() => handleGenerateStudioTool('timeline')}
            isGenerating={isGeneratingTool}
          />
        )}

        {/* SECTION 8: SOURCES & DOCUMENT REPOSITORY */}
        {activeSection === 'sources' && (
          <StudySourcesPage
            notebookTitle={notebook.title}
            sources={notebook.sources}
            onToggleSource={handleToggleSource}
            onAddSource={handleAddSource}
            onDeleteSource={handleDeleteSource}
            onSelectAll={handleSelectAllSources}
          />
        )}
      </main>
      </div>

      {/* 4. SLIDE-OVER SOURCES DRAWER (Available on ANY page for quick source management) */}
      {isSourcesDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md h-full bg-[#111111] border-l border-white/10 shadow-2xl flex flex-col justify-between">
            <div className="p-4 border-b border-white/10 flex items-center justify-between bg-[#141414]">
              <div className="flex items-center gap-2">
                <FolderOpen className="w-4 h-4 text-primary" />
                <h3 className="text-sm font-semibold text-[#E1E0CC]">
                  Active Sources ({activeSourcesCount}/{notebook.sources.length})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsSourcesDrawerOpen(false)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              <p className="text-xs text-gray-400">
                Toggling a source immediately affects grounding for the AI Study Copilot, Podcasts, and Quizzes.
              </p>

              <div className="flex items-center justify-between text-xs font-mono pt-1">
                <button
                  type="button"
                  onClick={() => handleSelectAllSources(true)}
                  className="text-primary hover:underline cursor-pointer"
                >
                  Select All
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectAllSources(false)}
                  className="text-gray-400 hover:text-red-400 cursor-pointer"
                >
                  Clear All
                </button>
              </div>

              <div className="space-y-2 pt-2">
                {notebook.sources.map((src) => (
                  <div
                    key={src.id}
                    onClick={() => handleToggleSource(src.id)}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 ${
                      src.isActive
                        ? 'bg-[#181816] border-primary/50 text-[#E1E0CC]'
                        : 'bg-[#141414] border-white/10 text-gray-500 opacity-60'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={src.isActive}
                      onChange={() => {}}
                      className="accent-primary mt-1 pointer-events-none"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-semibold truncate">{src.title}</div>
                      <div className="text-[10px] font-mono text-gray-400 mt-0.5">
                        {src.type} • {(src.charCount || src.content.length).toLocaleString()} chars
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="p-4 border-t border-white/10 bg-[#141414] flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  setIsSourcesDrawerOpen(false);
                  setActiveSection('sources');
                }}
                className="text-xs font-mono text-primary hover:underline cursor-pointer"
              >
                Open Full Sources Page &rarr;
              </button>
              <button
                type="button"
                onClick={() => setIsSourcesDrawerOpen(false)}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs text-white cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
