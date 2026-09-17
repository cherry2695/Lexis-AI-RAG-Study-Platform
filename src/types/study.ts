export type StudyStudioTool =
  | 'overview'
  | 'audio_overview'
  | 'study_guide'
  | 'briefing_doc'
  | 'faq'
  | 'timeline'
  | 'flashcards'
  | 'quiz'
  | 'cheat_sheet'
  | 'mind_map';

export interface StudyNote {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  tags?: string[];
  pinned?: boolean;
}

export interface FlashcardItem {
  id: string;
  front: string;
  back: string;
  hint?: string;
  difficulty?: 'easy' | 'medium' | 'hard';
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  selectedOption?: number;
}

export interface StudyGuideSection {
  title: string;
  keyConcepts: string[];
  summary: string;
  examTips: string[];
}

export interface AudioPodcastDialogue {
  speaker: 'Host 1 (Alex)' | 'Host 2 (Taylor)';
  text: string;
  timestamp: string;
}

export interface StudyNotebook {
  id: string;
  title: string;
  description: string;
  emoji?: string;
  createdAt: string;
  updatedAt: string;
  sources: StudySource[];
  notes: StudyNote[];
  audioOverview?: {
    status: 'ready' | 'generating' | 'not_started';
    summary: string;
    dialogue: AudioPodcastDialogue[];
    durationSeconds: number;
  };
  studyGuide?: StudyGuideSection[];
  flashcards?: FlashcardItem[];
  quiz?: QuizQuestion[];
  faq?: { question: string; answer: string }[];
  briefingDoc?: string;
  timeline?: { dateOrPhase: string; event: string; significance: string }[];
}

export interface StudySource {
  id: string;
  title: string;
  type: 'pdf' | 'notes' | 'text' | 'web' | 'sample';
  content: string;
  charCount: number;
  isActive: boolean;
  uploadedAt: string;
}
