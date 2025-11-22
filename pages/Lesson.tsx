import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { Lesson } from '../types';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';
import { Check, ChevronRight, AlertCircle, Trophy, ArrowRight, BookOpen, CheckCircle2, Lock, Wallet } from 'lucide-react';
import { AiTutor } from '../components/AiTutor';
import { Tooltip } from '../components/Tooltip';

export const LessonView: React.FC = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const { user, refreshUser, isWalletConnected, connectWallet } = useApp();
  const { addToast } = useToast();
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  
  // Quiz State
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizResult, setQuizResult] = useState<{score: number, passed: boolean} | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (courseId) {
      api.lessons.getByCourseId(courseId).then(data => {
        setLessons(data);
        
        // Auto-navigate to first uncompleted lesson if user is available
        if (user && user.completedLessonIds) {
            const firstUncompleted = data.findIndex(l => !user.completedLessonIds.includes(l.id));
            if (firstUncompleted !== -1) {
                setCurrentLessonIndex(firstUncompleted);
            }
        }
        setLoading(false);
      });
    }
  }, [courseId, user]);

  const currentLesson = lessons[currentLessonIndex];

  const handleNext = () => {
    if (currentLessonIndex < lessons.length - 1) {
      setCurrentLessonIndex(prev => prev + 1);
      setShowQuiz(false);
      setQuizResult(null);
      setQuizAnswers({});
    }
  };

  const submitQuiz = async () => {
    if (!currentLesson) return;

    // Wallet Check
    if (!isWalletConnected) {
        addToast("Please connect your wallet to receive rewards!", "error");
        return;
    }

    setIsSubmitting(true);

    // Calculate Score locally for demo
    let correctCount = 0;
    currentLesson.quiz.forEach(q => {
      if (quizAnswers[q.id] === q.correctOptionIndex) correctCount++;
    });

    const passed = correctCount === currentLesson.quiz.length;
    setQuizResult({ score: correctCount, passed });

    if (passed) {
       try {
           await api.user.updateProgress(currentLesson.id, currentLesson.xpReward, currentLesson.adaReward);
           await refreshUser();
           addToast(`Mission Complete! Earned ${currentLesson.adaReward} ADA`, "success");
       } catch (e) {
           addToast("Failed to update progress", "error");
       }
    } else {
        addToast("Mission failed. Review the content and try again.", "error");
    }

    setIsSubmitting(false);
  };

  const isCompleted = (lessonId: string) => user?.completedLessonIds.includes(lessonId);

  if (loading) return <div className="min-h-screen bg-[#0f172a] flex items-center justify-center text-white">Loading Mission Data...</div>;
  if (!currentLesson) return <div className="min-h-screen bg-[#0f172a] flex items-center justify-center text-white">Lesson not found.</div>;

  return (
    <div className="min-h-screen bg-[#0f172a] flex flex-col lg:flex-row">
      
      {/* Sidebar / Playlist */}
      <div className="w-full lg:w-80 bg-slate-950 border-r border-slate-800 flex-shrink-0 overflow-y-auto h-64 lg:h-screen lg:sticky lg:top-0 z-20">
        <div className="p-6 border-b border-slate-800">
          <Link to="/courses" className="text-sm text-slate-400 hover:text-white mb-6 block flex items-center transition-colors">
              <ArrowRight className="w-4 h-4 mr-1 rotate-180" /> Back to Catalogue
          </Link>
          <h2 className="text-lg font-bold text-white flex items-center">
              <BookOpen className="w-5 h-5 mr-2 text-ada-400" /> Course Content
          </h2>
        </div>
        <div className="py-2">
          {lessons.map((l, idx) => {
            const completed = isCompleted(l.id);
            const active = idx === currentLessonIndex;
            
            return (
                <button 
                key={l.id}
                onClick={() => { setCurrentLessonIndex(idx); setShowQuiz(false); setQuizResult(null); }}
                className={`w-full text-left px-6 py-4 transition-all flex items-center justify-between group relative overflow-hidden ${
                    active ? 'bg-slate-800/80' : 'hover:bg-slate-900'
                }`}
                >
                {/* Active Indicator */}
                {active && <div className="absolute left-0 top-0 bottom-0 w-1 bg-ada-500"></div>}
                
                <div className="flex-1 pr-4">
                    <div className="flex items-center justify-between mb-1">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Lesson {idx + 1}</div>
                        {completed && <div className="text-[10px] bg-green-900/30 text-green-400 px-1.5 rounded border border-green-900/50">Done</div>}
                    </div>
                    <div className={`text-sm font-medium transition-colors ${active ? 'text-white' : 'text-slate-400 group-hover:text-slate-300'}`}>
                        {l.title}
                    </div>
                </div>
                
                {completed ? (
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-900/20">
                        <Check size={14} className="text-white" strokeWidth={3} />
                    </div>
                ) : (
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-[10px] font-medium ${active ? 'border-ada-500 text-ada-500' : 'border-slate-700 text-slate-600'}`}>
                        {idx + 1}
                    </div>
                )}
                </button>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto relative bg-[#0f172a] min-h-screen">
        <div className="max-w-4xl mx-auto px-6 py-12 pb-32">
          
          {/* Header */}
          <div className="mb-10">
            <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full text-xs font-bold border border-slate-700">Lesson {currentLesson.order}</span>
                {isCompleted(currentLesson.id) && (
                    <span className="bg-green-500/10 text-green-400 px-3 py-1 rounded-full text-xs font-bold border border-green-500/20 flex items-center">
                        <CheckCircle2 className="w-3 h-3 mr-1.5" /> Completed
                    </span>
                )}
            </div>
            <h1 className="text-4xl font-bold text-white mb-6 leading-tight">{currentLesson.title}</h1>
            <div className="flex items-center gap-4 text-sm">
               <Tooltip content="Experience points earned for passing the quiz">
                   <div className="flex items-center text-ada-300 bg-ada-500/10 px-3 py-1.5 rounded-lg border border-ada-500/20 cursor-help">
                       <Trophy className="w-4 h-4 mr-2" /> 
                       <span className="font-bold">+{currentLesson.xpReward} XP</span>
                   </div>
               </Tooltip>
               <Tooltip content="Real ADA sent to your wallet upon completion">
                   <div className="flex items-center text-green-400 bg-green-500/10 px-3 py-1.5 rounded-lg border border-green-500/20 cursor-help">
                       <span className="font-bold mr-1">₳</span> 
                       <span className="font-bold">+{currentLesson.adaReward} ADA</span>
                   </div>
               </Tooltip>
            </div>
          </div>

          {/* Video Area */}
          {currentLesson.videoUrl && (
            <div className="aspect-video bg-black rounded-2xl overflow-hidden mb-10 border border-slate-800 shadow-2xl ring-1 ring-slate-700/50">
               <iframe 
                 width="100%" 
                 height="100%" 
                 src={currentLesson.videoUrl} 
                 title="Lesson Video"
                 frameBorder="0" 
                 allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                 allowFullScreen
               ></iframe>
            </div>
          )}

          {/* Text Content */}
          {!showQuiz ? (
            <div className="prose prose-invert prose-lg max-w-none mb-16">
               {/* Simple markdown-like rendering */}
               {currentLesson.content.split('\n').map((line, i) => {
                 if (line.startsWith('# ')) return <h1 key={i} className="text-3xl font-bold text-white mt-8 mb-4 border-b border-slate-800 pb-4">{line.replace('# ', '')}</h1>;
                 if (line.startsWith('## ')) return <h2 key={i} className="text-2xl font-bold text-white mt-8 mb-4">{line.replace('## ', '')}</h2>;
                 if (line.startsWith('### ')) return <h3 key={i} className="text-xl font-bold text-white mt-6 mb-3 text-ada-300">{line.replace('### ', '')}</h3>;
                 if (line.startsWith('* ')) return <li key={i} className="ml-4 text-slate-300 list-disc mb-2">{line.replace('* ', '')}</li>;
                 return <p key={i} className="text-slate-300 mb-4 leading-relaxed">{line}</p>;
               })}
            </div>
          ) : (
            /* QUIZ MODE */
            <div className="bg-slate-800/30 border border-slate-700 rounded-3xl p-8 mb-12 animate-fade-in shadow-2xl relative">
               
               {/* Wallet Lock Overlay if not connected */}
               {!isWalletConnected && !quizResult && (
                   <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm z-10 rounded-3xl flex flex-col items-center justify-center p-6 text-center">
                       <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4 border border-slate-700">
                           <Lock className="w-8 h-8 text-ada-400" />
                       </div>
                       <h3 className="text-xl font-bold text-white mb-2">Wallet Connection Required</h3>
                       <p className="text-slate-400 mb-6 max-w-md">To ensure you receive your ADA rewards directly, please connect your Cardano wallet before starting the quiz.</p>
                       <button 
                         onClick={connectWallet}
                         className="flex items-center bg-ada-600 hover:bg-ada-500 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-ada-500/25 hover:scale-105"
                       >
                           <Wallet className="w-5 h-5 mr-2" /> Connect Wallet
                       </button>
                   </div>
               )}

               <div className="flex items-center justify-between mb-8 border-b border-slate-700 pb-6">
                   <h2 className="text-2xl font-bold text-white">Knowledge Check</h2>
                   <span className="text-slate-400 text-sm font-medium">Question 1 of {currentLesson.quiz.length}</span>
               </div>
               
               {quizResult ? (
                 <div className="text-center py-8">
                   {quizResult.passed ? (
                     <div className="animate-fade-in-up">
                       <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-500/30">
                         <Trophy className="w-12 h-12 text-white" />
                       </div>
                       <h3 className="text-3xl font-bold text-white mb-2">Mission Complete!</h3>
                       <p className="text-slate-400 mb-8 text-lg">You've mastered this concept and earned rewards.</p>
                       
                       <div className="flex justify-center gap-4 mb-8">
                           <div className="bg-slate-800 rounded-xl p-4 min-w-[120px]">
                               <div className="text-sm text-slate-500 mb-1">XP Earned</div>
                               <div className="text-2xl font-bold text-ada-400">+{currentLesson.xpReward}</div>
                           </div>
                           <div className="bg-slate-800 rounded-xl p-4 min-w-[120px]">
                               <div className="text-sm text-slate-500 mb-1">ADA Earned</div>
                               <div className="text-2xl font-bold text-green-400">+{currentLesson.adaReward}</div>
                           </div>
                       </div>

                       <button onClick={handleNext} className="bg-white text-slate-900 hover:bg-gray-200 px-10 py-4 rounded-xl font-bold transition-all shadow-xl hover:scale-105 flex items-center mx-auto">
                         Continue Journey <ArrowRight className="inline ml-2 w-5 h-5" />
                       </button>
                     </div>
                   ) : (
                     <div className="animate-fade-in">
                       <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                         <AlertCircle className="w-10 h-10 text-red-400" />
                       </div>
                       <h3 className="text-2xl font-bold text-white mb-2">Not quite there yet</h3>
                       <p className="text-slate-400 mb-8">You scored {quizResult.score}/{currentLesson.quiz.length}. Review the material and try again.</p>
                       <button onClick={() => {setQuizResult(null); setQuizAnswers({});}} className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-3 rounded-xl font-bold border border-slate-600 transition-all">Retry Quiz</button>
                     </div>
                   )}
                 </div>
               ) : (
                 <div className="space-y-10">
                   {currentLesson.quiz.map((q, idx) => (
                     <div key={q.id} className="animate-fade-in" style={{animationDelay: `${idx * 0.1}s`}}>
                       <h4 className="text-xl text-white font-medium mb-4 leading-snug">{idx + 1}. {q.text}</h4>
                       <div className="grid grid-cols-1 gap-3">
                         {q.options.map((opt, optIdx) => (
                           <button
                             key={optIdx}
                             onClick={() => setQuizAnswers(prev => ({ ...prev, [q.id]: optIdx }))}
                             disabled={!isWalletConnected}
                             className={`w-full text-left p-5 rounded-xl border transition-all duration-200 group relative overflow-hidden ${
                               quizAnswers[q.id] === optIdx 
                               ? 'bg-ada-600 border-ada-500 text-white shadow-lg shadow-ada-500/20' 
                               : 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800 hover:border-slate-600'
                             }`}
                           >
                             <div className="flex items-center">
                                 <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mr-4 transition-colors ${
                                     quizAnswers[q.id] === optIdx ? 'border-white bg-white/20' : 'border-slate-600 group-hover:border-slate-500'
                                 }`}>
                                     {quizAnswers[q.id] === optIdx && <div className="w-2.5 h-2.5 bg-white rounded-full"></div>}
                                 </div>
                                 <span className="font-medium">{opt}</span>
                             </div>
                           </button>
                         ))}
                       </div>
                     </div>
                   ))}
                   <div className="pt-6 border-t border-slate-700/50">
                     <button 
                       onClick={submitQuiz}
                       disabled={Object.keys(quizAnswers).length !== currentLesson.quiz.length || isSubmitting || !isWalletConnected}
                       className="w-full bg-gradient-to-r from-ada-500 to-cyan-500 hover:from-ada-400 hover:to-cyan-400 text-white font-bold py-4 rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-[1.01] flex items-center justify-center"
                     >
                       {!isWalletConnected ? (
                           <>Connect Wallet to Submit</>
                       ) : isSubmitting ? (
                           'Verifying Answers...' 
                       ) : (
                           'Submit Mission'
                       )}
                     </button>
                   </div>
                 </div>
               )}
            </div>
          )}

          {/* Bottom Actions */}
          {!showQuiz && !quizResult && (
            <div className="flex justify-end pt-8 border-t border-slate-800">
              {isCompleted(currentLesson.id) ? (
                   <button 
                    onClick={handleNext}
                    className="flex items-center bg-slate-800 hover:bg-slate-700 text-white px-8 py-4 rounded-xl font-bold transition-all border border-slate-700 hover:border-slate-600"
                  >
                    Next Lesson <ArrowRight className="ml-2 w-5 h-5" />
                  </button>
              ) : (
                  <button 
                    onClick={() => {
                        if (!isWalletConnected) {
                            addToast("You need to connect your wallet first.", "info");
                        }
                        setShowQuiz(true);
                    }}
                    className="flex items-center bg-white text-slate-900 hover:bg-gray-200 px-10 py-4 rounded-xl font-bold transition-all shadow-xl shadow-white/10 hover:scale-105"
                  >
                    Ready for Quiz <ChevronRight className="ml-2 w-5 h-5" />
                  </button>
              )}
            </div>
          )}

        </div>
        
        {/* AI Tutor Floating Button */}
        <AiTutor lessonContext={currentLesson.content} />
      </div>
    </div>
  );
};