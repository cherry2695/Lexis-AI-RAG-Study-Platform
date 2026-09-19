import { useState, useRef, type DragEvent, type ChangeEvent } from 'react';
import {
  Upload,
  FileText,
  FileCode,
  Trash2,
  Check,
  Eye,
  Sliders,
  Layers,
  Database,
  Plus,
  AlertCircle,
  Sparkles,
  MessageSquare,
  FolderOpen,
} from 'lucide-react';
import type { DocumentItem, RAGSettings, ChatSession } from '../../types/rag';
import { extractTextFromFile, chunkDocument } from '../../utils/documentParser';
import { ChatHistoryList } from './ChatHistoryList';

interface DocumentSidebarProps {
  // Chat History Props
  sessions: ChatSession[];
  activeSessionId: string;
  onSelectSession: (id: string) => void;
  onCreateNewChat: () => void;
  onDeleteSession: (id: string) => void;
  onRenameSession: (id: string, newTitle: string) => void;
  onClearAllSessions: () => void;

  // Document Knowledge Base Props
  documents: DocumentItem[];
  settings: RAGSettings;
  onAddDocument: (doc: DocumentItem) => void;
  onToggleDocument: (id: string) => void;
  onDeleteDocument: (id: string) => void;
  onOpenSettings: () => void;
  onOpenInspector: () => void;
  onResetSampleDocs: () => void;
}

export function DocumentSidebar({
  sessions,
  activeSessionId,
  onSelectSession,
  onCreateNewChat,
  onDeleteSession,
  onRenameSession,
  onClearAllSessions,
  documents,
  settings,
  onAddDocument,
  onToggleDocument,
  onDeleteDocument,
  onOpenSettings,
  onOpenInspector,
  onResetSampleDocs,
}: DocumentSidebarProps) {
  const [activeTab, setActiveTab] = useState<'chats' | 'docs'>('chats');
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setIsProcessing(true);
    setErrorMessage(null);

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const { text, type } = await extractTextFromFile(file);

        if (!text || text.trim().length === 0) {
          throw new Error(`Could not extract readable text from "${file.name}". Ensure the file is not empty or corrupted.`);
        }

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

        onAddDocument(newDoc);
      }
    } catch (err: any) {
      console.error('File parsing error:', err);
      setErrorMessage(err.message || 'Error processing uploaded file.');
    } finally {
      setIsProcessing(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    handleFiles(e.target.files);
  };

  const totalActiveChunks = documents
    .filter((d) => d.isActive)
    .reduce((sum, d) => sum + d.chunks.length, 0);

  return (
    <aside
      id="rag-document-sidebar"
      className="w-full md:w-80 lg:w-96 bg-[#0c0c0c] border-r border-white/10 flex flex-col h-full shrink-0 select-none"
    >
      {/* Top Segmented Navigation (Chats vs Knowledge Base) */}
      <div className="p-3 border-b border-white/10 bg-[#090909]">
        <div className="grid grid-cols-2 gap-1.5 p-1 bg-black/60 rounded-xl border border-white/10">
          <button
            type="button"
            id="tab-btn-chats"
            onClick={() => setActiveTab('chats')}
            className={`flex items-center justify-center gap-2 py-1.5 px-3 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              activeTab === 'chats'
                ? 'bg-primary/20 text-primary border border-primary/30 shadow-sm'
                : 'text-gray-400 hover:text-[#E1E0CC] hover:bg-white/5 border border-transparent'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Chats</span>
            <span
              className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                activeTab === 'chats'
                  ? 'bg-primary text-black font-semibold'
                  : 'bg-white/10 text-gray-400'
              }`}
            >
              {sessions.length}
            </span>
          </button>

          <button
            type="button"
            id="tab-btn-docs"
            onClick={() => setActiveTab('docs')}
            className={`flex items-center justify-center gap-2 py-1.5 px-3 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              activeTab === 'docs'
                ? 'bg-primary/20 text-primary border border-primary/30 shadow-sm'
                : 'text-gray-400 hover:text-[#E1E0CC] hover:bg-white/5 border border-transparent'
            }`}
          >
            <Database className="w-3.5 h-3.5" />
            <span>Knowledge</span>
            <span
              className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                activeTab === 'docs'
                  ? 'bg-primary text-black font-semibold'
                  : 'bg-white/10 text-gray-400'
              }`}
            >
              {documents.filter((d) => d.isActive).length}/{documents.length}
            </span>
          </button>
        </div>
      </div>

      {/* Content based on selected Tab */}
      {activeTab === 'chats' ? (
        <ChatHistoryList
          sessions={sessions}
          activeSessionId={activeSessionId}
          onSelectSession={onSelectSession}
          onCreateNewChat={onCreateNewChat}
          onDeleteSession={onDeleteSession}
          onRenameSession={onRenameSession}
          onClearAllSessions={onClearAllSessions}
        />
      ) : (
        /* Documents Tab View */
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Top Document Header */}
          <div className="p-3.5 border-b border-white/10 flex items-center justify-between">
            <div>
              <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#E1E0CC]">
                Document Index
              </h3>
              <div className="text-[10px] text-primary/70 font-mono">
                {totalActiveChunks} active chunks ({documents.filter((d) => d.isActive).length}/{documents.length} docs active)
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                title="Inspect Vector Chunks"
                onClick={onOpenInspector}
                className="p-1.5 rounded-lg border border-white/10 hover:border-primary/40 bg-white/5 hover:bg-white/10 text-primary/80 hover:text-primary transition-all cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                title="RAG Pipeline Settings"
                onClick={onOpenSettings}
                className="p-1.5 rounded-lg border border-white/10 hover:border-primary/40 bg-white/5 hover:bg-white/10 text-primary/80 hover:text-primary transition-all cursor-pointer"
              >
                <Sliders className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Drag and Drop Upload Area */}
          <div className="p-3.5 border-b border-white/10">
            <div
              id="rag-dropzone"
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-3.5 text-center cursor-pointer transition-all duration-200 ${
                isDragging
                  ? 'border-primary bg-primary/10'
                  : 'border-white/15 hover:border-primary/50 bg-[#121212] hover:bg-[#161616]'
              }`}
            >
              <input
                ref={fileInputRef}
                id="rag-file-input"
                type="file"
                multiple
                accept=".pdf,.txt,.docx,.md,.csv,.json"
                onChange={handleFileInputChange}
                className="hidden"
              />

              <div className="w-8 h-8 mx-auto rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-1.5">
                <Upload className="w-3.5 h-3.5" />
              </div>

              <p className="text-xs font-medium text-[#E1E0CC] mb-0.5">
                {isProcessing ? 'Extracting & Chunking...' : 'Upload PDF, TXT, or DOCX'}
              </p>
              <p className="text-[10px] text-gray-500 font-mono">
                Drag & drop or browse files
              </p>

              <div className="mt-2 flex items-center justify-center gap-1.5">
                <span className="px-1.5 py-0.5 rounded bg-black/60 border border-white/10 text-[9px] font-mono text-primary/80">
                  PDF
                </span>
                <span className="px-1.5 py-0.5 rounded bg-black/60 border border-white/10 text-[9px] font-mono text-primary/80">
                  TXT
                </span>
                <span className="px-1.5 py-0.5 rounded bg-black/60 border border-white/10 text-[9px] font-mono text-primary/80">
                  DOCX
                </span>
              </div>
            </div>

            {errorMessage && (
              <div className="mt-2 p-2 rounded-xl bg-red-950/40 border border-red-800/40 flex items-center gap-2 text-xs text-red-300">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span className="text-[11px] leading-tight">{errorMessage}</span>
              </div>
            )}
          </div>

          {/* Document List */}
          <div className="flex-1 overflow-y-auto custom-scrollbar p-3.5 space-y-2">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-gray-500 px-1">
              <span>Uploaded Artifacts</span>
              <button
                type="button"
                onClick={onResetSampleDocs}
                className="text-[10px] text-primary/70 hover:text-primary underline cursor-pointer"
              >
                Reset sample docs
              </button>
            </div>

            {documents.length === 0 ? (
              <div className="py-10 text-center text-gray-600 text-xs font-mono">
                <FileCode className="w-7 h-7 mx-auto mb-1.5 opacity-40 text-primary" />
                <p>No documents uploaded yet.</p>
                <p className="text-[10px] text-gray-500 mt-0.5">Upload a PDF to begin querying.</p>
              </div>
            ) : (
              documents.map((doc) => (
                <div
                  key={doc.id}
                  className={`p-2.5 rounded-xl border transition-all ${
                    doc.isActive
                      ? 'bg-[#141414] border-white/15'
                      : 'bg-[#0f0f0f] border-white/5 opacity-50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5 truncate">
                      <div className="p-1.5 rounded-lg bg-black border border-white/10 text-primary shrink-0 mt-0.5">
                        <FileText className="w-3.5 h-3.5" />
                      </div>
                      <div className="truncate">
                        <h4 className="text-xs font-medium text-[#E1E0CC] truncate" title={doc.name}>
                          {doc.name}
                        </h4>
                        <div className="flex items-center gap-1.5 text-[10px] font-mono text-gray-400 mt-0.5">
                          <span className="uppercase text-primary/80">{doc.type}</span>
                          <span>•</span>
                          <span>{doc.chunks.length} chunks</span>
                          <span>•</span>
                          <span>{Math.round(doc.size / 1024)} KB</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      {/* Toggle Active Switch */}
                      <button
                        type="button"
                        title={doc.isActive ? 'Disable in vector index' : 'Enable in vector index'}
                        onClick={() => onToggleDocument(doc.id)}
                        className={`w-6 h-6 rounded-md flex items-center justify-center transition-colors cursor-pointer ${
                          doc.isActive
                            ? 'bg-primary/20 text-primary border border-primary/40'
                            : 'bg-black/50 text-gray-600 border border-white/10'
                        }`}
                      >
                        <Check className={`w-3 h-3 ${doc.isActive ? 'opacity-100' : 'opacity-0'}`} />
                      </button>

                      {/* Delete Button */}
                      <button
                        type="button"
                        title="Remove document from index"
                        onClick={() => onDeleteDocument(doc.id)}
                        className="w-6 h-6 rounded-md flex items-center justify-center text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Pipeline Summary Footer */}
          <div className="p-3 border-t border-white/10 bg-[#0e0e0e] text-[10px] font-mono text-gray-400 space-y-1">
            <div className="flex items-center justify-between">
              <span>Chunk Size / Overlap:</span>
              <span className="text-primary font-medium">{settings.chunkSize}c / {settings.chunkOverlap}c</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Top-K Retrieval:</span>
              <span className="text-primary font-medium">K = {settings.topK}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Target Engine:</span>
              <span className="text-primary font-medium">{settings.model}</span>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}

