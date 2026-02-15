
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { User, UserRole, Course, MockTest } from './types';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Admin from './pages/Admin';
import MockTests from './pages/MockTests';
import { INITIAL_SETTINGS, MOCK_COURSES, MOCK_TESTS } from './constants';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('dda_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [siteSettings, setSiteSettings] = useState(() => {
    const saved = localStorage.getItem('dda_settings');
    return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
  });

  const [courses, setCourses] = useState<Course[]>(() => {
    const saved = localStorage.getItem('dda_courses');
    return saved ? JSON.parse(saved) : MOCK_COURSES;
  });

  const [mockTests, setMockTests] = useState<MockTest[]>(() => {
    const saved = localStorage.getItem('dda_tests');
    return saved ? JSON.parse(saved) : MOCK_TESTS;
  });

  // State to hide navigation during exams
  const [isExamMode, setIsExamMode] = useState(false);

  useEffect(() => {
    localStorage.setItem('dda_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('dda_settings', JSON.stringify(siteSettings));
  }, [siteSettings]);

  const handleLogin = (email: string) => {
    const role = email === 'admin@dda.com' ? UserRole.ADMIN : UserRole.STUDENT;
    const userData: User = {
      id: role === UserRole.ADMIN ? 'admin-1' : 'student-1',
      name: role === UserRole.ADMIN ? 'Administrator' : 'Rahul Singh',
      email: email,
      role: role,
      enrolledCourses: ['1', '2'],
      status: 'active',
      joinDate: new Date().toISOString().split('T')[0]
    };
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('dda_user');
  };

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        {!isExamMode && <Navigation user={user} onLogout={logout} settings={siteSettings} />}
        
        <Routes>
          <Route path="/" element={<Home settings={siteSettings} courses={courses} mockTests={mockTests} />} />
          <Route path="/mock-tests" element={<MockTests mockTests={mockTests} user={user} />} />
          
          <Route path="/login" element={
            user ? (
              <Navigate to={user.role === UserRole.ADMIN ? "/admin" : "/dashboard"} replace />
            ) : (
              <div className="flex-1 flex items-center justify-center p-4 bg-slate-900">
                <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md text-center">
                  <h2 className="text-3xl font-black mb-2 text-slate-900">Welcome Back</h2>
                  <p className="text-gray-500 mb-8 font-medium italic">"The training never stops."</p>
                  <form 
                    className="space-y-5 text-left" 
                    onSubmit={(e) => { 
                      e.preventDefault(); 
                      const formData = new FormData(e.currentTarget);
                      handleLogin(formData.get('email') as string);
                    }}
                  >
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Email Address</label>
                      <input type="email" name="email" required className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:border-orange-500 transition" placeholder="e.g. rahul@gmail.com" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Password</label>
                      <input type="password" name="password" required className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:border-orange-500 transition" placeholder="••••••••" />
                    </div>
                    <button type="submit" className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition">Sign In</button>
                  </form>
                </div>
              </div>
            )
          } />
          
          <Route path="/dashboard" element={
            user?.role === UserRole.STUDENT ? (
              <Dashboard courses={courses} mockTests={mockTests} user={user} onExamStateChange={setIsExamMode} />
            ) : <Navigate to="/login" replace />
          } />
          
          <Route path="/admin" element={
            user?.role === UserRole.ADMIN ? (
              <Admin 
                settings={siteSettings} 
                onUpdateSettings={(s) => setSiteSettings(p => ({...p, ...s}))} 
                courses={courses}
                onAddCourse={(c) => setCourses(p => [...p, c])}
                onUpdateCourse={(c) => setCourses(p => p.map(i => i.id === c.id ? c : i))}
                onDeleteCourse={(id) => setCourses(p => p.filter(i => i.id !== id))}
                mockTests={mockTests}
                onAddTest={(t) => setMockTests(p => [...p, t])}
                onUpdateTest={(t) => setMockTests(p => p.map(i => i.id === t.id ? t : i))}
                onDeleteTest={(id) => setMockTests(p => p.filter(i => i.id !== id))}
              />
            ) : <Navigate to="/login" replace />
          } />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
