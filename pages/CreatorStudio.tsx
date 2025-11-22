import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { useApp } from '../context/AppContext';
import { Course } from '../types';
import { Edit, Eye, Plus, Trash2 } from 'lucide-react';

export const CreatorStudio: React.FC = () => {
  const { user } = useApp();
  const navigate = useNavigate();
  const [myCourses, setMyCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.id) {
        api.creator.getMyCourses(user.id).then(data => {
            setMyCourses(data);
            setLoading(false);
        });
    }
  }, [user]);

  if (loading) return <div className="min-h-screen bg-[#0f172a] flex justify-center items-center text-ada-400">Loading Studio...</div>;

  return (
    <div className="min-h-screen bg-[#0f172a] py-12">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
             <h1 className="text-3xl font-bold text-white">My Courses</h1>
             <Link to="/creator/course/new" className="bg-ada-600 hover:bg-ada-500 text-white px-4 py-2 rounded-lg flex items-center font-bold transition-colors">
                <Plus className="w-4 h-4 mr-2" /> Create New Course
             </Link>
          </div>

          <div className="grid grid-cols-1 gap-6">
             {myCourses.length === 0 ? (
                 <div className="text-center py-20 bg-slate-800/50 rounded-2xl border border-slate-700 border-dashed">
                     <p className="text-gray-400 mb-4">You haven't created any courses yet.</p>
                     <Link to="/creator/course/new" className="text-ada-400 hover:text-ada-300 font-medium">Start your first course &rarr;</Link>
                 </div>
             ) : (
                 myCourses.map(course => (
                    <div key={course.id} className="bg-slate-800 rounded-xl p-6 border border-slate-700 flex flex-col md:flex-row md:items-center justify-between gap-6">
                       <div className="flex items-start space-x-4">
                          <img src={course.thumbnailUrl} alt="" className="w-24 h-24 object-cover rounded-lg bg-slate-700" />
                          <div>
                             <h3 className="text-xl font-bold text-white mb-1">{course.title}</h3>
                             <div className="flex flex-wrap gap-2 mb-2">
                                 <span className="text-xs bg-slate-700 text-gray-300 px-2 py-1 rounded">{course.category}</span>
                                 <span className="text-xs bg-slate-700 text-gray-300 px-2 py-1 rounded">{course.difficulty}</span>
                                 <span className={`text-xs px-2 py-1 rounded border ${course.isPublished ? 'bg-green-900/30 text-green-400 border-green-900/50' : 'bg-yellow-900/30 text-yellow-400 border-yellow-900/50'}`}>
                                    {course.isPublished ? 'Published' : 'Draft'}
                                 </span>
                             </div>
                             <div className="text-sm text-gray-400">
                                {course.lessonsCount} Lessons • {course.totalXp} XP Rewards
                             </div>
                          </div>
                       </div>
                       
                       <div className="flex items-center space-x-3">
                          <Link to={`/course/${course.id}`} className="p-2 text-gray-400 hover:text-white bg-slate-700 rounded-lg transition-colors" title="View as Student">
                             <Eye className="w-5 h-5" />
                          </Link>
                          <Link to={`/creator/course/${course.id}/edit`} className="p-2 text-blue-400 hover:text-blue-300 bg-blue-900/20 rounded-lg transition-colors" title="Edit">
                             <Edit className="w-5 h-5" />
                          </Link>
                          <button className="p-2 text-red-400 hover:text-red-300 bg-red-900/20 rounded-lg transition-colors" title="Delete">
                             <Trash2 className="w-5 h-5" />
                          </button>
                       </div>
                    </div>
                 ))
             )}
          </div>
       </div>
    </div>
  );
};