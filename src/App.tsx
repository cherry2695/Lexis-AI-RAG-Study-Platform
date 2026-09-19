import { useState, useEffect, type FormEvent } from 'react';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { VideoShowcaseSection } from './components/VideoShowcaseSection';
import { FeaturesSection } from './components/FeaturesSection';
import { JournalSection } from './components/JournalSection';
import { ContactSection } from './components/ContactSection';
import { AuthPage } from './components/AuthPage';
import { RAGWorkspace } from './components/rag/RAGWorkspace';
import { ServiceHub } from './components/ServiceHub';
import { StudyPlatformWorkspace } from './components/study/StudyPlatformWorkspace';
import { SAMPLE_STUDY_NOTEBOOKS } from './utils/sampleStudyData';
import type { StudyNotebook } from './types/study';
import { Check, X, Sparkles, Github } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'landing' | 'auth' | 'hub' | 'workspace' | 'study'>('landing');
  const [authInitialMode, setAuthInitialMode] = useState<'login' | 'signup'>('login');
  const [userEmail, setUserEmail] = useState('alex.morgan@lexis-demo.io');
  const [isLabModalOpen, setIsLabModalOpen] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Notebooks state with local storage persistence
  const [notebooks, setNotebooks] = useState<StudyNotebook[]>(() => {
    try {
      const saved = localStorage.getItem('lexis_study_notebooks');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((nb: StudyNotebook) =>
            nb.id === 'nb_dl_prep_2026' || nb.title?.toLowerCase().includes('deep learning')
              ? { ...nb, emoji: '' }
              : nb
          );
        }
      }
    } catch {}
    return SAMPLE_STUDY_NOTEBOOKS;
  });

  const [activeNotebookId, setActiveNotebookId] = useState<string>(() => {
    return SAMPLE_STUDY_NOTEBOOKS[0]?.id || 'nb_dl_prep_2026';
  });

  // Save notebooks on update
  useEffect(() => {
    try {
      localStorage.setItem('lexis_study_notebooks', JSON.stringify(notebooks));
    } catch {}
  }, [notebooks]);

  useEffect(() => {
    // Ensure fresh page load or refresh starts on landing if not explicitly routed
    if (window.location.hash) {
      const hash = window.location.hash;
      if (hash === '#login') {
        setAuthInitialMode('login');
        setCurrentPage('auth');
        return;
      }
      if (hash === '#hub') {
        setCurrentPage('hub');
        return;
      }
      if (hash === '#workspace') {
        setCurrentPage('workspace');
        return;
      }
      if (hash.startsWith('#study')) {
        setCurrentPage('study');
        return;
      }
    }
    setCurrentPage('landing');

    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#login') {
        setAuthInitialMode('login');
        setCurrentPage('auth');
      } else if (hash === '#signup') {
        setAuthInitialMode('signup');
        setCurrentPage('auth');
      } else if (hash === '#hub') {
        setCurrentPage('hub');
      } else if (hash === '#workspace') {
        setCurrentPage('workspace');
      } else if (hash.startsWith('#study')) {
        setCurrentPage('study');
      } else if (!hash || hash === '#' || hash === '#home') {
        setCurrentPage('landing');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateToAuth = (mode: 'login' | 'signup' = 'login') => {
    setAuthInitialMode(mode);
    setCurrentPage('auth');
    window.location.hash = mode;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = () => {
    setCurrentPage('landing');
    if (window.location.hash) {
      history.pushState('', document.title, window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoginSuccess = (email: string) => {
    setUserEmail(email || 'alex.morgan@lexis-demo.io');
    // Navigate user directly to the 2-services Hub Dashboard
    setCurrentPage('hub');
    window.location.hash = 'hub';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSignOut = () => {
    setCurrentPage('landing');
    if (window.location.hash) {
      history.pushState('', document.title, window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenRAG = () => {
    setCurrentPage('workspace');
    window.location.hash = 'workspace';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenStudyNotebook = (notebookId: string) => {
    setActiveNotebookId(notebookId);
    setCurrentPage('study');
    window.location.hash = `study/${notebookId}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHub = () => {
    setCurrentPage('hub');
    window.location.hash = 'hub';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCreateNewNotebook = (title: string, description: string, emoji = '📚') => {
    const newNb: StudyNotebook = {
      id: `nb_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      title,
      description,
      emoji,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      sources: [
        {
          id: `src_${Date.now()}`,
          title: 'Course_Syllabus_and_Overview.txt',
          type: 'notes',
          content: `${title} - Initial Course Material & Exam Preparation\n\nAdd your lecture notes, textbook chapters, or question banks here to generate interactive flashcards, audio overview podcasts, practice quizzes, and high-yield study guides.`,
          charCount: 240,
          isActive: true,
          uploadedAt: new Date().toISOString(),
        },
      ],
      notes: [
        {
          id: `note_${Date.now()}`,
          title: 'Exam Preparation Goals',
          content: `Goals for ${title}:\n1. Master core theoretical definitions and proofs.\n2. Review high-frequency exam traps.\n3. Complete practice quizzes with 90%+ accuracy.`,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          tags: ['Goals', 'ExamPrep'],
          pinned: true,
        },
      ],
    };

    setNotebooks((prev) => [newNb, ...prev]);
    handleOpenStudyNotebook(newNb.id);
  };

  const handleDeleteNotebook = (notebookId: string) => {
    setNotebooks((prev) => prev.filter((nb) => nb.id !== notebookId));
  };

  const handleUpdateNotebook = (updated: StudyNotebook) => {
    setNotebooks((prev) => prev.map((nb) => (nb.id === updated.id ? updated : nb)));
  };

  const handleJoinLabSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setIsSubmitted(true);
      setUserEmail(emailInput.trim());
      setTimeout(() => {
        setIsSubmitted(false);
        setIsLabModalOpen(false);
        setEmailInput('');
        // Direct to Hub
        setCurrentPage('hub');
        window.location.hash = 'hub';
      }, 1600);
    }
  };

  const activeNotebook =
    notebooks.find((nb) => nb.id === activeNotebookId) || notebooks[0] || SAMPLE_STUDY_NOTEBOOKS[0];

  // 1. SERVICE HUB VIEW (Post-login portal with RAG and Study Platform)
  if (currentPage === 'hub') {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key="hub-page-view"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="min-h-screen w-full"
        >
          <ServiceHub
            userEmail={userEmail}
            notebooks={notebooks}
            onOpenRAG={handleOpenRAG}
            onOpenStudyNotebook={handleOpenStudyNotebook}
            onCreateNewNotebook={handleCreateNewNotebook}
            onDeleteNotebook={handleDeleteNotebook}
            onSignOut={handleSignOut}
          />
        </motion.div>
      </AnimatePresence>
    );
  }

  // 2. NOTEBOOKLM STUDY PLATFORM WORKSPACE VIEW
  if (currentPage === 'study') {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={`study-view-${activeNotebook.id}`}
          initial={{ opacity: 0, scale: 0.99 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="h-screen w-full overflow-hidden"
        >
          <StudyPlatformWorkspace
            notebook={activeNotebook}
            onBackToDashboard={handleBackToHub}
            onUpdateNotebook={handleUpdateNotebook}
            userEmail={userEmail}
          />
        </motion.div>
      </AnimatePresence>
    );
  }

  // 3. RAG INTELLIGENCE WORKSPACE VIEW
  if (currentPage === 'workspace') {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key="workspace-view"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="h-screen w-full overflow-hidden"
        >
          <RAGWorkspace onSignOut={handleSignOut} onBackToHub={handleBackToHub} userEmail={userEmail} />
        </motion.div>
      </AnimatePresence>
    );
  }

  // 4. AUTH PAGE (LOGIN / SIGNUP)
  if (currentPage === 'auth') {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key="auth-page-view"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="h-screen w-full overflow-hidden"
        >
          <AuthPage
            onBackToHome={navigateToHome}
            onLoginSuccess={handleLoginSuccess}
            initialMode={authInitialMode}
          />
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <main
      id="lexis-landing-page"
      className="min-h-screen bg-black text-[#E1E0CC] selection:bg-[#DEDBC8] selection:text-black"
    >
      {/* SECTION 1: HERO */}
      <HeroSection
        onJoinClick={() => setIsLabModalOpen(true)}
        onLoginClick={() => navigateToAuth('login')}
      />

      {/* SECTION 2: ABOUT */}
      <AboutSection />

      {/* SECTION 3: VIDEO SHOWCASE */}
      <VideoShowcaseSection />

      {/* SECTION 4: FEATURES */}
      <FeaturesSection />

      {/* SECTION 5: JOURNAL / BLOG */}
      <JournalSection />

      {/* SECTION 6: CONTACT US */}
      <ContactSection />

      {/* Footer / Brand Signoff */}
      <footer
        id="lexis-footer"
        className="bg-black border-t border-white/[0.04] py-10 px-6 text-center text-xs text-gray-500 font-light"
      >
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="tracking-widest uppercase text-primary/60 text-[10px]">
            LEXIS AI &copy; {new Date().getFullYear()} — WORKSPACE RAG INTELLIGENCE
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setCurrentPage('workspace')}
              className="text-primary hover:underline transition-colors text-xs cursor-pointer font-mono"
            >
              Open RAG Workspace &rarr;
            </button>
            <a
              href="#hero-section"
              className="text-gray-400 hover:text-primary transition-colors text-xs"
            >
              Back to top
            </a>
            <span className="text-gray-700">&bull;</span>
            <a
              id="footer-github-link"
              href="https://github.com/cherry2695/Lexis-AI-Smart-Notes-RAG-Platform"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-primary transition-colors text-xs inline-flex items-center gap-1.5"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub Repository</span>
            </a>
          </div>
        </div>
      </footer>

      {/* Join The Lab / Access Modal */}
      {isLabModalOpen && (
        <div
          id="lab-modal-backdrop"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setIsLabModalOpen(false)}
        >
          <div
            id="lab-modal-content"
            className="bg-[#101010] border border-white/10 p-6 sm:p-8 rounded-3xl max-w-md w-full shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              id="lab-modal-close-button"
              onClick={() => setIsLabModalOpen(false)}
              className="absolute top-5 right-5 text-gray-400 hover:text-primary transition-colors p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-2 text-primary">
              <Sparkles className="w-4 h-4" />
              <span className="text-xs uppercase tracking-widest font-mono">
                Lexis AI Workspace
              </span>
            </div>

            <h3 className="text-2xl font-medium text-[#E1E0CC] tracking-tight mb-2">
              Instant Workspace Access
            </h3>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-6 font-light">
              Connect your workspace documents to Lexis AI’s intelligent RAG engine for real-time, context-aware analysis and zero-hallucination answers.
            </p>

            {isSubmitted ? (
              <div
                id="lab-modal-success"
                className="bg-[#212121] border border-primary/30 p-4 rounded-xl flex items-center gap-3 text-sm text-[#E1E0CC]"
              >
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
                  <Check className="w-4 h-4" />
                </div>
                <span>Provisioning workspace... Redirecting to RAG engine!</span>
              </div>
            ) : (
              <form onSubmit={handleJoinLabSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="lab-email-input"
                    className="block text-xs uppercase tracking-wider text-gray-400 mb-1.5"
                  >
                    Your Work Email
                  </label>
                  <input
                    id="lab-email-input"
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="w-full bg-[#212121] border border-white/10 rounded-xl px-4 py-3 text-sm text-[#E1E0CC] placeholder:text-[#E1E0CC]/40 focus:outline-none focus:border-primary/60 transition-colors"
                  />
                </div>
                <button
                  id="lab-modal-submit-btn"
                  type="submit"
                  className="w-full py-3 bg-primary text-black font-medium text-sm rounded-full cursor-pointer hover:bg-[#E1E0CC] transition-colors flex items-center justify-center gap-2"
                >
                  <span>Launch RAG Workspace</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
