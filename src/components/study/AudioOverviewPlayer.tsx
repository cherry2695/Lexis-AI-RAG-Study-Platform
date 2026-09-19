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
} from 'lucide-react';
import type { AudioPodcastDialogue } from '../../types/study';

interface AudioOverviewPlayerProps {
  summary?: string;
  dialogue?: AudioPodcastDialogue[];
  durationSeconds?: number;
  onGenerateAudio: () => void;
  isGenerating?: boolean;
}

export function AudioOverviewPlayer({
  summary,
  dialogue = [],
  durationSeconds = 120,
  onGenerateAudio,
  isGenerating = false,
}: AudioOverviewPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);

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
      // Play synthesis line if browser speech is available
      if (synthRef.current && !isMuted) {
        synthRef.current.cancel();
        const activeText = dialogue[currentLineIndex]?.text || summary || '';
        const utter = new SpeechSynthesisUtterance(activeText);
        utter.rate = playbackSpeed;
        utter.onend = () => {
          // move to next line if available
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
      }, 1000 / playbackSpeed);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentTime(0);
    setCurrentLineIndex(0);
    if (synthRef.current) synthRef.current.cancel();
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const progressPercent = durationSeconds > 0 ? (currentTime / durationSeconds) * 100 : 0;

  return (
    <div
      id="audio-overview-player-card"
      className="rounded-2xl border border-white/10 bg-gradient-to-b from-[#141414] to-[#0c0c0c] p-5 shadow-xl overflow-hidden relative"
    >
      {/* Background Accent Glow */}
      <div className="absolute -top-16 -right-16 w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between mb-4 relative z-10">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-primary/20 border border-primary/40 flex items-center justify-center text-primary">
            <Headphones className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-[#E1E0CC]">Audio Overview</h3>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-medium bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                Deep Dive Podcast
              </span>
            </div>
            <p className="text-xs text-gray-400">Two AI hosts discuss your uploaded study sources</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onGenerateAudio}
          disabled={isGenerating}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 text-xs text-gray-300 hover:text-white transition-colors cursor-pointer disabled:opacity-50"
          title="Regenerate audio conversation"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin text-primary' : ''}`} />
          <span>{isGenerating ? 'Generating...' : 'Customize'}</span>
        </button>
      </div>

      {/* Summary preview */}
      {summary && (
        <p className="text-xs text-gray-300/90 leading-relaxed mb-4 bg-black/40 p-3 rounded-xl border border-white/5 font-light">
          {summary}
        </p>
      )}

      {/* Interactive Visual Waveform & Scrubber */}
      <div className="mb-4">
        <div className="relative w-full h-10 bg-black/50 rounded-xl overflow-hidden flex items-center px-3 gap-1 border border-white/10">
          {/* Animated Waveform Bars */}
          {Array.from({ length: 36 }).map((_, i) => {
            const barProgress = (i / 36) * 100;
            const isPlayed = barProgress <= progressPercent;
            const heightMultiplier = Math.sin(i * 0.45) * 0.4 + 0.6;
            const baseH = isPlaying ? Math.sin(Date.now() / 200 + i) * 30 + 40 : 35;
            const finalHeight = Math.max(15, Math.min(90, baseH * heightMultiplier));

            return (
              <div
                key={i}
                style={{ height: `${finalHeight}%` }}
                className={`flex-1 rounded-full transition-all duration-150 ${
                  isPlayed ? 'bg-primary' : 'bg-white/20'
                }`}
              />
            );
          })}
        </div>

        {/* Timestamp indicators */}
        <div className="flex justify-between items-center text-[10px] font-mono text-gray-400 mt-1.5 px-1">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(durationSeconds)}</span>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex items-center justify-between pt-1 border-t border-white/5">
        <div className="flex items-center gap-2">
          {/* Reset button */}
          <button
            type="button"
            onClick={handleReset}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
            title="Restart"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Primary Play/Pause Button */}
          <button
            type="button"
            onClick={togglePlay}
            disabled={isGenerating}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-black font-semibold text-xs hover:brightness-110 active:scale-95 transition-all shadow-md cursor-pointer disabled:opacity-50"
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4 fill-current" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current ml-0.5" />
                <span>Play Deep Dive</span>
              </>
            )}
          </button>

          {/* Speed Toggle */}
          <button
            type="button"
            onClick={() => {
              const speeds = [1, 1.25, 1.5, 2];
              const next = speeds[(speeds.indexOf(playbackSpeed) + 1) % speeds.length];
              setPlaybackSpeed(next);
            }}
            className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-mono text-gray-300 hover:text-white transition-colors cursor-pointer"
            title="Playback Speed"
          >
            {playbackSpeed}x
          </button>
        </div>

        {/* Volume Toggle */}
        <button
          type="button"
          onClick={() => setIsMuted(!isMuted)}
          className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </div>

      {/* Live Active Podcast Dialogue Transcript */}
      {dialogue.length > 0 && (
        <div className="mt-4 pt-3 border-t border-white/5">
          <div className="flex items-center justify-between text-[11px] font-mono text-gray-400 mb-2">
            <span>LIVE PODCAST TRANSCRIPT</span>
            <span>{dialogue.length} segments</span>
          </div>
          <div className="max-h-48 overflow-y-auto space-y-2 pr-1 scrollbar-thin scrollbar-thumb-white/10">
            {dialogue.map((item, idx) => {
              const isCurrent = idx === currentLineIndex;
              const isAlex = item.speaker.includes('Alex') || item.speaker.includes('1');

              return (
                <div
                  key={idx}
                  onClick={() => {
                    setCurrentLineIndex(idx);
                    setCurrentTime(Math.floor((idx / dialogue.length) * durationSeconds));
                  }}
                  className={`p-2.5 rounded-xl text-xs transition-all cursor-pointer border ${
                    isCurrent
                      ? 'bg-primary/15 border-primary/50 text-[#E1E0CC]'
                      : 'bg-black/30 border-white/5 text-gray-400 hover:border-white/15'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-1.5 font-medium">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          isAlex ? 'bg-blue-400' : 'bg-emerald-400'
                        }`}
                      />
                      <span className={isCurrent ? 'text-primary font-semibold' : 'text-gray-300'}>
                        {item.speaker}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-gray-500">{item.timestamp}</span>
                  </div>
                  <p className="leading-relaxed font-light">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
