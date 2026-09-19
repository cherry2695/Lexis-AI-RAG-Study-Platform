import { useState, useRef, useEffect } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Sparkles,
  Headphones,
  RefreshCw,
  Clock,
  User,
  Radio,
  Share2,
  Check,
  Flame,
  BookOpen,
} from 'lucide-react';
import type { AudioPodcastDialogue } from '../../types/study';

interface StudyPodcastPageProps {
  notebookTitle: string;
  summary?: string;
  dialogue?: AudioPodcastDialogue[];
  durationSeconds?: number;
  onGenerateAudio: () => void;
  isGenerating?: boolean;
}

export function StudyPodcastPage({
  notebookTitle,
  summary,
  dialogue = [],
  durationSeconds = 140,
  onGenerateAudio,
  isGenerating = false,
}: StudyPodcastPageProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const synthRef = useRef<SpeechSynthesis | null>(null);
  const timerRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      synthRef.current = window.speechSynthesis;
    }
    return () => {
      if (synthRef.current) synthRef.current.cancel();
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Update current line based on dialogue timestamps
  useEffect(() => {
    if (dialogue.length === 0) return;
    const progress = currentTime / (durationSeconds || 1);
    const targetIdx = Math.min(
      Math.floor(progress * dialogue.length),
      dialogue.length - 1
    );
    setCurrentLineIndex(targetIdx);
  }, [currentTime, dialogue.length, durationSeconds]);

  const togglePlay = () => {
    if (dialogue.length === 0) {
      onGenerateAudio();
      return;
    }

    if (isPlaying) {
      setIsPlaying(false);
      if (synthRef.current) synthRef.current.pause();
      if (timerRef.current) clearInterval(timerRef.current);
    } else {
      setIsPlaying(true);
      if (synthRef.current && !isMuted) {
        synthRef.current.cancel();
        const activeText = dialogue[currentLineIndex]?.text || summary || '';
        const utter = new SpeechSynthesisUtterance(activeText);
        utter.rate = playbackSpeed;
        utter.onend = () => {
          if (currentLineIndex < dialogue.length - 1) {
            setCurrentLineIndex((prev) => prev + 1);
          }
        };
        synthRef.current.speak(utter);
      }

      timerRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= durationSeconds) {
            setIsPlaying(false);
            clearInterval(timerRef.current);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const newTime = Math.floor(ratio * durationSeconds);
    setCurrentTime(newTime);
    if (dialogue.length > 0) {
      const lineIdx = Math.min(Math.floor(ratio * dialogue.length), dialogue.length - 1);
      setCurrentLineIndex(lineIdx);
      if (isPlaying && synthRef.current && !isMuted) {
        synthRef.current.cancel();
        const utter = new SpeechSynthesisUtterance(dialogue[lineIdx]?.text || '');
        utter.rate = playbackSpeed;
        synthRef.current.speak(utter);
      }
    }
  };

  const handleRestart = () => {
    setCurrentTime(0);
    setCurrentLineIndex(0);
    if (isPlaying && synthRef.current) {
      synthRef.current.cancel();
      const utter = new SpeechSynthesisUtterance(dialogue[0]?.text || summary || '');
      utter.rate = playbackSpeed;
      synthRef.current.speak(utter);
    }
  };

  const handleSelectDialogueLine = (index: number) => {
    setCurrentLineIndex(index);
    const estTime = Math.floor((index / dialogue.length) * durationSeconds);
    setCurrentTime(estTime);
    if (synthRef.current && !isMuted) {
      synthRef.current.cancel();
      const utter = new SpeechSynthesisUtterance(dialogue[index]?.text || '');
      utter.rate = playbackSpeed;
      synthRef.current.speak(utter);
      setIsPlaying(true);
    }
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const copyTranscript = () => {
    const text = dialogue.map((d) => `${d.speaker}: ${d.text}`).join('\n\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const speeds = [0.75, 1, 1.25, 1.5, 2];

  return (
    <div id="study-podcast-page" className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-8 animate-fadeIn font-sans text-neutral-100">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-primary/20 text-primary border border-primary/30 flex items-center gap-1.5">
              <Radio className="w-3 h-3 animate-pulse text-primary" /> 2-Host Deep Dive
            </span>
            <span className="text-xs font-mono text-neutral-400">NotebookLM Audio Overview</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-sans text-white tracking-tight">
            Audio Overview: {notebookTitle}
          </h1>
          <p className="text-xs sm:text-sm text-neutral-300 font-normal mt-1 leading-relaxed">
            Two AI hosts break down your uploaded course notes, analyze exam traps, and explain complex concepts in conversational dialogue.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={copyTranscript}
            disabled={dialogue.length === 0}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-gray-300 hover:text-white transition-colors cursor-pointer disabled:opacity-40"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy Transcript'}</span>
          </button>

          <button
            type="button"
            onClick={onGenerateAudio}
            disabled={isGenerating}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-black font-semibold text-xs hover:brightness-110 transition-all cursor-pointer shadow-md disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
            <span>{isGenerating ? 'Synthesizing...' : 'Regenerate Episode'}</span>
          </button>
        </div>
      </div>

      {/* PODCAST AUDIO PLAYER HERO CARD */}
      <div className="rounded-3xl border border-primary/30 bg-gradient-to-b from-[#161614] via-[#10100f] to-[#0a0a0a] p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

        {/* Episode Info & Hosts */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-primary/20 border border-primary/40 flex items-center justify-center text-primary shadow-inner">
              <Headphones className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-base sm:text-lg text-[#E1E0CC]">
                  Exam Prep Deep Dive Discussion
                </span>
              </div>
              <div className="flex items-center gap-3 text-xs font-mono text-gray-400 mt-1">
                <span className="flex items-center gap-1 text-primary">
                  <span className="w-2 h-2 rounded-full bg-primary" /> Alex (Analyst)
                </span>
                <span>&</span>
                <span className="flex items-center gap-1 text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" /> Taylor (Instructor)
                </span>
                <span>•</span>
                <span>{dialogue.length} dialogue segments</span>
              </div>
            </div>
          </div>

          <div className="text-right font-mono text-xs text-gray-400">
            <span className="text-base font-bold text-primary">{formatTime(currentTime)}</span>
            <span className="text-gray-500"> / {formatTime(durationSeconds)}</span>
          </div>
        </div>

        {/* Episode Summary */}
        <div className="rounded-2xl bg-black/50 border border-white/10 p-4 text-xs sm:text-sm text-gray-300 font-light leading-relaxed relative z-10">
          <p>{summary || 'In this episode, Alex and Taylor break down the core theoretical concepts, derive essential equations, and explain the key differences and pitfalls commonly tested on final exams.'}</p>
        </div>

        {/* INTERACTIVE WAVEFORM & PROGRESS BAR */}
        <div className="space-y-2 relative z-10">
          <div
            onClick={handleSeek}
            className="w-full h-14 bg-black/60 border border-white/10 rounded-2xl p-2.5 flex items-center justify-between gap-1 sm:gap-1.5 cursor-pointer hover:border-primary/50 transition-colors group relative overflow-hidden"
          >
            {/* Waveform bars */}
            {Array.from({ length: 42 }).map((_, i) => {
              const activeRatio = currentTime / (durationSeconds || 1);
              const barRatio = i / 42;
              const isPast = barRatio <= activeRatio;
              // Synthetic wave shape
              const heightMultiplier = Math.sin((i / 42) * Math.PI * 3.5) * 0.45 + 0.55;
              const barHeight = Math.max(18, Math.min(95, Math.floor(heightMultiplier * 100)));

              return (
                <div
                  key={i}
                  style={{ height: `${barHeight}%` }}
                  className={`flex-1 rounded-full transition-all duration-200 ${
                    isPast
                      ? 'bg-gradient-to-t from-primary to-[#fffae0]'
                      : 'bg-white/15 group-hover:bg-white/25'
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-gray-400 px-1">
            <span>{formatTime(currentTime)}</span>
            <span className="text-gray-500 text-[10px]">Click anywhere along the waveform to scrub</span>
            <span>{formatTime(durationSeconds)}</span>
          </div>
        </div>

        {/* CONTROLS ROW */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/10 relative z-10">
          {/* Main playback buttons */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleRestart}
              className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white transition-colors cursor-pointer"
              title="Restart from beginning"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={togglePlay}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-primary text-black font-semibold text-sm hover:brightness-110 transition-all cursor-pointer shadow-lg active:scale-95"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-4 h-4 fill-current" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                  <span>Play Episode</span>
                </>
              )}
            </button>
          </div>

          {/* Speed & Volume controls */}
          <div className="flex items-center gap-4">
            {/* Speed Pills */}
            <div className="flex items-center gap-1 bg-black/60 p-1 rounded-xl border border-white/10">
              {speeds.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setPlaybackSpeed(s);
                    if (synthRef.current && isPlaying) {
                      // adjust on speech
                    }
                  }}
                  className={`px-2 py-1 rounded-lg text-xs font-mono font-medium transition-colors cursor-pointer ${
                    playbackSpeed === s
                      ? 'bg-primary text-black font-bold shadow-sm'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {s}x
                </button>
              ))}
            </div>

            {/* Mute Button */}
            <button
              type="button"
              onClick={() => {
                setIsMuted(!isMuted);
                if (synthRef.current && isPlaying && !isMuted) {
                  synthRef.current.cancel();
                }
              }}
              className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                isMuted
                  ? 'bg-red-500/20 text-red-400 border-red-500/30'
                  : 'bg-white/5 text-gray-300 hover:text-white border-white/10'
              }`}
              title={isMuted ? 'Unmute voice' : 'Mute voice'}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* FULL SYNCHRONIZED PODCAST TRANSCRIPT SECTION */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-[#E1E0CC] flex items-center gap-2">
              <span>Synchronized Episode Transcript</span>
              <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-white/10 text-gray-300">
                {dialogue.length} segments
              </span>
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">
              Click any dialogue turn to jump the podcast to that exact point in the discussion.
            </p>
          </div>
        </div>

        {/* DIALOGUE SEGMENTS LIST (Smooth vertical scrolling down) */}
        <div className="space-y-3">
          {dialogue.map((item, idx) => {
            const isCurrent = currentLineIndex === idx;
            const isHost1 = item.speaker.includes('Alex') || item.speaker.includes('Host 1');

            return (
              <div
                key={idx}
                onClick={() => handleSelectDialogueLine(idx)}
                className={`p-5 rounded-2xl border transition-all cursor-pointer group relative ${
                  isCurrent
                    ? 'bg-[#181816] border-primary shadow-lg ring-1 ring-primary/40'
                    : 'bg-[#111111] border-white/10 hover:border-white/20 hover:bg-[#141414]'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  {/* Speaker Badge */}
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center font-mono font-bold text-xs shrink-0 ${
                      isHost1
                        ? 'bg-primary/20 text-primary border border-primary/40'
                        : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                    }`}
                  >
                    {isHost1 ? 'A' : 'T'}
                  </div>

                  <div className="flex-1 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-xs font-semibold ${
                            isHost1 ? 'text-primary' : 'text-emerald-400'
                          }`}
                        >
                          {item.speaker}
                        </span>
                        {isCurrent && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-primary text-black font-semibold flex items-center gap-1 animate-pulse">
                            Now Playing
                          </span>
                        )}
                      </div>

                      <span className="text-[11px] font-mono text-gray-500">
                        {item.timestamp || `0:${(idx * 20).toString().padStart(2, '0')}`}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-gray-200 leading-relaxed font-light">
                      {item.text}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
