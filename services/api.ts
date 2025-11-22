import { 
  MOCK_COURSES, 
  MOCK_LESSONS, 
  MOCK_USER, 
  MOCK_CREATOR,
  MOCK_LEADERBOARD 
} from './mockData';
import { Course, User, Lesson, LeaderboardEntry, UserRole } from '../types';

// In a real app, this comes from import.meta.env.VITE_ENV
const IS_TEST_MODE = true; 

// Simulated delay for realistic feel
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  auth: {
    login: async (email: string, role: UserRole): Promise<User> => {
      if (IS_TEST_MODE) {
        await delay(800);
        // Simulating login
        const storedUser = localStorage.getItem('adaquest_user');
        if (storedUser) {
            const parsed = JSON.parse(storedUser);
            if (parsed.role === role) return parsed;
        }
        const user = role === 'Creator' ? MOCK_CREATOR : MOCK_USER;
        // Always update the mock user's email to match input for demo purposes
        const activeUser = { ...user, email, username: email.split('@')[0] };
        localStorage.setItem('adaquest_user', JSON.stringify(activeUser));
        return activeUser;
      }
      throw new Error("Not implemented");
    },
    register: async (email: string, role: UserRole): Promise<User> => {
      if (IS_TEST_MODE) {
        await delay(800);
        const newUser = {
            ...(role === 'Creator' ? MOCK_CREATOR : MOCK_USER),
            id: `u-${Date.now()}`,
            email,
            role,
            username: email.split('@')[0] // simple username generation
        };
        localStorage.setItem('adaquest_user', JSON.stringify(newUser));
        return newUser;
      }
      throw new Error("Not implemented");
    },
    logout: async () => {
        localStorage.removeItem('adaquest_user');
    }
  },
  courses: {
    getAll: async (): Promise<Course[]> => {
      if (IS_TEST_MODE) {
        await delay(500);
        const localCourses = localStorage.getItem('adaquest_courses');
        if (localCourses) {
            return JSON.parse(localCourses);
        }
        // Initialize with MOCK_COURSES if empty
        localStorage.setItem('adaquest_courses', JSON.stringify(MOCK_COURSES));
        return MOCK_COURSES;
      }
      return [];
    },
    getById: async (id: string): Promise<Course | undefined> => {
      if (IS_TEST_MODE) {
        await delay(300);
        const courses = await api.courses.getAll();
        return courses.find(c => c.id === id);
      }
      return undefined;
    }
  },
  lessons: {
    getByCourseId: async (courseId: string): Promise<Lesson[]> => {
      if (IS_TEST_MODE) {
        await delay(400);
        
        // Load from local storage map
        const lessonsMapStr = localStorage.getItem('adaquest_lessons_map');
        let lessonsMap: Record<string, Lesson[]> = MOCK_LESSONS;
        
        if (lessonsMapStr) {
            lessonsMap = JSON.parse(lessonsMapStr);
        } else {
            // Initialize
            localStorage.setItem('adaquest_lessons_map', JSON.stringify(MOCK_LESSONS));
        }

        return lessonsMap[courseId] || [];
      }
      return [];
    },
  },
  user: {
    getProfile: async (): Promise<User | null> => {
      if (IS_TEST_MODE) {
        await delay(300);
        const stored = localStorage.getItem('adaquest_user');
        if (stored) {
            return JSON.parse(stored);
        }
        return null;
      }
      return null;
    },
    updateProgress: async (lessonId: string, xpEarned: number, adaEarned: number): Promise<User> => {
      if (IS_TEST_MODE) {
        await delay(600);
        const currentUser = JSON.parse(localStorage.getItem('adaquest_user') || 'null');
        
        if (currentUser && !currentUser.completedLessonIds.includes(lessonId)) {
          currentUser.completedLessonIds.push(lessonId);
          currentUser.xp += xpEarned;
          currentUser.adaBalance += adaEarned;
          localStorage.setItem('adaquest_user', JSON.stringify(currentUser));
          return currentUser;
        }
        return currentUser || MOCK_USER;
      }
      return MOCK_USER;
    },
    getLeaderboard: async (): Promise<LeaderboardEntry[]> => {
      if (IS_TEST_MODE) {
        await delay(500);
        return MOCK_LEADERBOARD;
      }
      return [];
    },
    getResumeCourse: async (user: User): Promise<{ course: Course, nextLessonIndex: number, progress: number } | null> => {
        if (IS_TEST_MODE) {
            // Logic: Find the first course that has uncompleted lessons
            const courses = await api.courses.getAll();
            
            for (const course of courses) {
                const lessons = await api.lessons.getByCourseId(course.id);
                if (lessons.length === 0) continue;

                const completedInThisCourse = lessons.filter(l => user.completedLessonIds.includes(l.id)).length;
                
                if (completedInThisCourse > 0 && completedInThisCourse < lessons.length) {
                    // Found a course in progress
                    const nextLessonIndex = lessons.findIndex(l => !user.completedLessonIds.includes(l.id));
                    const progress = Math.round((completedInThisCourse / lessons.length) * 100);
                    return { course, nextLessonIndex, progress };
                }
            }
            
            // If no in-progress course, return the first available one if user hasn't started anything
            if (user.completedLessonIds.length === 0 && courses.length > 0) {
                 return { course: courses[0], nextLessonIndex: 0, progress: 0 };
            }
            
            return null; // All completed or no courses
        }
        return null;
    }
  },
  creator: {
    getMyCourses: async (userId: string): Promise<Course[]> => {
        if (IS_TEST_MODE) {
            await delay(500);
            const all = await api.courses.getAll();
            return all.filter(c => c.authorId === userId);
        }
        return [];
    },
    createCourse: async (course: Course, lessons: Lesson[]): Promise<Course> => {
        if (IS_TEST_MODE) {
            await delay(1500);
            const courses = await api.courses.getAll();
            
            const newCourseId = `c${Date.now()}`;
            const newCourse: Course = { 
              ...course, 
              id: newCourseId, 
              lessonsCount: lessons.length 
            };
            
            const updatedCourses = [...courses, newCourse];
            localStorage.setItem('adaquest_courses', JSON.stringify(updatedCourses));
            
            // Save Lessons
            const lessonsMapStr = localStorage.getItem('adaquest_lessons_map');
            let lessonsMap = lessonsMapStr ? JSON.parse(lessonsMapStr) : { ...MOCK_LESSONS };
            
            const processedLessons = lessons.map((l, idx) => ({
                ...l,
                id: `l${Date.now()}-${idx}`,
                courseId: newCourseId,
                order: idx + 1
            }));
            
            lessonsMap[newCourseId] = processedLessons;
            localStorage.setItem('adaquest_lessons_map', JSON.stringify(lessonsMap));
            
            // Update Creator's profile (add to createdCourseIds)
            const userStr = localStorage.getItem('adaquest_user');
            if (userStr) {
                const user = JSON.parse(userStr);
                if (!user.createdCourseIds) user.createdCourseIds = [];
                user.createdCourseIds.push(newCourseId);
                localStorage.setItem('adaquest_user', JSON.stringify(user));
            }

            return newCourse;
        }
        throw new Error("Not implemented");
    },
    updateCourse: async (courseId: string, course: Course, lessons: Lesson[]): Promise<Course> => {
        if (IS_TEST_MODE) {
            await delay(1000);
            const courses = await api.courses.getAll();
            const index = courses.findIndex(c => c.id === courseId);
            if (index === -1) throw new Error("Course not found");

            const updatedCourse = { ...course, id: courseId, lessonsCount: lessons.length };
            const updatedCourses = [...courses];
            updatedCourses[index] = updatedCourse;
            
            localStorage.setItem('adaquest_courses', JSON.stringify(updatedCourses));

            // Update lessons
            const lessonsMapStr = localStorage.getItem('adaquest_lessons_map');
            let lessonsMap = lessonsMapStr ? JSON.parse(lessonsMapStr) : { ...MOCK_LESSONS };
            
            // Process lessons to ensure they have the right courseId and handle temp IDs
            const processedLessons = lessons.map((l, idx) => ({
                ...l,
                id: l.id.startsWith('temp-') ? `l${Date.now()}-${idx}` : l.id,
                courseId: courseId,
                order: idx + 1
            }));

            lessonsMap[courseId] = processedLessons;
            localStorage.setItem('adaquest_lessons_map', JSON.stringify(lessonsMap));

            return updatedCourse;
        }
        throw new Error("Not implemented");
    }
  }
};