import React, { useState, useEffect, useRef } from 'react';
import { Clock, ChevronLeft, Download, CheckCircle, AlertCircle, BookOpen, FileText, ArrowRight, Sparkles } from 'lucide-react';
import { CategoryType, Topic, WritingPhase } from './types';
import { TOPICS, CATEGORY_TEMPLATES } from './constants';

const PHASES = {
  INTRO: { duration: 300, label: 'Introduction Phase' }, // 5 mins
  CONCLUSION: { duration: 300, label: 'Conclusion Phase' }, // 5 mins
  REVIEW: { duration: 60, label: 'Review Phase' } // 1 min
};

function App() {
  const [currentTopic, setCurrentTopic] = useState<Topic | null>(null);
  const [phase, setPhase] = useState<WritingPhase>('idle');
  const [timeLeft, setTimeLeft] = useState(0);
  const [introText, setIntroText] = useState('');
  const [conclusionText, setConclusionText] = useState('');
  
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (phase === 'intro' || phase === 'conclusion' || phase === 'review') {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handlePhaseComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const handleTopicSelect = (topic: Topic) => {
    setCurrentTopic(topic);
    // Auto-start introduction phase immediately
    setPhase('intro');
    setTimeLeft(PHASES.INTRO.duration);
    setIntroText('');
    setConclusionText('');
  };

  const handleNextRandomTopic = () => {
    const otherTopics = TOPICS.filter(t => currentTopic ? t.id !== currentTopic.id : true);
    if (otherTopics.length > 0) {
      const randomTopic = otherTopics[Math.floor(Math.random() * otherTopics.length)];
      handleTopicSelect(randomTopic);
    } else if (TOPICS.length > 0) {
      handleTopicSelect(TOPICS[0]);
    }
  };

  const handlePhaseComplete = () => {
    if (timerRef.current) clearInterval(timerRef.current);

    if (phase === 'intro') {
      setPhase('conclusion');
      setTimeLeft(PHASES.CONCLUSION.duration);
    } else if (phase === 'conclusion') {
      setPhase('review');
      setTimeLeft(PHASES.REVIEW.duration);
    } else if (phase === 'review') {
      setPhase('finished');
      setTimeLeft(0);
    }
  };

  const skipToNextPhase = () => {
    handlePhaseComplete();
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleDownload = () => {
    if (!currentTopic) return;
    
    const content = `IELTS Writing Task 2 Practice
Topic: ${currentTopic.title}
Category: ${currentTopic.category}
Question: ${currentTopic.question}

--- INTRODUCTION ---
${introText}

--- CONCLUSION ---
${conclusionText}
`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `IELTS_${currentTopic.title.replace(/\s+/g, '_')}_Practice.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const goBack = () => {
    if (phase !== 'idle' && phase !== 'finished') {
      if (!window.confirm("Are you sure you want to exit? Your progress will be lost.")) return;
    }
    setCurrentTopic(null);
    setPhase('idle');
  };

  // --- Render Helpers ---

  const renderTopicSelection = () => {
    const groupedTopics = Object.values(CategoryType).map(cat => ({
      category: cat,
      topics: TOPICS.filter(t => t.category === cat)
    }));

    return (
      <div className="max-w-6xl mx-auto p-6 space-y-8">
        <header className="text-center space-y-4 mb-12">
          <h1 className="text-4xl font-bold text-slate-800 tracking-tight">IELTS Writing Task 2 Master</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Master the art of Introductions and Conclusions with timed practice sessions. 
            Select a topic below to begin your 11-minute intensive drill automatically.
          </p>
        </header>

        {groupedTopics.map((group) => (
          <div key={group.category} className="space-y-4">
            <h2 className="text-2xl font-semibold text-slate-700 flex items-center gap-2 border-b border-slate-200 pb-2">
              <BookOpen className="w-6 h-6 text-indigo-600" />
              {group.category}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
              {group.topics.map(topic => (
                <button
                  key={topic.id}
                  onClick={() => handleTopicSelect(topic)}
                  className="group text-left p-5 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md hover:border-indigo-300 transition-all duration-200"
                >
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider bg-indigo-50 px-2 py-1 rounded">Topic {topic.id}</span>
                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-500 transition-colors" />
                  </div>
                  <h3 className="mt-3 text-lg font-medium text-slate-800 group-hover:text-indigo-700">{topic.title}</h3>
                  <p className="mt-2 text-sm text-slate-500 line-clamp-2 serif">{topic.question}</p>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderPracticeSession = () => {
    if (!currentTopic) return null;
    
    const templates = CATEGORY_TEMPLATES[currentTopic.category];
    const isIntroReadOnly = phase !== 'intro' && phase !== 'review';
    const isConclusionReadOnly = phase !== 'conclusion' && phase !== 'review';
    const isFinished = phase === 'finished';

    return (
      <div className="flex flex-col h-screen bg-slate-50">
        {/* Header / Top Bar */}
        <header className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between shadow-sm sticky top-0 z-20">
          <div className="flex items-center gap-4">
            <button 
              onClick={goBack}
              className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-full transition-colors"
              title="Back to topics"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <div>
              <h2 className="font-bold text-slate-800">{currentTopic.title}</h2>
              <span className="text-xs text-slate-500 font-medium px-2 py-0.5 bg-slate-100 rounded-full border border-slate-200">
                {currentTopic.category}
              </span>
            </div>
          </div>

          {/* Timer Display */}
          {!isFinished && (
            <div className={`flex flex-col items-center px-6 py-1 rounded-lg border ${timeLeft < 60 ? 'bg-red-50 border-red-200' : 'bg-indigo-50 border-indigo-200'}`}>
              <span className="text-xs uppercase font-bold tracking-wider text-slate-500 mb-0.5">
                 {phase === 'intro' ? 'Phase 1: Introduction' : phase === 'conclusion' ? 'Phase 2: Conclusion' : 'Phase 3: Review'}
              </span>
              <div className={`text-3xl font-mono font-bold ${timeLeft < 60 ? 'text-red-600' : 'text-indigo-600'} flex items-center gap-2`}>
                <Clock className="w-6 h-6" />
                {formatTime(timeLeft)}
              </div>
            </div>
          )}
          
          {/* Actions */}
          <div className="flex items-center gap-3">
            {!isFinished && (
               <button 
               onClick={skipToNextPhase}
               className="text-sm text-slate-500 hover:text-indigo-600 font-medium underline decoration-dotted underline-offset-4"
             >
               Finish Phase Early
             </button>
            )}

            {isFinished && (
              <>
                <button 
                  onClick={handleNextRandomTopic}
                  className="flex items-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 hover:border-indigo-300 text-slate-700 px-5 py-2.5 rounded-lg font-medium shadow-sm transition-all"
                >
                  <ArrowRight className="w-4 h-4" />
                  Next Topic
                </button>
                <button 
                  onClick={handleDownload}
                  className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-2.5 rounded-lg font-medium shadow-sm transition-all animate-pulse"
                >
                  <Download className="w-4 h-4" />
                  Download Result
                </button>
              </>
            )}
          </div>
        </header>

        {/* Main Content Grid */}
        <div className="flex-1 overflow-hidden flex flex-col md:flex-row">
          
          {/* Left Panel: Guidance & Question */}
          <aside className="w-full md:w-1/3 lg:w-1/4 bg-white border-r border-slate-200 flex flex-col overflow-y-auto custom-scroll">
            <div className="p-6 space-y-6">
              {/* Question Box */}
              <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl">
                <h3 className="flex items-center gap-2 text-amber-800 font-semibold mb-2">
                  <AlertCircle className="w-4 h-4" />
                  The Question
                </h3>
                <p className="text-amber-900 serif leading-relaxed text-sm">
                  {currentTopic.question}
                </p>
              </div>

              {/* Vocabulary Box */}
              <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-xl">
                <h3 className="flex items-center gap-2 text-indigo-800 font-semibold mb-3">
                  <Sparkles className="w-4 h-4" />
                  Key Vocabulary
                </h3>
                <div className="space-y-4">
                  <div className={phase === 'conclusion' ? 'opacity-60' : ''}>
                    <h4 className="text-xs font-bold text-indigo-600 uppercase mb-2">For Introduction</h4>
                    <div className="flex flex-wrap gap-2">
                      {currentTopic.vocabulary.intro.map((word, idx) => (
                        <span key={idx} className="text-xs bg-white px-2 py-1 rounded border border-indigo-200 text-indigo-700 font-medium shadow-sm">
                          {word}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className={phase === 'intro' ? 'opacity-60' : ''}>
                    <h4 className="text-xs font-bold text-green-600 uppercase mb-2">For Conclusion</h4>
                    <div className="flex flex-wrap gap-2">
                      {currentTopic.vocabulary.conclusion.map((word, idx) => (
                        <span key={idx} className="text-xs bg-white px-2 py-1 rounded border border-green-200 text-green-700 font-medium shadow-sm">
                          {word}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Templates */}
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Introduction Structure</h4>
                  <div className="space-y-3">
                    {templates.intro.map((step) => (
                      <div key={step.step} className={`text-sm p-3 rounded-lg border ${phase === 'intro' || phase === 'review' ? 'bg-blue-50 border-blue-100' : 'bg-slate-50 border-slate-100 opacity-60'}`}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-slate-700 text-xs bg-white px-2 py-0.5 rounded border border-slate-200">Sentence {step.step}</span>
                          <span className="text-[10px] uppercase font-bold text-slate-400">{step.function}</span>
                        </div>
                        <p className="text-slate-600 italic text-xs leading-relaxed mt-2">"{step.template}"</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-6">
                  <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Conclusion Structure</h4>
                  <div className="space-y-3">
                    {templates.conclusion.map((step) => (
                      <div key={step.step} className={`text-sm p-3 rounded-lg border ${phase === 'conclusion' || phase === 'review' ? 'bg-green-50 border-green-100' : 'bg-slate-50 border-slate-100 opacity-60'}`}>
                         <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-slate-700 text-xs bg-white px-2 py-0.5 rounded border border-slate-200">Sentence {step.step}</span>
                          <span className="text-[10px] uppercase font-bold text-slate-400">{step.function}</span>
                        </div>
                        <p className="text-slate-600 italic text-xs leading-relaxed mt-2">"{step.template}"</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Right Panel: Writing Area */}
          <main className="flex-1 flex flex-col bg-slate-50 overflow-y-auto p-4 md:p-8">
            <div className="max-w-3xl mx-auto w-full space-y-6">
              
              {/* Introduction Input */}
              <div className={`transition-all duration-500 ${phase === 'intro' ? 'ring-4 ring-blue-100 rounded-xl' : ''}`}>
                 <div className="flex justify-between items-center mb-2 px-1">
                   <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                     <FileText className="w-4 h-4 text-blue-500" />
                     Introduction
                   </label>
                   {phase !== 'intro' && phase !== 'review' && (
                     <span className="text-xs text-slate-400 flex items-center gap-1">
                       <CheckCircle className="w-3 h-3" /> Read Only
                     </span>
                   )}
                 </div>
                 <textarea
                    disabled={isIntroReadOnly}
                    value={introText}
                    onChange={(e) => setIntroText(e.target.value)}
                    placeholder="Start with 'In recent years...'"
                    className={`w-full h-48 p-4 rounded-xl border shadow-sm resize-none focus:outline-none focus:ring-2 transition-all leading-relaxed serif text-lg
                      ${isIntroReadOnly ? 'bg-slate-100 text-slate-600 border-slate-200' : 'bg-white border-slate-300 focus:border-blue-500 focus:ring-blue-200 text-slate-800'}
                    `}
                 />
                 <div className="flex justify-end px-1 mt-1">
                    <span className="text-xs text-slate-400">{introText.trim().split(/\s+/).filter(w => w.length > 0).length} words</span>
                 </div>
              </div>

              {/* Conclusion Input */}
              {(phase !== 'intro') && (
                <div className={`transition-all duration-500 animate-in fade-in slide-in-from-bottom-4 ${phase === 'conclusion' ? 'ring-4 ring-green-100 rounded-xl' : ''}`}>
                   <div className="flex justify-between items-center mb-2 px-1">
                    <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                       <FileText className="w-4 h-4 text-green-500" />
                       Conclusion
                    </label>
                    {phase !== 'conclusion' && phase !== 'review' && (
                       <span className="text-xs text-slate-400 flex items-center gap-1">
                         <CheckCircle className="w-3 h-3" /> Read Only
                       </span>
                    )}
                   </div>
                   <textarea
                      disabled={isConclusionReadOnly}
                      value={conclusionText}
                      onChange={(e) => setConclusionText(e.target.value)}
                      placeholder="Start with 'In conclusion...'"
                      className={`w-full h-48 p-4 rounded-xl border shadow-sm resize-none focus:outline-none focus:ring-2 transition-all leading-relaxed serif text-lg
                        ${isConclusionReadOnly ? 'bg-slate-100 text-slate-600 border-slate-200' : 'bg-white border-slate-300 focus:border-green-500 focus:ring-green-200 text-slate-800'}
                      `}
                   />
                    <div className="flex justify-end px-1 mt-1">
                      <span className="text-xs text-slate-400">{conclusionText.trim().split(/\s+/).filter(w => w.length > 0).length} words</span>
                   </div>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {currentTopic ? renderPracticeSession() : renderTopicSelection()}
    </div>
  );
}

export default App;