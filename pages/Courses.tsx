import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Course } from '../types';
import { Link } from 'react-router-dom';
import { Clock, Zap, Coins, ChevronRight, Filter, ChevronLeft, Search, X } from 'lucide-react';
import { Tooltip } from '../components/Tooltip';

export const Courses: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  useEffect(() => {
    const loadCourses = async () => {
      try {
        const data = await api.courses.getAll();
        setCourses(data);
        setFilteredCourses(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    loadCourses();
  }, []);

  useEffect(() => {
    let result = courses;

    // 1. Filter by Category
    if (selectedCategory !== 'All') {
      result = result.filter(c => c.category === selectedCategory);
    }

    // 2. Filter by Search Query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(c => 
        c.title.toLowerCase().includes(query) || 
        c.description.toLowerCase().includes(query)
      );
    }

    setFilteredCourses(result);
    setCurrentPage(1); // Reset pagination on filter change
  }, [selectedCategory, searchQuery, courses]);

  // Pagination calculations
  const totalPages = Math.ceil(filteredCourses.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentCourses = filteredCourses.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (loading) return <div className="min-h-screen bg-[#020617] flex justify-center items-center text-ada-400 animate-pulse">Loading Catalogue...</div>;

  return (
    <div className="min-h-screen bg-[#020617] pb-20">
      {/* Header */}
      <div className="bg-slate-900 border-b border-slate-800 py-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-ada-500/5 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-4xl font-bold text-white mb-2">Course Catalogue</h1>
          <p className="text-slate-400 text-lg">Select a mission to start earning rewards.</p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="sticky top-16 z-30 bg-[#020617]/80 backdrop-blur-md border-b border-slate-800 py-4">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row md:items-center gap-4">

          {/* Category Filters */}
          <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-hide items-center flex-1">
            <div className="flex items-center text-slate-500 mr-2 pl-2 md:pl-0 border-l md:border-l-0 border-slate-700 md:border-none">
                <Filter className="w-4 h-4 mr-1" />
                <span className="text-xs font-bold uppercase tracking-wider hidden sm:inline">Filter:</span>
            </div>
            {['All', 'Blockchain', 'Security', 'AI', 'Development'].map((cat) => (
              <button 
                  key={cat} 
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-medium border whitespace-nowrap transition-all ${selectedCategory === cat ? 'bg-ada-500/10 border-ada-500 text-ada-300 shadow-[0_0_15px_rgba(48,150,164,0.2)]' : 'bg-slate-800 border-slate-700 text-gray-400 hover:border-slate-500 hover:text-white'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-64 lg:w-80">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-500" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-10 py-2 border border-slate-700 rounded-full leading-5 bg-slate-800 text-slate-300 placeholder-slate-500 focus:outline-none focus:bg-slate-900 focus:border-ada-500 focus:ring-1 focus:ring-ada-500 sm:text-sm transition-colors"
              placeholder="Search missions..."
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-500 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="ml-auto text-xs text-slate-500 font-mono hidden lg:block whitespace-nowrap">
              Showing {filteredCourses.length > 0 ? startIndex + 1 : 0}-{Math.min(startIndex + itemsPerPage, filteredCourses.length)} of {filteredCourses.length} courses
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {currentCourses.map((course) => (
          <Link to={`/course/${course.id}`} key={course.id} className="group flex flex-col bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-ada-500/50 hover:shadow-2xl hover:shadow-ada-500/10 transition-all duration-300 hover:-translate-y-1">
            {/* Thumbnail */}
            <div className="relative h-52 overflow-hidden">
              <img loading="lazy" src={course.thumbnailUrl} alt={course.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-60"></div>
              <div className="absolute top-3 right-3 bg-slate-950/70 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-bold text-white uppercase tracking-wider border border-slate-700 shadow-xl">
                {course.difficulty}
              </div>
              <div className="absolute bottom-3 left-3 bg-ada-600/90 backdrop-blur-md text-white text-xs font-bold px-2 py-1 rounded flex items-center">
                 {course.category}
              </div>
            </div>

            {/* Content */}
            <div className="p-6 flex-1 flex flex-col">
              <Tooltip content={course.title}>
                <h2 className="text-xl font-bold text-white mb-3 group-hover:text-ada-300 transition-colors truncate">{course.title}</h2>
              </Tooltip>
              <p className="text-sm text-slate-400 line-clamp-2 mb-6 flex-1 leading-relaxed">{course.description}</p>
              
              <div className="grid grid-cols-2 gap-4 text-xs text-slate-400 border-t border-slate-800 pt-4">
                   <span className="flex items-center"><Clock size={14} className="mr-2 text-slate-500" /> {course.lessonsCount} Lessons</span>
                   <span className="flex items-center justify-end text-yellow-500 font-medium"><Zap size={14} className="mr-2" /> {course.totalXp} XP</span>
              </div>
              
              <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center text-ada-300 font-bold text-sm">
                     <Coins size={16} className="mr-2" /> {course.totalAdaReward} ADA
                  </div>
                  <span className="text-slate-500 text-xs group-hover:translate-x-1 transition-transform flex items-center">
                      Start Mission <ChevronRight className="w-3 h-3 ml-1" />
                  </span>
              </div>
            </div>
          </Link>
        ))}
        {filteredCourses.length === 0 && (
            <div className="col-span-full py-20 text-center">
                <div className="inline-block p-4 rounded-full bg-slate-800 mb-4">
                    <Search className="w-8 h-8 text-slate-500" />
                </div>
                <h3 className="text-lg font-medium text-white">No courses found</h3>
                <p className="text-slate-400">Try adjusting your search or category filter.</p>
                <button 
                  onClick={() => {setSelectedCategory('All'); setSearchQuery('');}} 
                  className="mt-4 text-ada-400 hover:underline font-medium"
                >
                  Clear all filters
                </button>
            </div>
        )}
      </div>

      {/* Pagination Controls */}
      {filteredCourses.length > itemsPerPage && (
        <div className="max-w-7xl mx-auto px-4 mt-12 flex justify-center items-center space-x-2">
          <button 
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 disabled:opacity-50 disabled:hover:border-slate-700 disabled:hover:text-slate-400 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          {Array.from({ length: totalPages }, (_, i) => i + 1).filter(page => {
              // Show first, last, current, and adjacent pages
              return page === 1 || page === totalPages || Math.abs(currentPage - page) <= 1;
          }).map((page, index, array) => {
             // Add ellipsis if gap
             const prevPage = array[index - 1];
             const showEllipsis = prevPage && page - prevPage > 1;
             
             return (
                <React.Fragment key={page}>
                    {showEllipsis && <span className="text-slate-600 px-2">...</span>}
                    <button
                        onClick={() => handlePageChange(page)}
                        className={`w-10 h-10 rounded-lg text-sm font-bold border transition-colors ${
                            currentPage === page 
                            ? 'bg-ada-600 text-white border-ada-500' 
                            : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white hover:border-slate-500'
                        }`}
                    >
                        {page}
                    </button>
                </React.Fragment>
             );
          })}

          <button 
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 disabled:opacity-50 disabled:hover:border-slate-700 disabled:hover:text-slate-400 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
};