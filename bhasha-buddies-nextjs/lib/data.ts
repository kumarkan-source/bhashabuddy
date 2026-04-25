export type Language = {
  code: 'te-IN' | 'kn-IN' | 'ta-IN' | 'hi-IN';
  label: string;
  script: string;
  sampleWord: string;
  transliteration: string;
  emoji: string;
  voiceHint: string;
};

export type Lesson = {
  id: number;
  title: string;
  prompt: string;
  answer: string;
  meaning: string;
};

export const languages: Language[] = [
  {
    code: 'te-IN',
    label: 'Telugu',
    script: 'తెలుగు',
    sampleWord: 'అమ్మ',
    transliteration: 'amma',
    emoji: '🌼',
    voiceHint: 'Try saying: అమ్మ'
  },
  {
    code: 'kn-IN',
    label: 'Kannada',
    script: 'ಕನ್ನಡ',
    sampleWord: 'ಅಮ್ಮ',
    transliteration: 'amma',
    emoji: '🌿',
    voiceHint: 'Try saying: ಅಮ್ಮ'
  },
  {
    code: 'ta-IN',
    label: 'Tamil',
    script: 'தமிழ்',
    sampleWord: 'அம்மா',
    transliteration: 'ammaa',
    emoji: '🪔',
    voiceHint: 'Try saying: அம்மா'
  },
  {
    code: 'hi-IN',
    label: 'Hindi',
    script: 'हिंदी',
    sampleWord: 'माँ',
    transliteration: 'maa',
    emoji: '⭐',
    voiceHint: 'Try saying: माँ'
  }
];

export const lessons: Record<Language['code'], Lesson[]> = {
  'te-IN': [
    { id: 1, title: 'Family Words', prompt: 'అమ్మ', answer: 'అమ్మ', meaning: 'Mother' },
    { id: 2, title: 'Animals', prompt: 'పిల్లి', answer: 'పిల్లి', meaning: 'Cat' },
    { id: 3, title: 'Colors', prompt: 'ఎరుపు', answer: 'ఎరుపు', meaning: 'Red' }
  ],
  'kn-IN': [
    { id: 1, title: 'Family Words', prompt: 'ಅಮ್ಮ', answer: 'ಅಮ್ಮ', meaning: 'Mother' },
    { id: 2, title: 'Animals', prompt: 'ನಾಯಿ', answer: 'ನಾಯಿ', meaning: 'Dog' },
    { id: 3, title: 'Colors', prompt: 'ಕೆಂಪು', answer: 'ಕೆಂಪು', meaning: 'Red' }
  ],
  'ta-IN': [
    { id: 1, title: 'Family Words', prompt: 'அம்மா', answer: 'அம்மா', meaning: 'Mother' },
    { id: 2, title: 'Animals', prompt: 'பூனை', answer: 'பூனை', meaning: 'Cat' },
    { id: 3, title: 'Colors', prompt: 'சிகப்பு', answer: 'சிகப்பு', meaning: 'Red' }
  ],
  'hi-IN': [
    { id: 1, title: 'Family Words', prompt: 'माँ', answer: 'माँ', meaning: 'Mother' },
    { id: 2, title: 'Animals', prompt: 'बिल्ली', answer: 'बिल्ली', meaning: 'Cat' },
    { id: 3, title: 'Colors', prompt: 'लाल', answer: 'लाल', meaning: 'Red' }
  ]
};

export const plans = [
  {
    name: 'Monthly',
    price: '₹299',
    note: 'Flexible plan for families trying it out.',
    features: ['All 4 languages', 'Pronunciation practice', 'Parent dashboard']
  },
  {
    name: 'Yearly',
    price: '₹2,499',
    note: 'Best value plan with full access for a year.',
    features: ['Everything in Monthly', 'Stories and games', 'Priority feature access'],
    featured: true
  }
] as const;

export const faqs = [
  {
    question: 'Is this ready for web launch?',
    answer:
      'Yes. This codebase is structured as a Next.js website and can be deployed to Vercel, Netlify, or another Node-compatible host.'
  },
  {
    question: 'Does pronunciation scoring work in production?',
    answer:
      'The demo uses browser speech recognition and a text similarity score. For production, connect the speech flow to a dedicated pronunciation service for better phoneme-level coaching.'
  },
  {
    question: 'Can this expand into Android and iPhone apps?',
    answer:
      'Yes. The content model, APIs, and UX can be shared with an Expo mobile app later.'
  }
];
