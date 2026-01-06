// frontend/src/components/TeacherDashboard.jsx
import { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  GraduationCap, ClipboardList, Calendar, Users, FileText, 
  MessageSquare, Settings, LogOut, BookOpen, TrendingUp, 
  Bell, Search, Plus, ArrowLeft, CheckCircle 
} from 'lucide-react';

function TeacherDashboard({ onLogout }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // --- STATE FOR RESULTS & GRADING ---
  const [selectedClass, setSelectedClass] = useState(null); // Which class is the teacher working on?
  const [studentsInClass, setStudentsInClass] = useState([]); // List of students in that class
  const [subjects, setSubjects] = useState([]); // List of all subjects
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  // Form Data
  const [formData, setFormData] = useState({
    student: '',
    subject: '',
    marks: '',
    examType: 'Annual'
  });

  // Recent Results List
  const [classResults, setClassResults] = useState([]);

  // --- HARDCODED CLASSES LIST ---
  const classOptions = [
    "Nursery", "Standard 1", "Standard 2", "Standard 3", 
    "Standard 4", "Standard 5", "Standard 6", "Standard 7"
  ];

  // --- FETCH DATA FUNCTIONS ---

  // 1. Fetch Subjects (Run once when component loads)
  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/subjects/')
      .then(res => setSubjects(res.data.results || res.data))
      .catch(err => console.error("Error loading subjects", err));
  }, []);

  // 2. Fetch Students & Results when a Class is Selected
  useEffect(() => {
    if (selectedClass) {
      setLoading(true);
      // Fetch Students in this class
      const fetchStudents = axios.get(`http://127.0.0.1:8000/api/students/?current_class=${selectedClass}`);
      // Fetch Results (we filter them locally or you could filter on backend if you added that feature)
      const fetchResults = axios.get(`http://127.0.0.1:8000/api/results/`);

      Promise.all([fetchStudents, fetchResults])
        .then(([studentRes, resultRes]) => {
          setStudentsInClass(studentRes.data.results || studentRes.data);
          
          // Filter results to only show ones for this class (Client-side filtering for now)
          // Note: In a huge app, you'd filter this on the backend
          const allResults = resultRes.data.results || resultRes.data;
          // We need a way to know the class of the result. 
          // Since our result API might not send class, we will just show all recent results for now
          // OR improved: filter by students who are in the fetched list
          const studentIds = (studentRes.data.results || studentRes.data).map(s => s.id);
          const relevantResults = allResults.filter(r => studentIds.includes(r.student));
          
          setClassResults(relevantResults);
          setLoading(false);
        })
        .catch(err => {
          console.error("Error fetching class data", err);
          setLoading(false);
        });
    }
  }, [selectedClass]);

  // --- SUBMIT RESULT FUNCTION ---
  const handleSubmitResult = () => {
    if (!formData.student || !formData.subject || !formData.marks) {
        setMessage({ type: 'error', text: 'Please fill in all fields' });
        return;
    }

    const payload = {
      student: formData.student,
      subject: formData.subject,
      score: formData.marks,
      exam_type: formData.examType,
      year: 2024
    };

    axios.post('http://127.0.0.1:8000/api/results/', payload)
      .then(res => {
        setMessage({ type: 'success', text: `Saved! Grade: ${res.data.grade}` });
        // Add new result to the list immediately
        setClassResults([res.data, ...classResults]);
        // Clear marks but keep student/subject selected for faster entry
        setFormData(prev => ({ ...prev, marks: '' }));
      })
      .catch(err => {
        let errorMsg = "Error saving result.";
        if (err.response && err.response.data) {
             // Handle the "Unique Constraint" error nicely
             if (JSON.stringify(err.response.data).includes("unique")) {
                 errorMsg = "This student already has a mark for this subject!";
             } else {
                 errorMsg = JSON.stringify(err.response.data);
             }
        }
        setMessage({ type: 'error', text: errorMsg });
      });
  };


  // --- RENDER HELPERS ---

  // 1. DASHBOARD VIEW (Simple Stats)
  const renderDashboard = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-gray-500 text-sm">Total Classes</p>
            <h3 className="text-2xl font-bold">8</h3>
          </div>
          <BookOpen className="text-blue-500" size={30} />
        </div>
      </div>
      <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
        <div className="flex justify-between items-center">
           <div>
             <p className="text-gray-500 text-sm">Active Students</p>
             <h3 className="text-2xl font-bold">--</h3>
           </div>
           <Users className="text-green-500" size={30} />
        </div>
      </div>
    </div>
  );

  // 2. RESULTS VIEW (The New Two-Step Logic)
  const renderResults = () => {
    // STEP 1: CLASS SELECTION
    if (!selectedClass) {
      return (
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-gray-700">Select a Class to Enter Results</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {classOptions.map((cls) => (
              <button 
                key={cls}
                onClick={() => setSelectedClass(cls)}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md hover:border-blue-500 border-2 border-transparent transition-all text-center group"
              >
                <GraduationCap className="mx-auto text-blue-400 group-hover:text-blue-600 mb-3" size={40} />
                <h4 className="font-bold text-lg text-gray-700 group-hover:text-blue-700">{cls}</h4>
                <p className="text-sm text-gray-400 mt-1">Click to manage</p>
              </button>
            ))}
          </div>
        </div>
      );
    }

    // STEP 2: MARK ENTRY FORM (For the Selected Class)
    return (
      <div className="space-y-6">
        {/* Header with Back Button */}
        <div className="flex items-center justify-between">
          <button 
            onClick={() => { setSelectedClass(null); setMessage(null); }}
            className="flex items-center text-gray-500 hover:text-blue-600 font-medium"
          >
            <ArrowLeft size={20} className="mr-2" /> Back to Classes
          </button>
          <div className="bg-blue-100 text-blue-800 px-4 py-1 rounded-full font-bold text-sm">
            {selectedClass}
          </div>
        </div>

        {/* Message Alert */}
        {message && (
          <div className={`p-4 rounded-lg flex items-center ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {message.type === 'success' ? <CheckCircle className="mr-2" size={20}/> : <Bell className="mr-2" size={20}/>}
            {message.text}
          </div>
        )}

        {/* ENTRY FORM */}
        <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-blue-500">
          <h3 className="text-lg font-bold mb-4 flex items-center">
            <Plus className="mr-2 text-blue-600" size={20} />
            Enter Marks for {selectedClass}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Student Dropdown */}
            <div>
              <label className="block text-sm font-medium mb-1">Student</label>
              <select
                value={formData.student}
                onChange={(e) => setFormData({ ...formData, student: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="">-- Select Student --</option>
                {studentsInClass.map(s => (
                  <option key={s.id} value={s.id}>{s.first_name} {s.last_name} ({s.registration_number})</option>
                ))}
              </select>
            </div>

            {/* Subject Dropdown */}
            <div>
              <label className="block text-sm font-medium mb-1">Subject</label>
              <select
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="">-- Select Subject --</option>
                {subjects.map(sub => (
                  <option key={sub.id} value={sub.id}>{sub.name}</option>
                ))}
              </select>
            </div>

            {/* Marks Input */}
            <div>
              <label className="block text-sm font-medium mb-1">Score (0-100)</label>
              <div className="flex gap-2">
                  <input
                    type="number"
                    min="0" max="100"
                    value={formData.marks}
                    onChange={(e) => setFormData({ ...formData, marks: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="e.g. 85"
                  />
                  <button 
                    onClick={handleSubmitResult}
                    className="bg-blue-600 text-white px-6 rounded-lg font-bold hover:bg-blue-700 transition"
                  >
                    Save
                  </button>
              </div>
            </div>
          </div>
        </div>

        {/* RESULTS TABLE */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="p-4 bg-gray-50 border-b flex justify-between items-center">
             <h4 className="font-bold text-gray-700">Recent Marks in {selectedClass}</h4>
             <span className="text-xs text-gray-500 bg-white px-2 py-1 rounded border">Ordered by Entry Time</span>
          </div>
          <table className="w-full">
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Student</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Subject</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Score</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Grade</th>
              </tr>
            </thead>
            <tbody>
              {classResults.length === 0 ? (
                <tr><td colSpan="4" className="text-center py-6 text-gray-400">No marks entered for this class yet.</td></tr>
              ) : (
                classResults.map((res, idx) => (
                  <tr key={res.id || idx} className="border-b hover:bg-blue-50">
                    <td className="py-3 px-4 text-sm font-medium text-gray-800">{res.student_name}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{res.subject_name}</td>
                    <td className="py-3 px-4 text-sm font-bold text-gray-800">{res.score}</td>
                    <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded text-xs font-bold ${
                            res.grade === 'A' ? 'bg-green-100 text-green-700' : 
                            res.grade === 'F' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'
                        }`}>
                            {res.grade}
                        </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  };


  // --- MAIN RENDER ---
  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      {/* SIDEBAR */}
      <div className="w-64 bg-slate-900 text-white flex flex-col shadow-2xl">
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <GraduationCap className="text-blue-400" size={32} />
            <div>
              <h1 className="text-lg font-bold leading-tight">Teacher Portal</h1>
              <p className="text-xs text-slate-400">St. Mary Goretti</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          {[
            { id: 'dashboard', icon: TrendingUp, label: 'Overview' },
            { id: 'results', icon: FileText, label: 'Results & Grades' },
            { id: 'attendance', icon: Users, label: 'Attendance' },
          ].map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => { setActiveTab(id); setSelectedClass(null); }} // Reset selection when changing tabs
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                activeTab === id
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button 
            onClick={onLogout}
            className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-red-600/10 text-red-400 hover:bg-red-600 hover:text-white rounded-lg transition-colors"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 overflow-auto bg-gray-50">
        <div className="p-8">
          <header className="mb-8 flex justify-between items-end">
            <div>
              <h2 className="text-3xl font-bold text-slate-800">
                {activeTab === 'dashboard' && 'Dashboard Overview'}
                {activeTab === 'results' && 'Results Management'}
                {activeTab === 'attendance' && 'Student Attendance'}
              </h2>
              <p className="text-slate-500 mt-1">Manage your academic data efficiently.</p>
            </div>
            <div className="text-right hidden md:block">
               <div className="text-sm font-bold text-slate-700">Academic Year 2024</div>
               <div className="text-xs text-slate-400">Current Term: Annual</div>
            </div>
          </header>

          {activeTab === 'dashboard' && renderDashboard()}
          {activeTab === 'results' && renderResults()}
          
          {activeTab === 'attendance' && (
            <div className="bg-white p-12 text-center rounded-xl shadow-sm border border-dashed border-gray-300">
               <Users className="mx-auto text-gray-300 mb-4" size={48} />
               <h3 className="text-lg font-medium text-gray-500">Attendance Module Coming Soon</h3>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default TeacherDashboard;