import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { api } from '../services/api';
import { useApp } from '../context/AppContext';
import { Difficulty, Lesson } from '../types';
import { ArrowLeft, Save, Loader2, Plus, Trash2, FileText, PlayCircle, HelpCircle, AlertTriangle, CheckCircle, Image as ImageIcon, Upload } from 'lucide-react';

export const CourseEditor: React.FC = () => {
  const navigate = useNavigate();
  const { courseId } = useParams<{ courseId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const { user } = useApp();
  
  const [isLoading, setIsLoading] = useState(false);
  const [isInitializing, setIsInitializing] = useState(!!courseId);
  const [error, setError] = useState<string | null>(null);

  const activeTab = (searchParams.get('tab') as 'details' | 'curriculum') || 'details';

  const setActiveTab = (tab: 'details' | 'curriculum') => {
    setSearchParams({ tab });
  };

  // Course Data State
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Blockchain',
    difficulty: Difficulty.Beginner,
    thumbnailUrl: 'https://picsum.photos/800/600?grayscale',
    totalAdaReward: 10,
    isPublished: false
  });

  // Lessons State
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [isLessonModalOpen, setIsLessonModalOpen] = useState(false);
  const [currentLesson, setCurrentLesson] = useState<Partial<Lesson>>({
      title: '',
      content: '',
      videoUrl: '',
      xpReward: 100,
      adaReward: 5,
      quiz: []
  });

  // Quiz State inside Lesson Modal
  const [newQuestion, setNewQuestion] = useState({
      text: '',
      correctIndex: 0,
      options: ['', '', '', '']
  });

  // Predefined thumbnails
  const THUMBNAIL_PRESETS = [
      'https://picsum.photos/800/600?grayscale&blur=2',
      'https://picsum.photos/800/601?grayscale',
      'https://picsum.photos/800/602?grayscale&blur=1',
      'https://picsum.photos/800/603?grayscale'
  ];

  // Load existing course data if in Edit Mode
  useEffect(() => {
    if (courseId) {
        const loadCourse = async () => {
            try {
                const course = await api.courses.getById(courseId);
                if (course) {
                    setFormData({
                        title: course.title,
                        description: course.description,
                        category: course.category,
                        difficulty: course.difficulty,
                        thumbnailUrl: course.thumbnailUrl,
                        totalAdaReward: course.totalAdaReward,
                        isPublished: course.isPublished || false
                    });

                    const lessonData = await api.lessons.getByCourseId(courseId);
                    setLessons(lessonData);
                } else {
                    setError("Course not found");
                }
            } catch (e) {
                console.error(e);
                setError("Failed to load course data");
            } finally {
                setIsInitializing(false);
            }
        };
        loadCourse();
    }
  }, [courseId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const value = e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value;
    setFormData(prev => ({ ...prev, [e.target.name]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
            setFormData(prev => ({ ...prev, thumbnailUrl: reader.result as string }));
        };
        reader.readAsDataURL(file);
    }
  };

  const handleSaveCourse = async () => {
    setError(null);
    if (!user) return;
    
    // Validation
    if (!formData.title.trim()) {
        setError("Course Title is required.");
        return;
    }
    if (!formData.description.trim()) {
        setError("Description is required.");
        return;
    }
    if (lessons.length === 0) {
        setError("You must add at least one lesson to publish a course.");
        return;
    }
    
    setIsLoading(true);
    try {
        // Calculate totals
        const totalXp = lessons.reduce((acc, l) => acc + (l.xpReward || 0), 0);
        const courseData = {
            id: courseId || '', 
            title: formData.title,
            description: formData.description,
            category: formData.category as any,
            difficulty: formData.difficulty as Difficulty,
            thumbnailUrl: formData.thumbnailUrl,
            totalAdaReward: Number(formData.totalAdaReward),
            totalXp: totalXp, 
            lessonsCount: lessons.length,
            authorId: user.id,
            isPublished: formData.isPublished
        };

        if (courseId) {
            await api.creator.updateCourse(courseId, courseData, lessons as Lesson[]);
        } else {
            await api.creator.createCourse(courseData, lessons as Lesson[]);
        }
        
        navigate('/creator/studio');
    } catch (error) {
        console.error("Failed to save course", error);
        setError("Failed to save course. Please try again.");
    } finally {
        setIsLoading(false);
    }
  };

  // Lesson Management Logic
  const addLesson = () => {
      if (!currentLesson.title) return;
      setLessons(prev => [...prev, {
          ...currentLesson,
          id: `temp-${Date.now()}`,
          courseId: courseId || 'temp',
          order: prev.length + 1,
          xpReward: Number(currentLesson.xpReward) || 0,
          adaReward: Number(currentLesson.adaReward) || 0
      } as Lesson]);
      setIsLessonModalOpen(false);
      setCurrentLesson({
        title: '',
        content: '',
        videoUrl: '',
        xpReward: 100,
        adaReward: 5,
        quiz: []
      });
  };

  const removeLesson = (idx: number) => {
      setLessons(prev => prev.filter((_, i) => i !== idx));
  };

  const addQuizQuestion = () => {
      if (!newQuestion.text || newQuestion.options.some(o => !o)) return;
      
      const q = {
          id: `q-${Date.now()}`,
          text: newQuestion.text,
          options: [...newQuestion.options],
          correctOptionIndex: newQuestion.correctIndex
      };

      setCurrentLesson(prev => ({
          ...prev,
          quiz: [...(prev.quiz || []), q]
      }));

      setNewQuestion({ text: '', correctIndex: 0, options: ['', '', '', ''] });
  };

  if (isInitializing) {
      return <div className="min-h-screen bg-[#020617] flex items-center justify-center text-white">Loading Course Data...</div>;
  }

  return (
    <div className="min-h-screen bg-[#020617] py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <button onClick={() => navigate('/creator/studio')} className="flex items-center text-slate-400 hover:text-white transition-colors self-start">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Studio
            </button>
            <div className="flex flex-col md:flex-row items-center space-y-3 md:space-y-0 md:space-x-4 w-full md:w-auto">
                {error && (
                    <div className="text-red-400 text-sm flex items-center bg-red-900/20 px-3 py-2 rounded-lg">
                        <AlertTriangle className="w-4 h-4 mr-2" /> {error}
                    </div>
                )}
                <div className="flex items-center space-x-3">
                    <span className="text-slate-400 text-sm hidden sm:inline">{lessons.length} Lessons</span>
                    <button 
                        onClick={handleSaveCourse}
                        disabled={isLoading}
                        className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-2.5 rounded-xl font-bold flex items-center transition-all shadow-lg shadow-purple-500/25 w-full md:w-auto justify-center"
                    >
                        {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Save className="w-5 h-5 mr-2" /> {formData.isPublished ? (courseId ? 'Update & Publish' : 'Publish Course') : 'Save Draft'}</>}
                    </button>
                </div>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
           
           {/* Sidebar Navigation */}
           <div className="lg:col-span-3 space-y-2">
               <button 
                 onClick={() => setActiveTab('details')}
                 className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-colors flex items-center ${activeTab === 'details' ? 'bg-slate-800 text-white border border-slate-700' : 'text-slate-400 hover:text-slate-200'}`}
               >
                   <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs mr-3 ${formData.title ? 'bg-green-500/20 text-green-400' : 'bg-slate-700'}`}>
                      {formData.title ? <CheckCircle className="w-4 h-4"/> : '1'}
                   </span>
                   Course Details
               </button>
               <button 
                 onClick={() => setActiveTab('curriculum')}
                 className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-colors flex items-center ${activeTab === 'curriculum' ? 'bg-slate-800 text-white border border-slate-700' : 'text-slate-400 hover:text-slate-200'}`}
               >
                   <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs mr-3 ${lessons.length > 0 ? 'bg-green-500/20 text-green-400' : 'bg-slate-700'}`}>
                      {lessons.length > 0 ? <CheckCircle className="w-4 h-4"/> : '2'}
                   </span>
                   Curriculum
               </button>
           </div>

           {/* Main Form Area */}
           <div className="lg:col-span-9">
               <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8 min-h-[600px]">
                   
                   {/* --- TAB 1: DETAILS --- */}
                   {activeTab === 'details' && (
                       <div className="space-y-6 animate-fade-in">
                           <div className="flex items-center justify-between">
                               <h2 className="text-2xl font-bold text-white">{courseId ? 'Edit Course' : 'Create Course'}</h2>
                               <div className="flex items-center space-x-3 bg-slate-800 p-1 rounded-lg border border-slate-700">
                                   <button 
                                     onClick={() => setFormData(prev => ({...prev, isPublished: false}))}
                                     className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${!formData.isPublished ? 'bg-slate-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
                                   >
                                       Draft
                                   </button>
                                   <button 
                                     onClick={() => setFormData(prev => ({...prev, isPublished: true}))}
                                     className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${formData.isPublished ? 'bg-green-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
                                   >
                                       Published
                                   </button>
                               </div>
                           </div>

                           <div>
                               <label className="block text-sm font-medium text-slate-300 mb-2">Course Title *</label>
                               <input 
                                 name="title"
                                 required
                                 value={formData.title}
                                 onChange={handleChange}
                                 className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                                 placeholder="e.g., Advanced Smart Contracts"
                               />
                           </div>

                           <div>
                               <label className="block text-sm font-medium text-slate-300 mb-2">Description *</label>
                               <textarea 
                                 name="description"
                                 required
                                 rows={4}
                                 value={formData.description}
                                 onChange={handleChange}
                                 className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                                 placeholder="What will students learn? Be descriptive to attract more students."
                               />
                           </div>

                           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div>
                                  <label className="block text-sm font-medium text-slate-300 mb-2">Category</label>
                                  <select 
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 outline-none"
                                  >
                                      <option value="Blockchain">Blockchain</option>
                                      <option value="Security">Security</option>
                                      <option value="AI">AI</option>
                                      <option value="Development">Development</option>
                                  </select>
                              </div>
                              <div>
                                  <label className="block text-sm font-medium text-slate-300 mb-2">Difficulty</label>
                                  <select 
                                    name="difficulty"
                                    value={formData.difficulty}
                                    onChange={handleChange}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 outline-none"
                                  >
                                      <option value={Difficulty.Beginner}>Beginner</option>
                                      <option value={Difficulty.Intermediate}>Intermediate</option>
                                      <option value={Difficulty.Advanced}>Advanced</option>
                                  </select>
                              </div>
                           </div>

                           <div>
                               <label className="block text-sm font-medium text-slate-300 mb-2">Total Course Budget (ADA)</label>
                               <input 
                                 name="totalAdaReward"
                                 type="number"
                                 min={1}
                                 value={formData.totalAdaReward}
                                 onChange={handleChange}
                                 className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 outline-none"
                               />
                               <p className="text-xs text-slate-500 mt-2">This amount represents the funding pool for student rewards.</p>
                           </div>

                           {/* Thumbnail Picker with Upload */}
                           <div>
                               <label className="block text-sm font-medium text-slate-300 mb-3">Course Thumbnail</label>
                               <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
                                   {THUMBNAIL_PRESETS.map((url, idx) => (
                                       <button 
                                           key={idx} 
                                           onClick={() => setFormData(prev => ({...prev, thumbnailUrl: url}))}
                                           className={`relative aspect-video rounded-lg overflow-hidden border-2 transition-all ${formData.thumbnailUrl === url ? 'border-purple-500 ring-2 ring-purple-500/50' : 'border-transparent hover:border-slate-600 opacity-60 hover:opacity-100'}`}
                                       >
                                           <img src={url} className="w-full h-full object-cover" alt={`Preset ${idx}`} />
                                           {formData.thumbnailUrl === url && (
                                               <div className="absolute inset-0 bg-purple-500/20 flex items-center justify-center">
                                                   <CheckCircle className="text-white w-8 h-8 drop-shadow-lg" />
                                               </div>
                                           )}
                                       </button>
                                   ))}
                                   {/* Preview User Uploaded Image if not in presets */}
                                   {formData.thumbnailUrl && !THUMBNAIL_PRESETS.includes(formData.thumbnailUrl) && (
                                       <div className="relative aspect-video rounded-lg overflow-hidden border-2 border-purple-500 ring-2 ring-purple-500/50">
                                           <img src={formData.thumbnailUrl} className="w-full h-full object-cover" alt="Uploaded" />
                                           <div className="absolute inset-0 bg-purple-500/20 flex items-center justify-center">
                                               <CheckCircle className="text-white w-8 h-8 drop-shadow-lg" />
                                           </div>
                                       </div>
                                   )}
                               </div>
                               
                               <div className="flex flex-col sm:flex-row gap-3">
                                   <div className="flex-1 flex items-center border border-slate-800 rounded-xl px-3 bg-slate-950">
                                       <ImageIcon className="w-4 h-4 text-slate-500 mr-2 flex-shrink-0" />
                                       <input 
                                         name="thumbnailUrl"
                                         value={formData.thumbnailUrl}
                                         onChange={handleChange}
                                         className="w-full bg-transparent border-none py-3 text-sm text-slate-400 focus:ring-0 placeholder-slate-600 outline-none"
                                         placeholder="Paste URL..."
                                       />
                                   </div>
                                   <div className="relative">
                                       <input 
                                           type="file" 
                                           accept="image/*"
                                           onChange={handleImageUpload}
                                           className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                       />
                                       <button className="w-full sm:w-auto flex items-center justify-center px-4 py-3 bg-slate-800 hover:bg-slate-700 text-white text-sm font-bold rounded-xl transition-colors border border-slate-700">
                                           <Upload className="w-4 h-4 mr-2" /> Upload Image
                                       </button>
                                   </div>
                               </div>
                               <p className="text-xs text-slate-500 mt-2">Supported formats: JPG, PNG. Max size: 2MB recommended.</p>
                           </div>

                           <div className="pt-4 flex justify-end">
                               <button onClick={() => setActiveTab('curriculum')} className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-3 rounded-xl font-medium transition-colors">
                                   Next: Curriculum &rarr;
                               </button>
                           </div>
                       </div>
                   )}

                   {/* --- TAB 2: CURRICULUM --- */}
                   {activeTab === 'curriculum' && (
                       <div className="space-y-6 animate-fade-in">
                           <div className="flex justify-between items-center mb-6">
                               <h2 className="text-2xl font-bold text-white">Curriculum</h2>
                               <button onClick={() => setIsLessonModalOpen(true)} className="bg-slate-800 hover:bg-slate-700 text-purple-400 border border-slate-700 hover:border-purple-500 px-4 py-2 rounded-xl font-bold flex items-center text-sm transition-all">
                                   <Plus className="w-4 h-4 mr-2" /> Add Lesson
                               </button>
                           </div>
                           
                           {lessons.length === 0 ? (
                               <div className="text-center py-16 border-2 border-dashed border-slate-800 rounded-2xl">
                                   <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-3 text-slate-500">
                                       <FileText className="w-6 h-6" />
                                   </div>
                                   <p className="text-slate-400 mb-4">No lessons added yet.</p>
                                   <button onClick={() => setIsLessonModalOpen(true)} className="text-purple-400 hover:underline font-medium">Add your first lesson</button>
                               </div>
                           ) : (
                               <div className="space-y-3">
                                   {lessons.map((lesson, idx) => (
                                       <div key={idx} className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 flex items-center justify-between group hover:border-slate-600 transition-colors">
                                           <div className="flex items-center space-x-4">
                                               <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-500 font-mono text-sm border border-slate-700">
                                                   {idx + 1}
                                               </div>
                                               <div>
                                                   <h4 className="text-white font-medium">{lesson.title}</h4>
                                                   <div className="flex items-center space-x-3 text-xs text-slate-500 mt-1">
                                                       <span className="flex items-center"><PlayCircle className="w-3 h-3 mr-1"/> {lesson.videoUrl ? 'Video' : 'Text'}</span>
                                                       <span className="flex items-center"><HelpCircle className="w-3 h-3 mr-1"/> {lesson.quiz?.length || 0} Questions</span>
                                                       <span className="text-purple-400 bg-purple-500/10 px-1.5 rounded">{lesson.xpReward} XP</span>
                                                   </div>
                                               </div>
                                           </div>
                                           <button onClick={() => removeLesson(idx)} className="p-2 text-slate-500 hover:text-red-400 transition-colors rounded-lg hover:bg-red-900/20">
                                               <Trash2 className="w-4 h-4" />
                                           </button>
                                       </div>
                                   ))}
                               </div>
                           )}
                       </div>
                   )}
               </div>
           </div>
        </div>
      </div>

      {/* ADD LESSON MODAL */}
      {isLessonModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
              <div className="bg-slate-900 border border-slate-800 w-full max-w-2xl rounded-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
                  <div className="p-6 border-b border-slate-800 flex justify-between items-center sticky top-0 bg-slate-900 z-10">
                      <h3 className="text-xl font-bold text-white">Add New Lesson</h3>
                      <button onClick={() => setIsLessonModalOpen(false)} className="text-slate-400 hover:text-white">Close</button>
                  </div>
                  
                  <div className="p-6 space-y-6">
                      <div>
                           <label className="block text-sm font-medium text-slate-300 mb-2">Lesson Title</label>
                           <input 
                             value={currentLesson.title}
                             onChange={e => setCurrentLesson(prev => ({...prev, title: e.target.value}))}
                             className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 outline-none"
                             placeholder="e.g. Introduction to Consensus"
                           />
                      </div>

                      <div>
                           <label className="block text-sm font-medium text-slate-300 mb-2">Content (Markdown)</label>
                           <textarea 
                             value={currentLesson.content}
                             onChange={e => setCurrentLesson(prev => ({...prev, content: e.target.value}))}
                             className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 outline-none font-mono text-sm"
                             rows={6}
                             placeholder="# Main Heading&#10;Lesson content goes here..."
                           />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                          <div>
                               <label className="block text-sm font-medium text-slate-300 mb-2">Video URL (Optional)</label>
                               <input 
                                 value={currentLesson.videoUrl}
                                 onChange={e => setCurrentLesson(prev => ({...prev, videoUrl: e.target.value}))}
                                 className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 outline-none"
                                 placeholder="https://youtube.com/embed/..."
                               />
                          </div>
                          <div>
                               <label className="block text-sm font-medium text-slate-300 mb-2">XP Reward</label>
                               <input 
                                 type="number"
                                 value={currentLesson.xpReward}
                                 onChange={e => setCurrentLesson(prev => ({...prev, xpReward: Number(e.target.value)}))}
                                 className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 outline-none"
                               />
                          </div>
                      </div>

                      {/* Mini Quiz Builder */}
                      <div className="bg-slate-950 rounded-xl p-4 border border-slate-800">
                          <h4 className="text-sm font-bold text-white mb-4 flex items-center"><HelpCircle className="w-4 h-4 mr-2" /> Quiz Builder</h4>
                          
                          {/* List added questions */}
                          {currentLesson.quiz && currentLesson.quiz.length > 0 && (
                              <div className="space-y-2 mb-4">
                                  {currentLesson.quiz.map((q, i) => (
                                      <div key={i} className="text-xs bg-slate-900 p-2 rounded border border-slate-800 text-slate-300 flex justify-between items-center">
                                          <span className="truncate max-w-[80%] flex-1">{i+1}. {q.text}</span>
                                          <span className="text-green-500 bg-green-900/20 px-2 py-0.5 rounded ml-2">Ans: {q.options[q.correctOptionIndex]}</span>
                                      </div>
                                  ))}
                              </div>
                          )}

                          <div className="space-y-3 border-t border-slate-800 pt-4">
                              <input 
                                  placeholder="Question Text"
                                  value={newQuestion.text}
                                  onChange={e => setNewQuestion(prev => ({...prev, text: e.target.value}))}
                                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-purple-500 placeholder-slate-500"
                              />
                              <div className="grid grid-cols-2 gap-2">
                                  {newQuestion.options.map((opt, i) => (
                                      <div key={i} className="flex items-center group">
                                          <input 
                                              type="radio" 
                                              name="correctIdx" 
                                              checked={newQuestion.correctIndex === i}
                                              onChange={() => setNewQuestion(prev => ({...prev, correctIndex: i}))}
                                              className="mr-2 accent-purple-500 cursor-pointer"
                                          />
                                          <input 
                                              placeholder={`Option ${i+1}`}
                                              value={opt}
                                              onChange={e => {
                                                  const newOpts = [...newQuestion.options];
                                                  newOpts[i] = e.target.value;
                                                  setNewQuestion(prev => ({...prev, options: newOpts}));
                                              }}
                                              className={`w-full bg-slate-900 border rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-purple-500 placeholder-slate-600 transition-colors ${newQuestion.correctIndex === i ? 'border-purple-500/50 bg-purple-500/5' : 'border-slate-700'}`}
                                          />
                                      </div>
                                  ))}
                              </div>
                              <button 
                                onClick={addQuizQuestion} 
                                disabled={!newQuestion.text || newQuestion.options.some(o => !o)}
                                className="w-full py-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 disabled:hover:bg-slate-800 text-xs font-bold text-white rounded-lg transition-colors flex items-center justify-center"
                              >
                                  <Plus className="w-3 h-3 mr-1" /> Add Question to Lesson
                              </button>
                          </div>
                      </div>

                  </div>
                  <div className="p-6 border-t border-slate-800 bg-slate-900 sticky bottom-0 flex justify-end space-x-4">
                      <button onClick={() => setIsLessonModalOpen(false)} className="px-4 py-2 text-slate-400 hover:text-white transition-colors">Cancel</button>
                      <button onClick={addLesson} disabled={!currentLesson.title} className="px-6 py-2 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 disabled:hover:bg-purple-600 text-white font-bold rounded-xl transition-colors">Save Lesson</button>
                  </div>
              </div>
          </div>
      )}

    </div>
  );
};