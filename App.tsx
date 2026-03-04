
import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import LandingHeader from './components/LandingHeader';
import LandingPage from './components/LandingPage';
import { LoginPage, RegisterPage } from './components/AuthPages';
import SubjectGrid from './components/SubjectGrid';
import LessonView from './components/LessonView';
import ParentPortal from './components/ParentPortal';
import GoalTracker from './components/GoalTracker';
import DotasCharacter from './components/DotasCharacter';
import ChallengeList from './components/ChallengeList';
import { UserProfile, AgeGroup, AGE_GROUP_CONFIG, Language, LessonHistoryEntry } from './types';
import { AVATARS } from './constants';
import { translations } from './translations';
import { Star, ChevronDown, LayoutDashboard, Compass } from 'lucide-react';

const STORAGE_KEY = 'dotas_user_data_v2';

const DEFAULT_USER: UserProfile = {
  name: 'Bram',
  age: 7,
  ageGroup: '6-7',
  language: 'nl',
  points: 0,
  avatar: AVATARS[0],
  isSubscribed: false,
  dailyGoalTarget: 50,
  dailyGoalProgress: 0,
  completedSubjectIds: [],
  history: [],
  totalPlayTime: 0
};

type ViewState = 'landing' | 'login' | 'register' | 'app' | 'parent';

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return DEFAULT_USER;
  });

  const [currentView, setCurrentView] = useState<ViewState>(user.isSubscribed ? 'app' : 'landing');
  const [currentSubject, setCurrentSubject] = useState<string | null>(null);
  const [showCelebration, setShowCelebration] = useState(false);
  const [earnedPoints, setEarnedPoints] = useState(0);
  const [goalMetThisTurn, setGoalMetThisTurn] = useState(false);
  const [showAgeSwitcher, setShowAgeSwitcher] = useState(false);
  const [randomFact, setRandomFact] = useState('');
  
  const lessonStartTimeRef = useRef<number | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  }, [user]);

  const t = translations[user.language];

  useEffect(() => {
    if (t.funFacts) {
      const facts = t.funFacts as string[];
      setRandomFact(facts[Math.floor(Math.random() * facts.length)]);
    }
  }, [user.language]);

  const startTrialFlow = () => {
    setCurrentView('register');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogin = () => {
    setCurrentView('login');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const completeAuth = () => {
    setUser(prev => ({ ...prev, isSubscribed: true }));
    setCurrentView('app');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoHome = () => {
    setCurrentSubject(null);
    setCurrentView('landing');
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAgeChange = (group: AgeGroup) => {
    setUser(prev => ({ ...prev, ageGroup: group }));
    setShowAgeSwitcher(false);
  };

  const handleLanguageChange = (lang: Language) => {
    setUser(prev => ({ ...prev, language: lang }));
  };

  const handleStartLesson = (id: string) => {
    setCurrentSubject(id);
    lessonStartTimeRef.current = Date.now();
  };

  const handleChallengeComplete = (points: number) => {
    const oldProgress = user.dailyGoalProgress;
    const newProgress = oldProgress + points;
    const goalMet = oldProgress < user.dailyGoalTarget && newProgress >= user.dailyGoalTarget;

    setUser(prev => ({
      ...prev,
      points: prev.points + points,
      dailyGoalProgress: newProgress
    }));

    setEarnedPoints(points);
    setGoalMetThisTurn(goalMet);
    setShowCelebration(true);

    setTimeout(() => {
      setShowCelebration(false);
      setGoalMetThisTurn(false);
    }, 5000);
  };

  const handleLessonFinish = (points: number) => {
    const duration = lessonStartTimeRef.current ? Math.floor((Date.now() - lessonStartTimeRef.current) / 1000) : 0;
    const oldProgress = user.dailyGoalProgress;
    const newProgress = oldProgress + points;
    const goalMet = oldProgress < user.dailyGoalTarget && newProgress >= user.dailyGoalTarget;
    
    const subjectId = currentSubject || 'unknown';
    const isNewCompletion = !user.completedSubjectIds.includes(subjectId);

    const newHistoryEntry: LessonHistoryEntry = {
      subjectId,
      points,
      timestamp: Date.now(),
      duration
    };

    setUser(prev => ({ 
      ...prev, 
      points: prev.points + points,
      dailyGoalProgress: newProgress,
      totalPlayTime: prev.totalPlayTime + duration,
      history: [newHistoryEntry, ...prev.history].slice(0, 50),
      completedSubjectIds: isNewCompletion 
        ? [...prev.completedSubjectIds, subjectId] 
        : prev.completedSubjectIds
    }));

    setEarnedPoints(points);
    setGoalMetThisTurn(goalMet);
    setShowCelebration(true);
    setCurrentSubject(null);
    lessonStartTimeRef.current = null;
    
    setTimeout(() => {
      setShowCelebration(false);
      setGoalMetThisTurn(false);
    }, 5000);
  };

  if (currentView === 'landing') {
    return (
      <div className="min-h-screen">
        <LandingHeader 
          onStartTrial={startTrialFlow} 
          onLogin={handleLogin} 
          onScrollTo={scrollToSection} 
          language={user.language}
          onChangeLanguage={handleLanguageChange}
        />
        <LandingPage onStartTrial={startTrialFlow} language={user.language} />
      </div>
    );
  }

  if (currentView === 'login') {
    return <LoginPage onSuccess={completeAuth} onSwitch={() => setCurrentView('register')} onGoHome={() => setCurrentView('landing')} language={user.language} />;
  }

  if (currentView === 'register') {
    return <RegisterPage onSuccess={completeAuth} onSwitch={() => setCurrentView('login')} onGoHome={() => setCurrentView('landing')} language={user.language} />;
  }

  if (currentView === 'parent') {
    return (
      <ParentPortal 
        user={user} 
        onClose={() => { setCurrentView('app'); window.scrollTo(0,0); }} 
        onUpdateSubscription={() => {}}
        onUpdateGoal={(val) => setUser(prev => ({...prev, dailyGoalTarget: val}))}
        onUpdateAvatar={(url) => setUser(prev => ({...prev, avatar: url}))}
        onResetProgress={() => { setUser(DEFAULT_USER); setCurrentView('landing'); }}
      />
    );
  }

  const themeClass = AGE_GROUP_CONFIG[user.ageGroup].theme;

  return (
    <div className={`min-h-screen pb-32 transition-colors duration-700 ${themeClass}`}>
      <Header 
        user={user} 
        onOpenParentPortal={() => setCurrentView('parent')} 
        onGoHome={handleGoHome}
        onChangeLanguage={handleLanguageChange}
      />

      <main className="container mx-auto max-w-6xl px-6 sm:px-10 py-8 sm:py-12">
        {!currentSubject ? (
          <>
            <div className="mb-12 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
              <div className="flex flex-col items-center md:items-start gap-4">
                <DotasCharacter variant="standard" mood="happy" speechBubble={`${t.hello} ${user.name}! ${t.dotasGreeting}`} />
                
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-4">
                  <div className="relative">
                    <button 
                      onClick={() => setShowAgeSwitcher(!showAgeSwitcher)}
                      className="flex items-center gap-2 text-blue-600 font-black bg-white/80 hover:bg-white px-6 py-3 rounded-2xl transition-all border border-blue-100 shadow-sm active:scale-95"
                    >
                      <Star className="w-5 h-5 fill-current" />
                      {AGE_GROUP_CONFIG[user.ageGroup].label[user.language]}
                      <ChevronDown className={`w-5 h-5 transition-transform ${showAgeSwitcher ? 'rotate-180' : ''}`} />
                    </button>

                    {showAgeSwitcher && (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0 mt-3 bg-white rounded-[32px] shadow-2xl p-2 z-50 border border-blue-50 min-w-[220px] animate-bounce-in">
                        {(['3-5', '6-7', '8-9'] as AgeGroup[]).map(group => (
                          <button
                            key={group}
                            onClick={() => handleAgeChange(group)}
                            className={`w-full text-left px-5 py-4 rounded-2xl font-black transition-colors ${user.ageGroup === group ? 'bg-blue-600 text-white shadow-lg' : 'hover:bg-blue-50 text-blue-800'}`}
                          >
                            {AGE_GROUP_CONFIG[group].label[user.language]}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <button 
                    onClick={() => setCurrentView('parent')}
                    className="flex items-center gap-2 text-gray-500 font-bold bg-white/40 hover:bg-white/80 px-5 py-3 rounded-2xl transition-all border border-gray-100 shadow-sm active:scale-95 text-sm"
                  >
                    <LayoutDashboard className="w-4 h-4" /> 
                    <span>{t.parentPortal}</span>
                  </button>
                </div>
              </div>
              <div className="w-full max-w-xs md:w-auto">
                <GoalTracker progress={user.dailyGoalProgress} target={user.dailyGoalTarget} />
              </div>
            </div>

            {/* Safari Challenges Section */}
            <div className="mb-20">
               <ChallengeList onComplete={handleChallengeComplete} language={user.language} />
            </div>
            
            <div className="mb-16">
              <h3 className="text-3xl font-black text-gray-800 mb-8 flex items-center gap-3">
                 <Star className="w-8 h-8 text-yellow-500 fill-current" /> Onderwerpen
              </h3>
              <SubjectGrid 
                onSelect={handleStartLesson} 
                completedIds={user.completedSubjectIds}
                language={user.language}
              />
            </div>

            <div className="mt-16">
                <div className="bg-white rounded-[50px] p-10 md:p-14 shadow-sm border border-blue-50 flex flex-col lg:flex-row items-center gap-10 transition-all hover:shadow-xl hover:border-blue-100 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none rotate-12">
                       <DotasCharacter variant="explorer" mood="excited" className="scale-150" />
                    </div>
                    <div className="shrink-0">
                        <DotasCharacter variant="explorer" mood="thinking" />
                    </div>
                    <div className="flex-1 text-center lg:text-left">
                        <h3 className="text-3xl font-black text-gray-800 mb-3 uppercase tracking-tight">{t.suggestion}</h3>
                        <p className="text-gray-600 leading-relaxed font-bold text-xl opacity-90">
                            {randomFact}
                        </p>
                    </div>
                    <button 
                        onClick={() => handleStartLesson('stars')}
                        className="w-full lg:w-auto bg-yellow-400 hover:bg-yellow-500 text-white px-12 py-6 rounded-[36px] text-2xl font-black shadow-2xl transition-all transform hover:scale-105 active:scale-95 shadow-yellow-100"
                    >
                        {t.playNow}
                    </button>
                </div>
            </div>
          </>
        ) : (
          <LessonView 
            subjectId={currentSubject} 
            ageGroup={user.ageGroup} 
            language={user.language}
            onFinish={handleLessonFinish}
            onBack={() => setCurrentSubject(null)}
          />
        )}
      </main>

      {showCelebration && (
        <div className="fixed inset-0 z-[400] flex items-center justify-center p-6">
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm"></div>
          <div className="bg-white p-12 rounded-[50px] shadow-2xl flex flex-col items-center gap-8 bounce-in relative z-50 border-[12px] border-yellow-400 max-w-sm text-center">
            {goalMetThisTurn ? (
                <>
                    <div className="relative">
                        <DotasCharacter variant="mission" mood="excited" className="scale-150" />
                        <Star className="absolute -top-4 -right-4 w-14 h-14 text-yellow-400 fill-current animate-pulse" />
                    </div>
                    <div>
                        <h2 className="text-4xl font-black text-blue-900 mb-2 leading-none">{t.goalReached}</h2>
                        <p className="text-xl text-orange-600 font-black">{t.champion}</p>
                    </div>
                </>
            ) : (
                <>
                    <DotasCharacter variant="mission" mood="proud" className="scale-150" />
                    <div>
                        <h2 className="text-4xl font-black text-blue-900 mb-2 leading-none">{t.lessonFinished}</h2>
                        <p className="text-2xl text-orange-500 font-black">+{earnedPoints} {t.points}!</p>
                    </div>
                </>
            )}
            <button onClick={() => setShowCelebration(false)} className="w-full bg-blue-600 text-white px-10 py-5 rounded-[32px] font-black text-xl shadow-xl transition-all active:scale-95">
              {t.keepGoing}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
