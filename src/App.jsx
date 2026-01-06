// frontend/src/App.jsx
import { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { FaArrowLeft } from 'react-icons/fa'; // We still use this for back buttons

// Import Components
import SchoolWebsite from './components/SchoolWebsite'; // <--- NEW COMPONENT
import HeadmasterDashboard from './components/HeadmasterDashboard';
import TeacherDashboard from './components/TeacherDashboard';
import StudentPortal from './components/StudentPortal';
import Login from './components/Login';

function App() {
  // 'website' is now the default view instead of 'home'
  const [view, setView] = useState('website'); 
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check login status on load
  useEffect(() => {
    const token = localStorage.getItem('school_token');
    if (token) {
        setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('school_token');
    setIsAuthenticated(false);
    setView('website'); // Return to the public website on logout
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      
      {/* 1. PUBLIC WEBSITE (The Landing Page) */}
      {view === 'website' && (
        <SchoolWebsite onNavigate={setView} />
      )}

      {/* 2. PARENT PORTAL VIEW */}
      {view === 'parent' && (
        <div className="container py-4">
          <button onClick={() => setView('website')} className="btn btn-link text-decoration-none mb-3 text-secondary d-print-none">
            <FaArrowLeft className="me-1"/> Back to Website
          </button>
          <StudentPortal />
        </div>
      )}

      {/* 3. TEACHER DASHBOARD VIEW */}
      {view === 'teacher' && (
        <>
          {isAuthenticated ? (
             <TeacherDashboard onLogout={handleLogout} />
          ) : (
             <div className="d-flex flex-column justify-content-center align-items-center vh-100 bg-gray-100">
                <div className="w-100" style={{ maxWidth: '400px' }}>
                  <button onClick={() => setView('website')} className="btn btn-link text-decoration-none mb-3 text-secondary">
                    <FaArrowLeft className="me-1"/> Back to Website
                  </button>
                  <Login onLogin={handleLogin} />
                </div>
             </div>
          )}
        </>
      )}

      {/* 4. HEADMASTER DASHBOARD VIEW */}
      {view === 'headmaster' && (
        <HeadmasterDashboard onLogout={handleLogout} />
      )}

    </div>
  );
}

export default App;