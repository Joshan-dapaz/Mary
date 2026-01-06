import { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Users, BookOpen, UserPlus, LogOut, GraduationCap, 
  Save, CheckCircle, AlertCircle, FileText, Printer, 
  ArrowLeft, LayoutDashboard, School, Pencil, Trash2, Plus, X 
} from 'lucide-react';

function HeadmasterDashboard({ onLogout }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  
  // --- STATS STATE ---
  const [stats, setStats] = useState({ students: 0, teachers: 0, subjects: 0 });

  // --- REPORTING STATE ---
  const [reportClass, setReportClass] = useState(null);
  const [reportStudents, setReportStudents] = useState([]);
  const [selectedStudentReport, setSelectedStudentReport] = useState(null);
  const [studentResults, setStudentResults] = useState([]);

  // --- MANAGEMENT STATE ---
  const [manageClass, setManageClass] = useState(null); 
  const [manageStudentsList, setManageStudentsList] = useState([]); 
  const [teachersList, setTeachersList] = useState([]); 
  const [isEditing, setIsEditing] = useState(false); 
  const [editId, setEditId] = useState(null); 

  // --- FORMS STATE ---
  const [studentForm, setStudentForm] = useState({
    first_name: '', last_name: '', registration_number: '', current_class: 'Standard 1'
  });
  const [teacherForm, setTeacherForm] = useState({
    username: '', first_name: '', last_name: '', password: ''
  });
  const [subjectForm, setSubjectForm] = useState({
    name: '', code: ''
  });

  // --- INITIAL LOAD ---
  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
        const s = await axios.get('http://127.0.0.1:8000/api/students/');
        const t = await axios.get('http://127.0.0.1:8000/api/teachers/');
        const sub = await axios.get('http://127.0.0.1:8000/api/subjects/');
        setStats({
            students: s.data.count || s.data.length || s.data.results?.length || 0,
            teachers: t.data.count || t.data.length || t.data.results?.length || 0,
            subjects: sub.data.count || sub.data.length || sub.data.results?.length || 0,
        });
        setTeachersList(t.data.results || t.data);
    } catch (e) {
        console.error("Could not load stats");
    }
  };

  // --- FETCHERS ---
  const fetchStudentsForClass = (className, forManagement = false) => {
    setLoading(true);
    axios.get(`http://127.0.0.1:8000/api/students/?current_class=${className}`)
      .then(res => {
        const data = res.data.results || res.data;
        if (forManagement) {
            setManageClass(className);
            setManageStudentsList(data);
            setIsEditing(false); // Reset form view
        } else {
            setReportClass(className);
            setReportStudents(data);
        }
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  };

  const fetchStudentReport = (student) => {
    setLoading(true);
    setSelectedStudentReport(student);
    axios.get(`http://127.0.0.1:8000/api/results/?student=${student.id}`)
      .then(res => setStudentResults(res.data.results || res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  };

  // --- DELETE HANDLERS ---
  const handleDelete = async (endpoint, id, refreshFn) => {
    if (!window.confirm("Are you sure you want to delete this? This action cannot be undone.")) return;
    
    setLoading(true);
    try {
        await axios.delete(`http://127.0.0.1:8000/api/${endpoint}/${id}/`);
        setMessage({ type: 'success', text: 'Deleted Successfully' });
        refreshFn(); 
        fetchStats(); 
    } catch (error) {
        setMessage({ type: 'error', text: 'Error deleting item.' });
    } finally {
        setLoading(false);
    }
  };

  // --- PREPARE EDIT ---
  const handleEditStudent = (student) => {
    setIsEditing(true);
    setEditId(student.id);
    setStudentForm({
        first_name: student.first_name,
        last_name: student.last_name,
        registration_number: student.registration_number,
        current_class: student.current_class
    });
  };

  const handleEditTeacher = (teacher) => {
    setIsEditing(true);
    setEditId(teacher.id);
    setTeacherForm({
        username: teacher.username,
        first_name: teacher.first_name,
        last_name: teacher.last_name,
        password: '' 
    });
  };

  // --- SUBMIT HANDLERS ---
  const submitStudent = (e) => {
    e.preventDefault();
    
    const url = editId 
        ? `http://127.0.0.1:8000/api/students/${editId}/` 
        : 'http://127.0.0.1:8000/api/students/';
    const method = editId ? 'put' : 'post';

    setLoading(true);
    axios[method](url, studentForm)
      .then(() => {
        setMessage({ type: 'success', text: editId ? 'Student Updated!' : 'Student Registered!' });
        setIsEditing(false);
        if (manageClass) fetchStudentsForClass(manageClass, true);
        fetchStats();
      })
      .catch((err) => {
          console.error(err);
          setMessage({ type: 'error', text: 'Error saving student.' });
      })
      .finally(() => setLoading(false));
  };

  const submitTeacher = (e) => {
    e.preventDefault();
    const url = editId 
        ? `http://127.0.0.1:8000/api/teachers/${editId}/` 
        : 'http://127.0.0.1:8000/api/teachers/';
    const method = editId ? 'put' : 'post';
    
    const payload = { ...teacherForm };
    if (editId && !payload.password) delete payload.password;

    setLoading(true);
    axios[method](url, payload)
      .then(() => {
        setMessage({ type: 'success', text: editId ? 'Teacher Updated!' : 'Teacher Created!' });
        setIsEditing(false);
        fetchStats(); 
      })
      .catch(() => setMessage({ type: 'error', text: 'Error saving teacher.' }))
      .finally(() => setLoading(false));
  };

  const submitSubject = (e) => {
    e.preventDefault();
    setLoading(true);
    axios.post('http://127.0.0.1:8000/api/subjects/', subjectForm)
      .then(() => {
        setMessage({ type: 'success', text: 'Subject Added!' });
        setSubjectForm({ name: '', code: '' });
        fetchStats();
      })
      .catch(() => setMessage({ type: 'error', text: 'Error adding subject.' }))
      .finally(() => setLoading(false));
  };

  // --- RENDER HELPERS ---
  const renderMessage = () => message && (
    <div className={`p-4 mb-6 rounded-xl border flex items-center shadow-sm animate-pulse ${
        message.type === 'success' ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'
    }`}>
      {message.type === 'success' ? <CheckCircle size={20} className="mr-3"/> : <AlertCircle size={20} className="mr-3"/>}
      <span className="font-medium">{message.text}</span>
      <button onClick={() => setMessage(null)} className="ml-auto"><X size={18}/></button>
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      
      {/* SIDEBAR */}
      <div className="w-72 bg-slate-900 text-white flex flex-col shadow-2xl d-print-none">
        <div className="p-8 border-b border-slate-800">
          <div className="flex items-center space-x-3 mb-1">
            <School className="text-blue-500" size={32} />
            <h1 className="text-xl font-bold tracking-tight">Admin Portal</h1>
          </div>
          <p className="text-xs text-slate-500 uppercase tracking-wider pl-11">St. Mary Goretti</p>
        </div>

        <nav className="flex-1 px-4 py-8 space-y-2">
          {[
            { id: 'overview', icon: LayoutDashboard, label: 'Overview' },
            { id: 'reports', icon: FileText, label: 'Reports & Results' },
            { id: 'students', icon: GraduationCap, label: 'Manage Students' },
            { id: 'teachers', icon: Users, label: 'Manage Teachers' },
            { id: 'subjects', icon: BookOpen, label: 'Add Subject' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); setMessage(null); setIsEditing(false); setManageClass(null); }}
              className={`w-full flex items-center space-x-3 px-4 py-3.5 rounded-xl transition-all duration-200 ${
                activeTab === item.id 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50 translate-x-1' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-slate-800">
          <button onClick={onLogout} className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-red-500/10 text-red-400 hover:bg-red-600 hover:text-white rounded-xl transition-all">
            <LogOut size={18} /> <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 overflow-auto">
        <div className="p-8 max-w-7xl mx-auto">
          
          {/* HEADER */}
          <header className="mb-8 flex justify-between items-center d-print-none">
            <div>
                <h2 className="text-3xl font-bold text-gray-800">
                    {activeTab === 'overview' && 'Dashboard Overview'}
                    {activeTab === 'reports' && 'Academic Records'}
                    {activeTab === 'students' && 'Student Management'}
                    {activeTab === 'teachers' && 'Staff Management'}
                    {activeTab === 'subjects' && 'Curriculum'}
                </h2>
            </div>
            <div className="flex items-center space-x-3 bg-white px-4 py-2 rounded-full shadow-sm border">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-xs">HM</div>
                <span className="text-sm font-bold text-gray-700">Headmaster</span>
            </div>
          </header>

          {renderMessage()}

          {/* --- TAB: OVERVIEW --- */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
                    <div className="p-4 rounded-full bg-blue-50 text-blue-600"><GraduationCap size={32} /></div>
                    <div><p className="text-gray-500 text-sm font-medium">Total Students</p><h3 className="text-3xl font-bold text-gray-800">{stats.students}</h3></div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
                    <div className="p-4 rounded-full bg-purple-50 text-purple-600"><Users size={32} /></div>
                    <div><p className="text-gray-500 text-sm font-medium">Active Teachers</p><h3 className="text-3xl font-bold text-gray-800">{stats.teachers}</h3></div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
                    <div className="p-4 rounded-full bg-green-50 text-green-600"><BookOpen size={32} /></div>
                    <div><p className="text-gray-500 text-sm font-medium">Subjects</p><h3 className="text-3xl font-bold text-gray-800">{stats.subjects}</h3></div>
                </div>
            </div>
          )}

          {/* --- TAB: MANAGE STUDENTS --- */}
          {activeTab === 'students' && (
             <div className="space-y-6">
                
                {/* 1. VIEW: Select Class */}
                {!manageClass && !isEditing && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {["Nursery", "Standard 1", "Standard 2", "Standard 3", "Standard 4", "Standard 5", "Standard 6", "Standard 7"].map(cls => (
                            <button key={cls} onClick={() => fetchStudentsForClass(cls, true)}
                                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg border hover:border-blue-500 transition-all text-center group">
                                <GraduationCap className="mx-auto text-blue-300 group-hover:text-blue-600 mb-3" size={40} />
                                <h3 className="font-bold text-gray-700 text-lg">{cls}</h3>
                                <p className="text-xs text-gray-400">Manage Students</p>
                            </button>
                        ))}
                    </div>
                )}

                {/* 2. VIEW: Student List for Class */}
                {manageClass && !isEditing && (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="p-6 border-b flex justify-between items-center bg-gray-50">
                            <div>
                                <h3 className="text-lg font-bold text-gray-800">Students in {manageClass}</h3>
                                <button onClick={() => setManageClass(null)} className="text-sm text-gray-500 hover:text-blue-600 flex items-center mt-1">
                                    <ArrowLeft size={14} className="mr-1"/> Switch Class
                                </button>
                            </div>
                            <button 
                                onClick={() => { 
                                    setIsEditing(true); 
                                    setEditId(null); 
                                    setStudentForm({first_name:'', last_name:'', registration_number:'', current_class: manageClass}); 
                                }} 
                                className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center hover:bg-blue-700">
                                <Plus size={16} className="mr-2"/> Add Student
                            </button>
                        </div>
                        <div className="divide-y divide-gray-100">
                            {manageStudentsList.length === 0 ? (
                                <div className="p-12 text-center text-gray-400">No students found. Add one!</div>
                            ) : (
                                manageStudentsList.map(student => (
                                    <div key={student.id} className="flex justify-between items-center p-4 hover:bg-gray-50">
                                        <div className="flex items-center space-x-4">
                                            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                                                {student.first_name[0]}
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-800">{student.first_name} {student.last_name}</p>
                                                <p className="text-xs text-gray-500">{student.registration_number}</p>
                                            </div>
                                        </div>
                                        <div className="flex space-x-2">
                                            <button onClick={() => handleEditStudent(student)} className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><Pencil size={18}/></button>
                                            <button onClick={() => handleDelete('students', student.id, () => fetchStudentsForClass(manageClass, true))} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"><Trash2 size={18}/></button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                )}

                {/* 3. VIEW: Add/Edit Form */}
                {isEditing && (
                    <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-md border border-gray-100">
                        <div className="flex justify-between items-center mb-6">
                             <h3 className="text-xl font-bold">{editId ? 'Edit Student Details' : 'Register New Student'}</h3>
                             <button onClick={() => setIsEditing(false)} className="text-gray-400 hover:text-gray-600"><X size={24}/></button>
                        </div>
                        <form onSubmit={submitStudent}>
                            <div className="grid grid-cols-2 gap-6 mb-6">
                                <div><label className="block text-sm font-bold text-gray-700 mb-2">First Name</label><input required className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" value={studentForm.first_name} onChange={e => setStudentForm({...studentForm, first_name: e.target.value})} /></div>
                                <div><label className="block text-sm font-bold text-gray-700 mb-2">Last Name</label><input required className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" value={studentForm.last_name} onChange={e => setStudentForm({...studentForm, last_name: e.target.value})} /></div>
                            </div>
                            <div className="mb-6"><label className="block text-sm font-bold text-gray-700 mb-2">Registration No</label><input required className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" value={studentForm.registration_number} onChange={e => setStudentForm({...studentForm, registration_number: e.target.value})} /></div>
                            <div className="mb-8"><label className="block text-sm font-bold text-gray-700 mb-2">Class</label>
                            <select className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" value={studentForm.current_class} onChange={e => setStudentForm({...studentForm, current_class: e.target.value})}>
                                {["Nursery", "Standard 1", "Standard 2", "Standard 3", "Standard 4", "Standard 5", "Standard 6", "Standard 7"].map(c => <option key={c} value={c}>{c}</option>)}
                            </select></div>
                            <button disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg transition-all flex justify-center items-center">
                                <Save size={20} className="mr-2"/> {loading ? 'Saving...' : (editId ? 'Update Student' : 'Register Student')}
                            </button>
                        </form>
                    </div>
                )}
             </div>
          )}

          {/* --- TAB: MANAGE TEACHERS --- */}
          {activeTab === 'teachers' && (
             <div className="space-y-6">
                 {!isEditing && (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="p-6 border-b flex justify-between items-center bg-gray-50">
                            <h3 className="text-lg font-bold text-gray-800">Staff Directory</h3>
                            <button onClick={() => { setIsEditing(true); setEditId(null); setTeacherForm({username:'', first_name:'', last_name:'', password:''}); }} 
                                className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center hover:bg-blue-700">
                                <Plus size={16} className="mr-2"/> Add Teacher
                            </button>
                        </div>
                        <div className="divide-y divide-gray-100">
                            {teachersList.map(teacher => (
                                <div key={teacher.id} className="flex justify-between items-center p-4 hover:bg-gray-50">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold">
                                            {teacher.first_name?.[0] || 'T'}
                                        </div>
                                        <div>
                                            <p className="font-bold text-gray-800">{teacher.first_name} {teacher.last_name}</p>
                                            <p className="text-xs text-gray-500">@{teacher.username}</p>
                                        </div>
                                    </div>
                                    <div className="flex space-x-2">
                                        <button onClick={() => handleEditTeacher(teacher)} className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><Pencil size={18}/></button>
                                        <button onClick={() => handleDelete('teachers', teacher.id, fetchStats)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"><Trash2 size={18}/></button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                 )}
                 {isEditing && (
                    <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-md border border-gray-100">
                        <div className="flex justify-between items-center mb-6">
                             <h3 className="text-xl font-bold">{editId ? 'Edit Teacher' : 'Add New Teacher'}</h3>
                             <button onClick={() => setIsEditing(false)} className="text-gray-400 hover:text-gray-600"><X size={24}/></button>
                        </div>
                        <form onSubmit={submitTeacher}>
                            <div className="mb-6"><label className="block text-sm font-bold text-gray-700 mb-2">Username</label><input required className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" value={teacherForm.username} onChange={e => setTeacherForm({...teacherForm, username: e.target.value})} /></div>
                            <div className="grid grid-cols-2 gap-6 mb-6">
                                <div><label className="block text-sm font-bold text-gray-700 mb-2">First Name</label><input required className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" value={teacherForm.first_name} onChange={e => setTeacherForm({...teacherForm, first_name: e.target.value})} /></div>
                                <div><label className="block text-sm font-bold text-gray-700 mb-2">Last Name</label><input required className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" value={teacherForm.last_name} onChange={e => setTeacherForm({...teacherForm, last_name: e.target.value})} /></div>
                            </div>
                            <div className="mb-8">
                                <label className="block text-sm font-bold text-gray-700 mb-2">Password {editId && <span className="text-xs font-normal text-gray-500">(Leave blank to keep current)</span>}</label>
                                <input type={editId ? "text" : "password"} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder={editId ? "Enter new password only if changing" : ""} value={teacherForm.password} onChange={e => setTeacherForm({...teacherForm, password: e.target.value})} required={!editId} />
                            </div>
                            <button disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg transition-all flex justify-center items-center">
                                <Save size={20} className="mr-2"/> {loading ? 'Saving...' : (editId ? 'Update Teacher' : 'Create Account')}
                            </button>
                        </form>
                    </div>
                 )}
             </div>
          )}

           {/* --- TAB: SUBJECT FORM --- */}
          {activeTab === 'subjects' && (
            <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-md border border-gray-100">
                <form onSubmit={submitSubject}>
                    <div className="mb-6"><label className="block text-sm font-bold text-gray-700 mb-2">Subject Name</label><input required placeholder="Mathematics" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" value={subjectForm.name} onChange={e => setSubjectForm({...subjectForm, name: e.target.value})} /></div>
                    <div className="mb-8"><label className="block text-sm font-bold text-gray-700 mb-2">Subject Code</label><input required placeholder="MTH-01" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" value={subjectForm.code} onChange={e => setSubjectForm({...subjectForm, code: e.target.value})} /></div>
                    <button disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg transition-all flex justify-center items-center">
                        <BookOpen size={20} className="mr-2"/> {loading ? 'Adding...' : 'Add Subject'}
                    </button>
                </form>
            </div>
          )}

           {/* --- TAB: REPORTS (Existing Code from Previous) --- */}
          {activeTab === 'reports' && (
             <div className="space-y-6">
                {!reportClass && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {["Nursery", "Standard 1", "Standard 2", "Standard 3", "Standard 4", "Standard 5", "Standard 6", "Standard 7"].map(cls => (
                            <button key={cls} onClick={() => fetchStudentsForClass(cls, false)}
                                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg border hover:border-blue-500 transition-all text-center group">
                                <FileText className="mx-auto text-blue-300 group-hover:text-blue-600 mb-3" size={40} />
                                <h3 className="font-bold text-gray-700 text-lg">{cls}</h3>
                                <p className="text-xs text-gray-400">View Results</p>
                            </button>
                        ))}
                    </div>
                )}
                {reportClass && !selectedStudentReport && (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                         <div className="p-6 border-b flex justify-between items-center bg-gray-50">
                            <h3 className="text-lg font-bold text-gray-800">Results: {reportClass}</h3>
                            <button onClick={() => setReportClass(null)} className="text-sm text-blue-600 font-medium">Change Class</button>
                         </div>
                         <div className="divide-y divide-gray-100">
                            {reportStudents.map(student => (
                                <div key={student.id} onClick={() => fetchStudentReport(student)} className="flex justify-between items-center p-4 hover:bg-blue-50 cursor-pointer">
                                    <p className="font-bold text-gray-800">{student.first_name} {student.last_name}</p>
                                    <button className="text-blue-600 text-sm font-bold">View Report</button>
                                </div>
                            ))}
                         </div>
                    </div>
                )}
                {selectedStudentReport && (
                    <div className="max-w-4xl mx-auto">
                        <div className="flex justify-between mb-6 d-print-none">
                            <button onClick={() => setSelectedStudentReport(null)} className="flex items-center text-gray-500 hover:text-gray-800 font-medium bg-white px-4 py-2 rounded-lg shadow-sm border">
                                <ArrowLeft size={18} className="mr-2"/> Back to List
                            </button>
                            <button onClick={() => window.print()} className="flex items-center bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 shadow-md transition-all font-bold">
                                <Printer size={18} className="mr-2"/> Print Report
                            </button>
                        </div>
                        
                        <div className="bg-white p-12 rounded-none md:rounded-lg shadow-xl" id="report-card">
                            <div className="text-center border-b-2 border-gray-800 pb-6 mb-8">
                                <h1 className="text-4xl font-serif font-bold text-gray-900 mb-2">ST. MARY GORETTI SCHOOL</h1>
                                <p className="text-gray-600 font-medium tracking-widest text-sm uppercase">Official Term Report • Academic Year 2024</p>
                            </div>
                            
                            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 mb-8 grid grid-cols-2 gap-y-4">
                                <div><span className="text-gray-500 text-xs uppercase font-bold block mb-1">Student Name</span> <span className="text-xl font-bold text-gray-800">{selectedStudentReport.first_name} {selectedStudentReport.last_name}</span></div>
                                <div className="text-right"><span className="text-gray-500 text-xs uppercase font-bold block mb-1">Class</span> <span className="text-xl font-bold text-gray-800">{selectedStudentReport.current_class}</span></div>
                                <div><span className="text-gray-500 text-xs uppercase font-bold block mb-1">Registration No.</span> <span className="text-lg font-mono text-gray-700">{selectedStudentReport.registration_number}</span></div>
                                <div className="text-right"><span className="text-gray-500 text-xs uppercase font-bold block mb-1">Term</span> <span className="text-lg text-gray-700">Annual</span></div>
                            </div>

                            <table className="w-full mb-12">
                                <thead>
                                    <tr className="border-b-2 border-gray-800">
                                        <th className="text-left py-3 font-bold text-gray-800 uppercase text-sm">Subject</th>
                                        <th className="text-center py-3 font-bold text-gray-800 uppercase text-sm">Score</th>
                                        <th className="text-center py-3 font-bold text-gray-800 uppercase text-sm">Grade</th>
                                        <th className="text-center py-3 font-bold text-gray-800 uppercase text-sm">Rank</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {studentResults.map((r, i) => (
                                        <tr key={i} className="border-b border-gray-200">
                                            <td className="py-4 font-medium text-gray-700">{r.subject_name}</td>
                                            <td className="py-4 text-center font-bold text-gray-900">{r.score}</td>
                                            <td className="py-4 text-center">
                                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${r.grade === 'A' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>{r.grade}</span>
                                            </td>
                                            <td className="py-4 text-center text-gray-500">{r.rank}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                            <div className="flex justify-between pt-12 text-center">
                                <div>
                                    <div className="w-48 border-b border-gray-400 mb-2"></div>
                                    <p className="text-xs text-gray-500 uppercase font-bold">Class Teacher Signature</p>
                                </div>
                                <div>
                                    <div className="w-48 border-b border-gray-400 mb-2"></div>
                                    <p className="text-xs text-gray-500 uppercase font-bold">Headmaster Signature</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
             </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default HeadmasterDashboard;