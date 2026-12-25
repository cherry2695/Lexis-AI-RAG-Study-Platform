import { useState, useEffect, useCallback } from 'react';
import {
  Sparkles,
  ArrowLeft,
  Sliders,
  Layers,
  Database,
  ShieldCheck,
  User,
  LogOut,
  HelpCircle,
  Cpu,
  Plus,
} from 'lucide-react';
import type { DocumentItem, RAGSettings, ChatMessage, ChatSession } from '../../types/rag';
import { getSampleDocuments } from '../../utils/sampleDocuments';
import { retrieveTopKChunks, chunkDocument, extractTextFromFile } from '../../utils/documentParser';
import { DocumentSidebar } from './DocumentSidebar';
import { ChatArea } from './ChatArea';
import { PipelineSettingsModal } from './PipelineSettingsModal';
import { ChunkInspectorModal } from './ChunkInspectorModal';

interface RAGWorkspaceProps {
  onSignOut: () => void;
  onBackToHub?: () => void;
  userEmail?: string;
}

const DEFAULT_SETTINGS: RAGSettings = {
  chunkSize: 500,
  chunkOverlap: 100,
  topK: 4,
<<<<<<< HEAD
  model: 'gemini-3.8-flash',
=======
  model: 'gemini-3.1-flash-lite',
>>>>>>> f71290a61489b1bd60f61fa3a3d5991810360ad3
  similarityThreshold: 0.12,
  temperature: 0.1,
  strictMode: true,
};

function createNewSessionObject(title = 'New Chat'): ChatSession {
  const timestamp = new Date().toISOString();
  return {
    id: `session_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    title,
    createdAt: timestamp,
    updatedAt: timestamp,
    messages: [],
  };
}

export function RAGWorkspace({ onSignOut, onBackToHub, userEmail = 'alex.morgan@lexis-demo.io' }: RAGWorkspaceProps) {
  const [settings, setSettings] = useState<RAGSettings>(() => {
    try {
      const saved = localStorage.getItem('lexis_rag_settings');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (
          parsed.model === 'gemini-2.5-flash' ||
          parsed.model === 'gemini-2.0-flash' ||
          parsed.model === 'gemini-1.5-flash' ||
          parsed.model === 'gemini-3.6-flash'
        ) {
          parsed.model = 'gemini-3.7-flash';
        } else if (parsed.model === 'gemini-2.0-flash-lite' || parsed.model === 'gemini-3.5-flash-lite') {
          parsed.model = 'gemini-3.1-flash-lite';
        }
        return parsed;
      }
      return DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  const [documents, setDocuments] = useState<DocumentItem[]>(() => {
    try {
      const saved = localStorage.getItem('lexis_rag_docs');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}
    return getSampleDocuments(DEFAULT_SETTINGS);
  });

  // Load chat sessions or create initial session
  const [sessions, setSessions] = useState<ChatSession[]>(() => {
    try {
      const savedSessions = localStorage.getItem('lexis_rag_sessions');
      if (savedSessions) {
        const parsed = JSON.parse(savedSessions);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }

      // Legacy fallback: convert old lexis_rag_messages into a session
      const legacySaved = localStorage.getItem('lexis_rag_messages');
      if (legacySaved) {
        const parsedLegacy = JSON.parse(legacySaved);
        if (Array.isArray(parsedLegacy) && parsedLegacy.length > 0) {
          const firstUserMsg = parsedLegacy.find((m: ChatMessage) => m.role === 'user');
          const title = firstUserMsg ? firstUserMsg.text.slice(0, 32) : 'Previous Chat';
          return [
            {
              id: `session_legacy_${Date.now()}`,
              title,
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
              messages: parsedLegacy,
            },
          ];
        }
      }
    } catch {}
    return [createNewSessionObject('New Chat')];
  });

  const [activeSessionId, setActiveSessionId] = useState<string>(() => {
    try {
      const savedActive = localStorage.getItem('lexis_active_session_id');
      if (savedActive) return savedActive;
    } catch {}
    return sessions[0]?.id || 'session_default';
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isInspectorOpen, setIsInspectorOpen] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('lexis_rag_settings', JSON.stringify(settings));
    } catch {}
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem('lexis_rag_docs', JSON.stringify(documents));
    } catch {}
  }, [documents]);

  useEffect(() => {
    try {
      localStorage.setItem('lexis_rag_sessions', JSON.stringify(sessions));
    } catch {}
  }, [sessions]);

  useEffect(() => {
    try {
      localStorage.setItem('lexis_active_session_id', activeSessionId);
    } catch {}
  }, [activeSessionId]);

  // Active session helper
  const activeSession = sessions.find((s) => s.id === activeSessionId) || sessions[0];
  const currentMessages = activeSession?.messages || [];

  // Chat Session Management Handlers
  const handleCreateNewChat = useCallback(() => {
    // If active session is already empty, just keep it active and focus
    if (activeSession && activeSession.messages.length === 0 && activeSession.title === 'New Chat') {
      return;
    }

    const newSession = createNewSessionObject('New Chat');
    setSessions((prev) => [newSession, ...prev]);
    setActiveSessionId(newSession.id);
  }, [activeSession]);

  const handleSelectSession = (id: string) => {
    setActiveSessionId(id);
  };

  const handleDeleteSession = (id: string) => {
    setSessions((prev) => {
      const remaining = prev.filter((s) => s.id !== id);
      if (remaining.length === 0) {
        const fresh = createNewSessionObject('New Chat');
        setActiveSessionId(fresh.id);
        return [fresh];
      }
      if (activeSessionId === id) {
        setActiveSessionId(remaining[0].id);
      }
      return remaining;
    });
  };

  const handleRenameSession = (id: string, newTitle: string) => {
    setSessions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, title: newTitle, updatedAt: new Date().toISOString() } : s))
    );
  };

  const handleClearAllSessions = () => {
    const fresh = createNewSessionObject('New Chat');
    setSessions([fresh]);
    setActiveSessionId(fresh.id);
  };

  const handleClearActiveChatMessages = () => {
    if (!activeSessionId) return;
    setSessions((prev) =>
      prev.map((s) => (s.id === activeSessionId ? { ...s, messages: [], updatedAt: new Date().toISOString() } : s))
    );
  };

  // Keyboard shortcut for New Chat (Ctrl+N or Cmd+N)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'n') {
        // Only trigger if not typing inside an input/textarea
        const tag = (e.target as HTMLElement)?.tagName;
        if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
          e.preventDefault();
          handleCreateNewChat();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleCreateNewChat]);

  // Handle re-chunking when settings change
  const handleSaveSettings = (newSettings: RAGSettings, shouldReindex: boolean) => {
    setSettings(newSettings);
    if (shouldReindex) {
      setDocuments((prevDocs) =>
        prevDocs.map((doc) => ({
          ...doc,
          chunks: chunkDocument(doc.id, doc.name, doc.text, newSettings.chunkSize, newSettings.chunkOverlap),
        }))
      );
    }
  };

  const handleAddDocument = (newDoc: DocumentItem) => {
    setDocuments((prev) => [newDoc, ...prev]);
  };

  const handleToggleDocument = (id: string) => {
    setDocuments((prev) =>
      prev.map((d) => (d.id === id ? { ...d, isActive: !d.isActive } : d))
    );
  };

  const handleDeleteDocument = (id: string) => {
    setDocuments((prev) => prev.filter((d) => d.id !== id));
  };

  const handleResetSampleDocs = () => {
    const samples = getSampleDocuments(settings);
    setDocuments(samples);
  };

  // Quick file upload handler for Chat Area attachment button
  const handleUploadFile = async (file: File) => {
    try {
      const { text, type } = await extractTextFromFile(file);
      if (!text || text.trim().length === 0) return;
      const docId = `doc_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      const chunks = chunkDocument(docId, file.name, text, settings.chunkSize, settings.chunkOverlap);

      const newDoc: DocumentItem = {
        id: docId,
        name: file.name,
        type,
        size: file.size,
        text,
        chunks,
        uploadedAt: new Date().toISOString(),
        wordCount: text.split(/\s+/).filter(Boolean).length,
        charCount: text.length,
        summary: `Extracted ${chunks.length} chunks from ${file.name}. Ready for RAG retrieval.`,
        isActive: true,
      };

      handleAddDocument(newDoc);
    } catch (err) {
      console.error('Quick file upload error:', err);
    }
  };

  // Main RAG execution pipeline
  const handleSendMessage = async (query: string) => {
    const userMsg: ChatMessage = {
      id: `msg_user_${Date.now()}`,
      role: 'user',
      text: query,
      timestamp: new Date().toISOString(),
    };

    const targetSessionId = activeSessionId;

    // Append user message & auto-generate title if this is the first message
    setSessions((prev) =>
      prev.map((s) => {
        if (s.id === targetSessionId) {
          const isFirstMessage = s.messages.length === 0 || s.title === 'New Chat' || s.title === 'Untitled';
          const newTitle = isFirstMessage
            ? query.length > 36
              ? `${query.slice(0, 34)}...`
              : query
            : s.title;

          return {
            ...s,
            title: newTitle,
            updatedAt: new Date().toISOString(),
            messages: [...s.messages, userMsg],
          };
        }
        return s;
      })
    );

    setIsLoading(true);
    const startTime = Date.now();

    try {
      const activeDocuments = documents.filter((d) => d.isActive);
      if (activeDocuments.length === 0) {
        const noDocMsg: ChatMessage = {
          id: `msg_asst_${Date.now()}`,
          role: 'assistant',
          text: 'Answer not found in uploaded documents. Please upload or activate at least one document in the Knowledge Base tab in the sidebar to search.',
          timestamp: new Date().toISOString(),
          retrievedChunks: [],
          latencyMs: Date.now() - startTime,
          modelUsed: settings.model,
          isNotFound: true,
        };

        setSessions((prev) =>
          prev.map((s) => (s.id === targetSessionId ? { ...s, messages: [...s.messages, noDocMsg] } : s))
        );
        setIsLoading(false);
        return;
      }

      // Step 1: Retrieve Top-K Chunks via Vector Similarity + Keyword Boost
      const retrievedChunks = retrieveTopKChunks(
        query,
        documents,
        settings.topK,
        settings.similarityThreshold
      );

      // Collect full document text snapshots for grounding
      const fullDocumentTexts = activeDocuments.map((d) => ({
        name: d.name,
        text: d.text.slice(0, 40000),
      }));

      // Step 2: Send query + context to Server RAG Endpoint
      const response = await fetch('/api/rag/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query,
          retrievedChunks,
          fullDocumentTexts,
          model: settings.model,
          temperature: settings.temperature,
        }),
      });

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();

      const assistantMsg: ChatMessage = {
        id: `msg_asst_${Date.now()}`,
        role: 'assistant',
        text: data.answer || 'Answer not found in uploaded documents',
        timestamp: new Date().toISOString(),
        retrievedChunks: data.retrievedChunks && data.retrievedChunks.length > 0 ? data.retrievedChunks : retrievedChunks,
        latencyMs: data.latencyMs || Date.now() - startTime,
        modelUsed: data.modelUsed || settings.model,
        isNotFound: !data.isFound || data.answer === 'Answer not found in uploaded documents',
      };

      setSessions((prev) =>
        prev.map((s) => (s.id === targetSessionId ? { ...s, messages: [...s.messages, assistantMsg] } : s))
      );
    } catch (err: any) {
      console.error('RAG query failed:', err);

      const fallbackMsg: ChatMessage = {
        id: `msg_asst_${Date.now()}`,
        role: 'assistant',
        text: 'Answer not found in uploaded documents',
        timestamp: new Date().toISOString(),
        retrievedChunks: [],
        latencyMs: Date.now() - startTime,
        modelUsed: settings.model,
        isNotFound: true,
      };

      setSessions((prev) =>
        prev.map((s) => (s.id === targetSessionId ? { ...s, messages: [...s.messages, fallbackMsg] } : s))
      );
    } finally {
      setIsLoading(false);
    }
  };

  const totalChunksCount = documents.reduce((acc, d) => acc + d.chunks.length, 0);

  return (
    <div
      id="rag-workspace-root"
      className="h-screen max-h-screen w-full flex flex-col bg-black text-[#E1E0CC] overflow-hidden select-none"
    >
      {/* Top Workspace Bar */}
      <header
        id="rag-top-bar"
        className="h-14 border-b border-white/10 bg-[#0a0a0a] px-4 sm:px-6 flex items-center justify-between shrink-0 z-30"
      >
        {/* Left: Brand & Title & Quick New Chat button */}
        <div className="flex items-center gap-3">
          {onBackToHub && (
            <button
              type="button"
              onClick={onBackToHub}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white transition-colors cursor-pointer"
              title="Return to Services Portal"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}

          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-base sm:text-lg text-[#E1E0CC] tracking-tight">
              Lexis AI
            </span>
            <span className="text-primary text-sm font-bold leading-none">*</span>
          </div>

          <span className="text-white/20">/</span>

          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-primary/10 border border-primary/20 text-primary text-[10px] font-mono font-medium tracking-wide">
              RAG WORKSPACE
            </span>
          </div>
        </div>

        {/* Right: Controls & User Profile */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Sign Out Button */}
          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-red-500/15 text-xs text-gray-300 hover:text-red-300 border border-white/10 hover:border-red-500/30 transition-all cursor-pointer shadow-sm"
            title="Sign out of workspace"
          >
            <LogOut className="w-3.5 h-3.5 text-red-400" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>

          {/* Settings Shortcut */}
          <button
            type="button"
            onClick={() => setIsSettingsOpen(true)}
            className="p-1.5 rounded-lg border border-white/10 hover:border-primary/40 bg-white/5 hover:bg-white/10 text-primary/80 hover:text-primary transition-colors cursor-pointer"
            title="Configure RAG Pipeline"
          >
            <Sliders className="w-4 h-4" />
          </button>

          {/* User Profile Badge */}
          <div className="flex items-center gap-2 pl-2 border-l border-white/10">
            <div className="w-7 h-7 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary text-xs font-mono font-bold">
              {userEmail.charAt(0).toUpperCase()}
            </div>
            <div className="hidden md:block text-left font-mono">
              <div className="text-[11px] font-medium text-[#E1E0CC] leading-none truncate max-w-[120px]">
                {userEmail.split('@')[0]}
              </div>
              <div className="text-[9px] text-emerald-400 leading-tight">Connected</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Workspace Body */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden relative">
        {/* Unified Sidebar: Chat History + Document Knowledge Base */}
        <DocumentSidebar
          sessions={sessions}
          activeSessionId={activeSessionId}
          onSelectSession={handleSelectSession}
          onCreateNewChat={handleCreateNewChat}
          onDeleteSession={handleDeleteSession}
          onRenameSession={handleRenameSession}
          onClearAllSessions={handleClearAllSessions}
          documents={documents}
          settings={settings}
          onAddDocument={handleAddDocument}
          onToggleDocument={handleToggleDocument}
          onDeleteDocument={handleDeleteDocument}
          onOpenSettings={() => setIsSettingsOpen(true)}
          onOpenInspector={() => setIsInspectorOpen(true)}
          onResetSampleDocs={handleResetSampleDocs}
        />

        {/* Query & Chat Main Area */}
        <ChatArea
          messages={currentMessages}
          documents={documents}
          settings={settings}
          activeSessionTitle={activeSession?.title || 'New Chat'}
          onCreateNewChat={handleCreateNewChat}
          onRenameActiveSession={(newTitle) => handleRenameSession(activeSessionId, newTitle)}
          onSendMessage={handleSendMessage}
          onClearChat={handleClearActiveChatMessages}
          isLoading={isLoading}
          onOpenInspector={() => setIsInspectorOpen(true)}
          onOpenSettings={() => setIsSettingsOpen(true)}
          onUploadFile={handleUploadFile}
        />
      </div>

      {/* Modals */}
      {isSettingsOpen && (
        <PipelineSettingsModal
          settings={settings}
          onSave={handleSaveSettings}
          onClose={() => setIsSettingsOpen(false)}
          totalChunks={totalChunksCount}
        />
      )}

      {isInspectorOpen && (
        <ChunkInspectorModal
          documents={documents}
          onClose={() => setIsInspectorOpen(false)}
        />
      )}
    </div>
  );
}

