
import React, { useState, useEffect, useRef } from 'react';
import { generateLearningContent, generateLessonAudio, generateLessonImage } from '../services/geminiService';
import { AgeGroup, LessonContent, Language } from '../types';
import { translations } from '../translations';
import { Volume2, ChevronRight, RotateCcw, Loader2, Image as ImageIcon, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';
import DotasCharacter from './DotasCharacter';

function decodeBase64(base64: string): Uint8Array {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioBuffer(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number = 24000,
  numChannels: number = 1,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

interface LessonViewProps {
  subjectId: string;
  ageGroup: AgeGroup;
  language: Language;
  onFinish: (points: number) => void;
  onBack: () => void;
}

const LessonView: React.FC<LessonViewProps> = ({ subjectId, ageGroup, language, onFinish, onBack }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [content, setContent] = useState<LessonContent | null>(null);
  const t = translations[language];
  
  const [storyImage, setStoryImage] = useState<string | null>(null);
  const [storyAudio, setStoryAudio] = useState<string | null>(null);
  const [quizImages, setQuizImages] = useState<Record<number, string>>({});
  const [quizAudios, setQuizAudios] = useState<Record<string, string>>({});
  
  const [quizIndex, setQuizIndex] = useState(-1);
  const [showPreExplanation, setShowPreExplanation] = useState(true);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [totalPoints, setTotalPoints] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [loadingAudio, setLoadingAudio] = useState(false);
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const currentSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const is3to5 = ageGroup === '3-5';

  const initAudio = async () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    }
    if (audioContextRef.current.state === 'suspended') {
      await audioContextRef.current.resume();
    }
    return audioContextRef.current;
  };

  const stopCurrentAudio = () => {
    if (currentSourceRef.current) {
      try { currentSourceRef.current.stop(); } catch (e) {}
      currentSourceRef.current = null;
    }
    setIsPlaying(false);
  };

  const loadMainContent = async () => {
    setLoading(true);
    setError(null);
    try {
      const topicMap: Record<Language, any> = {
        nl: {
            language: is3to5 ? 'De letter A' : 'Letters en woorden',
            math: is3to5 ? 'Tellen tot 5' : 'Optellen en aftrekken',
            science: 'Dieren en natuur',
            art: 'Kleuren en vormen',
            stars: 'Dotas op de Noordpool'
        },
        en: {
            language: is3to5 ? 'The letter A' : 'Letters and words',
            math: is3to5 ? 'Counting to 5' : 'Addition and subtraction',
            science: 'Animals and nature',
            art: 'Colors and shapes',
            stars: 'Dotas in the snow'
        },
        de: { language: {}, math: {}, science: {}, art: {}, stars: {} },
        fr: { language: {}, math: {}, science: {}, art: {}, stars: {} },
        es: { language: {}, math: {}, science: {}, art: {}, stars: {} }
      };

      const result = await generateLearningContent(subjectId, ageGroup, topicMap[language][subjectId] || 'Avontuur', language);
      setContent(result);
      setLoading(false);
      startPrefetching(result);
    } catch (err: any) {
      setError(t.wait);
      setLoading(false);
    }
  };

  const startPrefetching = (lesson: LessonContent) => {
    generateLessonImage(lesson.imagePrompt).then(setStoryImage);
    generateLessonAudio(lesson.storyText, language).then(setStoryAudio);
  };

  useEffect(() => { loadMainContent(); }, [subjectId, ageGroup, language]);

  useEffect(() => {
    if (!content || quizIndex < 0) return;

    const currentQ = content.quiz[quizIndex];
    const audioKey = showPreExplanation ? `${quizIndex}_pre` : `${quizIndex}_q`;
    const audioData = quizAudios[audioKey];

    if (audioData) {
      playBase64Audio(audioData);
    } else {
      setLoadingAudio(true);
      const text = showPreExplanation ? currentQ.preExplanation : currentQ.question;
      generateLessonAudio(text, language).then(aud => {
        if (aud) {
          setQuizAudios(prev => ({ ...prev, [audioKey]: aud }));
          playBase64Audio(aud);
        }
        setLoadingAudio(false);
      });
    }
  }, [quizIndex, showPreExplanation]);

  const playBase64Audio = async (base64: string) => {
    stopCurrentAudio();
    const ctx = await initAudio();
    try {
      const bytes = decodeBase64(base64);
      const buffer = await decodeAudioBuffer(bytes, ctx);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.onended = () => setIsPlaying(false);
      currentSourceRef.current = source;
      setIsPlaying(true);
      source.start();
    } catch (e) { console.error(e); }
  };

  const handleOptionSelect = (option: string) => {
    if (isCorrect !== null || !content) return;
    const correct = option === content.quiz[quizIndex].correctAnswer;
    setSelectedOption(option);
    setIsCorrect(correct);
    if (correct) {
      setTotalPoints(prev => prev + 10);
      confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
    }
    
    const feedback = correct ? t.super : t.almost;
    generateLessonAudio(feedback, language).then(aud => {
        if (aud) playBase64Audio(aud);
    });
  };

  const nextStep = () => {
    if (!content) return;
    stopCurrentAudio();
    if (quizIndex < content.quiz.length - 1) {
      setQuizIndex(prev => prev + 1);
      setShowPreExplanation(true);
      setSelectedOption(null);
      setIsCorrect(null);
    } else {
      onFinish(totalPoints);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-8 bg-white/60 rounded-[50px] p-12 animate-pulse border-2 border-orange-50">
        <DotasCharacter variant="standard" mood="thinking" />
        <div className="text-center">
          <h2 className="text-3xl font-black text-[#4A3121] mb-2">{t.loading}</h2>
          <p className="text-orange-600 font-black text-lg">{t.wait}</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-12 text-center bg-white rounded-[50px] shadow-xl border border-orange-100">
        <DotasCharacter variant="standard" mood="thinking" speechBubble="Oei, mijn nek zit in de knoop!" />
        <button onClick={loadMainContent} className="mt-8 bg-orange-500 text-white px-12 py-5 rounded-[32px] font-black text-2xl flex items-center gap-3 shadow-2xl active:scale-95 transition-all">
          <RefreshCw className="w-8 h-8" /> Opnieuw
        </button>
      </div>
    );
  }

  if (!content) return null;

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      {quizIndex === -1 ? (
        <div className="bg-white rounded-[50px] shadow-2xl overflow-hidden bounce-in border border-[#F3E5D8]">
          <div className="relative aspect-video bg-orange-50 overflow-hidden">
            {storyImage ? (
              <img src={storyImage} alt="Story" className="w-full h-full object-cover animate-fade-in" />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-orange-200">
                <ImageIcon className="w-20 h-20 animate-pulse mb-3" />
                <span className="font-black text-lg uppercase tracking-widest">{t.drawing}</span>
              </div>
            )}
            <div className="absolute top-4 left-4">
               <DotasCharacter variant="explorer" mood="happy" className="scale-75" />
            </div>
          </div>
          <div className="p-12">
            <div className="flex flex-col sm:flex-row justify-between items-start mb-10 gap-6">
              <h2 className="text-4xl md:text-5xl font-black text-[#4A3121] leading-none flex-1">{content.storyTitle}</h2>
              <button 
                onClick={() => storyAudio && playBase64Audio(storyAudio)} 
                disabled={!storyAudio}
                className={`p-6 rounded-[28px] bg-orange-500 text-white transition-all transform hover:scale-110 active:scale-90 shadow-2xl ${isPlaying ? 'ring-[12px] ring-orange-100' : ''} disabled:opacity-50`}
              >
                {loadingAudio ? <Loader2 className="w-10 h-10 animate-spin" /> : <Volume2 className="w-10 h-10" />}
              </button>
            </div>
            <p className="text-2xl md:text-3xl text-[#6B5A4E] leading-relaxed mb-14 font-bold opacity-90">{content.storyText}</p>
            <button 
                onClick={() => { setQuizIndex(0); initAudio(); }} 
                className="w-full bg-green-500 hover:bg-green-600 text-white py-8 rounded-[36px] text-3xl md:text-4xl font-black shadow-2xl flex items-center justify-center gap-5 active:scale-95 transition-all"
            >
              Laten we beginnen! <ChevronRight className="w-12 h-12" />
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-[50px] shadow-2xl p-8 md:p-14 bounce-in border border-[#F3E5D8] min-h-[700px] flex flex-col relative overflow-hidden">
          <div className="flex items-center gap-8 mb-12">
            <DotasCharacter variant="checklist" mood={isCorrect === null ? 'thinking' : isCorrect ? 'happy' : 'thinking'} className="scale-75" />
            <div className="h-5 flex-1 bg-gray-100 rounded-full overflow-hidden shadow-inner p-1">
                <div className="h-full bg-orange-500 rounded-full transition-all duration-1000" style={{ width: `${((quizIndex + 1) / content.quiz.length) * 100}%` }} />
            </div>
            <div className="text-orange-500 font-black text-2xl whitespace-nowrap">{quizIndex + 1} / {content.quiz.length}</div>
          </div>

          {showPreExplanation ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-10">
              <div className="mb-12">
                 <DotasCharacter variant="checklist" mood="thinking" speechBubble={t.listenClose} className="scale-150" />
              </div>
              <p className="text-2xl md:text-3xl text-[#6B5A4E] leading-relaxed font-black mb-16 max-w-2xl px-4">{content.quiz[quizIndex].preExplanation}</p>
              <button 
                onClick={() => setShowPreExplanation(false)} 
                className="bg-orange-500 hover:bg-orange-600 text-white px-20 py-7 rounded-[32px] text-3xl font-black shadow-2xl transition-all"
              >
                {t.imReady}
              </button>
            </div>
          ) : (
            <div className="flex-1 flex flex-col">
              <div className="mb-10 rounded-[50px] overflow-hidden bg-white aspect-video border-[10px] border-orange-50 relative shadow-2xl">
                {quizImages[quizIndex] ? (
                  <img src={quizImages[quizIndex]} alt="Opdracht" className="w-full h-full object-cover" />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-orange-200">
                    <Loader2 className="w-20 h-20 animate-spin" />
                    <span className="font-black text-xl uppercase tracking-tighter">{t.drawing}</span>
                  </div>
                )}
              </div>

              <div className={`flex justify-between items-center mb-12 gap-8 bg-[#FFFBF5] p-10 rounded-[44px] border-2 transition-all ${isPlaying ? 'border-orange-400 ring-4 ring-orange-50' : 'border-[#F3E5D8]'}`}>
                <h3 className={`text-3xl md:text-4xl font-black text-[#4A3121] flex-1 leading-tight`}>
                  {content.quiz[quizIndex].question}
                </h3>
                <button 
                  onClick={() => {
                    const aud = quizAudios[`${quizIndex}_q`];
                    if (aud) playBase64Audio(aud);
                  }} 
                  className="bg-white p-6 rounded-[28px] text-orange-500 shadow-xl active:scale-90 transition-all"
                >
                   <Volume2 className="w-12 h-12" />
                </button>
              </div>

              <div className={`grid gap-8 mb-16 ${is3to5 ? 'grid-cols-2 md:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'}`}>
                {content.quiz[quizIndex].options.map((option: string) => (
                  <button
                    key={option}
                    onClick={() => handleOptionSelect(option)}
                    disabled={isCorrect !== null}
                    className={`flex items-center justify-center p-10 text-6xl font-black rounded-[50px] border-[10px] transition-all ${
                      selectedOption === option 
                        ? isCorrect ? 'bg-green-50 border-green-500 text-green-700' : 'bg-red-50 border-red-500 text-red-700 animate-shake'
                        : 'bg-white border-gray-100 hover:border-orange-300 text-[#4A3121] shadow-xl'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>

              {isCorrect !== null && (
                <div className={`p-10 rounded-[44px] mb-12 flex items-center gap-10 border-4 shadow-xl bg-white`}>
                  <DotasCharacter variant="checklist" mood={isCorrect ? 'excited' : 'thinking'} />
                  <div>
                    <p className={`font-black text-4xl mb-2 ${isCorrect ? 'text-green-600' : 'text-orange-600'}`}>{isCorrect ? t.super : t.almost}</p>
                    <p className="text-[#6B5A4E] font-bold text-xl leading-relaxed opacity-80">{content.quiz[quizIndex].explanation}</p>
                  </div>
                </div>
              )}

              {isCorrect !== null && (
                <button 
                    onClick={nextStep} 
                    className="mt-auto w-full bg-orange-500 hover:bg-orange-600 text-white py-8 rounded-[36px] text-3xl md:text-4xl font-black shadow-2xl active:scale-95 transition-all"
                >
                  {quizIndex === content.quiz.length - 1 ? t.done : t.nextQuestion}
                </button>
              )}
            </div>
          )}
        </div>
      )}
      
      <button onClick={onBack} className="mt-16 mx-auto flex items-center gap-4 text-orange-500 font-black hover:text-orange-700 transition-all py-5 px-10 rounded-full bg-white shadow-sm border border-orange-100">
        <RotateCcw className="w-7 h-7" /> {t.backToHome}
      </button>
    </div>
  );
};

export default LessonView;
