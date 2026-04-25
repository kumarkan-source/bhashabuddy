'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Mic, PlayCircle, Star, Volume2 } from 'lucide-react';
import { languages, lessons, type Language } from '@/lib/data';
import { getPronunciationFeedback } from '@/lib/pronunciation';

type SpeechRecognitionLike = {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop?: () => void;
  onstart: null | (() => void);
  onend: null | (() => void);
  onerror: null | (() => void);
  onresult: null | ((event: { results?: ArrayLike<ArrayLike<{ transcript?: string }>> }) => void);
};

declare global {
  interface Window {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  }
}

export function DemoExperience() {
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(languages[0]);
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [recognizedText, setRecognizedText] = useState('');
  const [feedback, setFeedback] = useState<null | { score: number; label: string; tip: string }>(null);
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [speechSynthesisSupported, setSpeechSynthesisSupported] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  const languageLessons = useMemo(() => lessons[selectedLanguage.code], [selectedLanguage]);
  const currentLesson = languageLessons[currentLessonIndex];
  const progress = ((currentLessonIndex + 1) / languageLessons.length) * 100;

  useEffect(() => {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    setSpeechSupported(Boolean(Recognition));
    setSpeechSynthesisSupported(Boolean(window.speechSynthesis));

    if (!Recognition) {
      recognitionRef.current = null;
      return;
    }

    const recognition = new Recognition();
    recognition.lang = selectedLanguage.code;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);
    recognition.onresult = (event) => {
      const text = event.results?.[0]?.[0]?.transcript || '';
      setRecognizedText(text);
      setFeedback(getPronunciationFeedback(text, currentLesson.answer));
    };

    recognitionRef.current = recognition;

    return () => {
      recognition.stop?.();
    };
  }, [selectedLanguage, currentLesson]);

  function speakWord(text: string) {
    if (!window.speechSynthesis) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = selectedLanguage.code;
    utterance.rate = 0.85;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  }

  function startListening() {
    setRecognizedText('');
    setFeedback(null);
    recognitionRef.current?.start();
  }

  function nextLesson() {
    setRecognizedText('');
    setFeedback(null);
    setCurrentLessonIndex((prev) => (prev + 1) % languageLessons.length);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[300px_1fr_320px]">
      <div className="card p-5">
        <div className="mb-3 text-sm font-semibold text-slate-500">Choose a language</div>
        <div className="space-y-3">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => {
                setSelectedLanguage(lang);
                setCurrentLessonIndex(0);
                setRecognizedText('');
                setFeedback(null);
              }}
              className={`w-full rounded-2xl p-4 text-left transition ${
                selectedLanguage.code === lang.code
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-50 text-slate-800 ring-1 ring-slate-200 hover:bg-slate-100'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-base font-bold">{lang.emoji} {lang.label}</div>
                  <div className={`text-sm ${selectedLanguage.code === lang.code ? 'text-slate-300' : 'text-slate-500'}`}>
                    {lang.script}
                  </div>
                </div>
                {selectedLanguage.code === lang.code ? <CheckCircle2 className="h-5 w-5" /> : null}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="card p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-sm font-semibold text-slate-500">Lesson {currentLessonIndex + 1} / {languageLessons.length}</div>
            <h2 className="text-2xl font-black">{currentLesson.title}</h2>
            <p className="text-slate-600">Meaning: {currentLesson.meaning}</p>
          </div>
          <div className="min-w-40">
            <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="h-3 rounded-full bg-slate-100">
              <div className="h-3 rounded-full bg-slate-900" style={{ width: `${progress}%` }} />
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-[2rem] bg-gradient-to-br from-amber-50 to-orange-100 p-8 text-center ring-1 ring-orange-200">
          <div className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-700">Listen and speak</div>
          <div className="mt-4 text-5xl font-black sm:text-6xl">{currentLesson.prompt}</div>
          <div className="mt-3 text-lg text-slate-600">Say this word aloud</div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button onClick={() => speakWord(currentLesson.prompt)} className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-bold text-slate-900 ring-1 ring-slate-200">
              <Volume2 className="h-4 w-4" /> Hear it
            </button>
            <button onClick={startListening} disabled={!speechSupported || isListening} className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-5 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50">
              <Mic className="h-4 w-4" /> {isListening ? 'Listening...' : 'Speak now'}
            </button>
            <button onClick={nextLesson} className="inline-flex items-center gap-2 rounded-2xl bg-green-600 px-5 py-3 text-sm font-bold text-white">
              <PlayCircle className="h-4 w-4" /> Next word
            </button>
          </div>
          <div className="mt-4 text-sm text-slate-600">{selectedLanguage.voiceHint}</div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl bg-slate-50 p-5 ring-1 ring-slate-200">
            <div className="text-sm font-semibold text-slate-500">Child said</div>
            <div className="mt-2 min-h-16 text-2xl font-bold">{recognizedText || 'Waiting for voice input...'}</div>
          </div>
          <div className="rounded-3xl bg-slate-50 p-5 ring-1 ring-slate-200">
            <div className="text-sm font-semibold text-slate-500">Pronunciation coach</div>
            {feedback ? (
              <div className="mt-2">
                <div className="text-2xl font-black">{feedback.score}%</div>
                <div className="mt-1 text-lg font-semibold">{feedback.label}</div>
                <p className="mt-1 text-sm text-slate-600">{feedback.tip}</p>
              </div>
            ) : (
              <p className="mt-2 text-sm text-slate-600">After the child speaks, the site shows a score and a simple practice tip.</p>
            )}
          </div>
        </div>
      </div>

      <div className="card p-5">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-500">
          <Star className="h-4 w-4" /> Launch notes
        </div>
        <div className="mt-4 space-y-4">
          {[
            'Daily streak badges',
            'Animated characters and stories',
            'Mini games for letters and sounds',
            'Parent progress dashboard',
            'Age-based lesson difficulty'
          ].map((item) => (
            <div key={item} className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200">
              <div className="font-semibold">{item}</div>
            </div>
          ))}
        </div>
        <div className="mt-4 grid gap-3">
          <div className={`rounded-2xl p-4 ring-1 ${speechSupported ? 'bg-green-50 ring-green-200' : 'bg-amber-50 ring-amber-200'}`}>
            <div className="font-semibold">Speech Recognition</div>
            <div className="text-sm text-slate-600">
              {speechSupported ? 'Available on this browser/device.' : 'Not available here; add a server-side speech service for production.'}
            </div>
          </div>
          <div className={`rounded-2xl p-4 ring-1 ${speechSynthesisSupported ? 'bg-green-50 ring-green-200' : 'bg-amber-50 ring-amber-200'}`}>
            <div className="font-semibold">Text-to-Speech</div>
            <div className="text-sm text-slate-600">
              {speechSynthesisSupported ? 'Available for hear-and-repeat activities.' : 'Use a fallback TTS service in production.'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
