import { useState, useMemo } from 'react';
import {
  MessageSquare,
  Plus,
  Trash2,
  Edit2,
  Check,
  X,
  Search,
  Clock,
  Sparkles,
} from 'lucide-react';
import type { ChatSession } from '../../types/rag';

interface ChatHistoryListProps {
  sessions: ChatSession[];
  activeSessionId: string;
  onSelectSession: (id: string) => void;
  onCreateNewChat: () => void;
  onDeleteSession: (id: string) => void;
  onRenameSession: (id: string, newTitle: string) => void;
  onClearAllSessions: () => void;
}

export function ChatHistoryList({
  sessions,
  activeSessionId,
  onSelectSession,
  onCreateNewChat,
  onDeleteSession,
  onRenameSession,
  onClearAllSessions,
}: ChatHistoryListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [editingSessionId, setEditingSessionId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [sessionToDelete, setSessionToDelete] = useState<string | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const filteredSessions = useMemo(() => {
    if (!searchQuery.trim()) return sessions;
    const q = searchQuery.toLowerCase();
    return sessions.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.messages.some((m) => m.text.toLowerCase().includes(q))
    );
  }, [sessions, searchQuery]);

  const handleStartRename = (session: ChatSession, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingSessionId(session.id);
    setEditTitle(session.title);
  };

  const handleSaveRename = (id: string, e?: React.MouseEvent | React.FormEvent) => {
    if (e) e.stopPropagation();
    if (editTitle.trim()) {
      onRenameSession(id, editTitle.trim());
    }
    setEditingSessionId(null);
  };

  const handleCancelRename = (e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingSessionId(null);
  };

  const formatRelativeTime = (isoString: string) => {
    try {
      const date = new Date(isoString);
      const now = new Date();
      const diffMs = now.getTime() - date.getTime();
      const diffSecs = Math.floor(diffMs / 1000);
      const diffMins = Math.floor(diffSecs / 60);
      const diffHours = Math.floor(diffMins / 60);
      const diffDays = Math.floor(diffHours / 24);

      if (diffSecs < 60) return 'Just now';
      if (diffMins < 60) return `${diffMins}m ago`;
      if (diffHours < 24) return `${diffHours}h ago`;
      if (diffDays === 1) return 'Yesterday';
      if (diffDays < 7) return `${diffDays}d ago`;
      return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    } catch {
      return '';
    }
  };

  return (
    <div id="chat-history-container" className="flex-1 flex flex-col h-full overflow-hidden select-none">
      {/* Top "+ New Chat" Button (ChatGPT Style) */}
      <div className="p-3 pb-2">
        <button
          type="button"
          id="btn-new-chat-sidebar"
          onClick={onCreateNewChat}
          className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-primary/15 hover:bg-primary/25 border border-primary/30 hover:border-primary/50 text-[#E1E0CC] font-medium text-xs transition-all shadow-sm group cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-lg bg-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
              <Plus className="w-3.5 h-3.5" />
            </div>
            <span>New Chat</span>
          </div>
          <span className="text-[10px] font-mono text-primary/70 bg-black/40 px-1.5 py-0.5 rounded border border-white/10">
            Ctrl + N
          </span>
        </button>
      </div>

      {/* Search Bar if multiple chats */}
      {sessions.length > 2 && (
        <div className="px-3 pb-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              id="search-chat-history"
              placeholder="Search chat history..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-[#141414] border border-white/10 text-xs text-[#E1E0CC] placeholder-gray-500 focus:outline-none focus:border-primary/40 text-[11px]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Chat History Sessions List */}
      <div className="flex-1 overflow-y-auto custom-scrollbar px-3 py-1 space-y-1.5">
        <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-gray-500 px-1 py-1">
          <span>Recent Conversations</span>
          <span className="text-primary/70">{sessions.length} chats</span>
        </div>

        {filteredSessions.length === 0 ? (
          <div className="py-8 text-center text-gray-600 text-xs font-mono">
            <MessageSquare className="w-6 h-6 mx-auto mb-1.5 opacity-30 text-primary" />
            <p>{searchQuery ? 'No matching conversations' : 'No past conversations'}</p>
            <p className="text-[10px] text-gray-500 mt-0.5">
              {searchQuery ? 'Try another keyword' : 'Start asking questions above'}
            </p>
          </div>
        ) : (
          filteredSessions.map((session) => {
            const isActive = session.id === activeSessionId;
            const isEditing = session.id === editingSessionId;
            const isConfirmDelete = session.id === sessionToDelete;

            return (
              <div
                key={session.id}
                id={`chat-session-item-${session.id}`}
                onClick={() => !isEditing && onSelectSession(session.id)}
                className={`group relative p-2.5 rounded-xl border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#181818] border-primary/40 text-[#E1E0CC] shadow-md'
                    : 'bg-[#111111]/70 hover:bg-[#151515] border-white/5 hover:border-white/15 text-gray-400 hover:text-[#E1E0CC]'
                }`}
              >
                {isEditing ? (
                  /* Inline Title Edit Form */
                  <form
                    onSubmit={(e) => handleSaveRename(session.id, e)}
                    className="flex items-center gap-1.5"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      autoFocus
                      className="flex-1 px-2 py-1 text-xs rounded bg-black border border-primary text-[#E1E0CC] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="p-1 rounded bg-primary/20 text-primary hover:bg-primary/30"
                      title="Save"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleCancelRename}
                      className="p-1 rounded bg-white/10 text-gray-400 hover:bg-white/20 hover:text-gray-200"
                      title="Cancel"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </form>
                ) : isConfirmDelete ? (
                  /* Inline Delete Confirmation */
                  <div
                    className="flex items-center justify-between p-1 text-xs"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span className="text-[11px] text-red-300 font-medium">Delete chat?</span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteSession(session.id);
                          setSessionToDelete(null);
                        }}
                        className="px-2 py-0.5 rounded bg-red-600 hover:bg-red-500 text-white text-[10px] font-semibold transition-colors"
                      >
                        Delete
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSessionToDelete(null);
                        }}
                        className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-gray-300 text-[10px] transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Standard Chat Row */
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 truncate min-w-0 flex-1">
                      <div
                        className={`p-1.5 rounded-lg shrink-0 ${
                          isActive
                            ? 'bg-primary/20 text-primary border border-primary/30'
                            : 'bg-black/60 text-gray-500 border border-white/5 group-hover:text-primary/70'
                        }`}
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                      </div>
                      <div className="truncate flex-1">
                        <h4
                          className={`text-xs font-medium truncate ${
                            isActive ? 'text-[#E1E0CC]' : 'text-gray-300 group-hover:text-[#E1E0CC]'
                          }`}
                          title={session.title}
                        >
                          {session.title}
                        </h4>
                        <div className="flex items-center gap-2 text-[10px] font-mono text-gray-500 mt-0.5">
                          <span>{formatRelativeTime(session.updatedAt || session.createdAt)}</span>
                          <span>•</span>
                          <span>
                            {session.messages.length}{' '}
                            {session.messages.length === 1 ? 'msg' : 'msgs'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Actions on Hover or Active */}
                    <div
                      className={`flex items-center gap-0.5 transition-opacity ${
                        isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={(e) => handleStartRename(session, e)}
                        title="Rename chat"
                        className="p-1 rounded-md text-gray-500 hover:text-primary hover:bg-white/5 transition-colors cursor-pointer"
                      >
                        <Edit2 className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSessionToDelete(session.id);
                        }}
                        title="Delete chat"
                        className="p-1 rounded-md text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Clear All History Footer */}
      {sessions.length > 1 && (
        <div className="p-2.5 border-t border-white/10 bg-[#0e0e0e] shrink-0">
          {showClearConfirm ? (
            <div className="p-2 rounded-lg bg-red-950/40 border border-red-800/40 space-y-1.5 text-center">
              <p className="text-[11px] text-red-300 font-medium">Delete all conversations?</p>
              <div className="flex items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClearAllSessions();
                    setShowClearConfirm(false);
                  }}
                  className="px-2.5 py-1 rounded bg-red-600 hover:bg-red-500 text-white text-[10px] font-semibold transition-colors cursor-pointer"
                >
                  Yes, Clear All
                </button>
                <button
                  type="button"
                  onClick={() => setShowClearConfirm(false)}
                  className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-gray-300 text-[10px] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setShowClearConfirm(true)}
              className="w-full flex items-center justify-center gap-1.5 py-1.5 text-[11px] font-mono text-gray-500 hover:text-red-400 hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
            >
              <Trash2 className="w-3 h-3" />
              <span>Clear Chat History</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
