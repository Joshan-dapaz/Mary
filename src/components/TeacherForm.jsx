// frontend/src/components/TeacherForm.jsx
import { useState, useEffect } from 'react';
import axios from 'axios';
import { FaUser, FaBook, FaStar, FaSave } from 'react-icons/fa';

function TeacherForm({ onSuccess }) {
    const [students, setStudents] = useState([]);
    const [subjects, setSubjects] = useState([]);
    
    // Form Data
    const [selectedStudent, setSelectedStudent] = useState('');
    const [selectedSubject, setSelectedSubject] = useState('');
    const [score, setScore] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const sReq = await axios.get('http://127.0.0.1:8000/api/students/');
                const subReq = await axios.get('http://127.0.0.1:8000/api/subjects/');
                setStudents(sReq.data.results || sReq.data);
                setSubjects(subReq.data.results || subReq.data);
            } catch (err) {
                console.error("Error loading data", err);
            }
        };
        fetchData();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        
        const data = {
            student: selectedStudent,
            subject: selectedSubject,
            score: score,
            year: 2024,
            exam_type: 'Annual'
        };

        axios.post('http://127.0.0.1:8000/api/results/', data)
            .then(response => {
                setMessage({ type: 'success', text: `Saved! Grade: ${response.data.grade}` });
                setScore('');
                if (onSuccess) onSuccess();
            })
            .catch(error => {
                let errorMsg = 'Error saving result.';
                if (error.response && error.response.data) {
                    errorMsg = JSON.stringify(error.response.data);
                    if(errorMsg.includes("unique")) errorMsg = "Student already has a mark for this subject.";
                }
                setMessage({ type: 'danger', text: errorMsg });
            })
            .finally(() => setLoading(false));
    };

    return (
        <div className="card border-0 shadow-sm" style={{ borderRadius: '15px', overflow: 'hidden' }}>
            <div className="card-header bg-primary text-white p-3">
                <h5 className="mb-0 fw-bold"><FaBook className="me-2"/> New Entry</h5>
            </div>
            <div className="card-body p-4 bg-white">
                
                {message && (
                    <div className={`alert alert-${message.type} d-flex align-items-center`} role="alert">
                        <div>{message.text}</div>
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    {/* Student Select */}
                    <div className="mb-3">
                        <label className="form-label text-muted fw-bold small">STUDENT</label>
                        <div className="input-group">
                            <span className="input-group-text bg-light border-end-0"><FaUser className="text-secondary"/></span>
                            <select 
                                className="form-select border-start-0 bg-light" 
                                onChange={e => setSelectedStudent(e.target.value)} 
                                value={selectedStudent}
                                required
                            >
                                <option value="">Select Student...</option>
                                {students.map(s => (
                                    <option key={s.id} value={s.id}>{s.first_name} {s.last_name} ({s.current_class})</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Subject Select */}
                    <div className="mb-3">
                        <label className="form-label text-muted fw-bold small">SUBJECT</label>
                        <div className="input-group">
                            <span className="input-group-text bg-light border-end-0"><FaBook className="text-secondary"/></span>
                            <select 
                                className="form-select border-start-0 bg-light" 
                                onChange={e => setSelectedSubject(e.target.value)} 
                                value={selectedSubject}
                                required
                            >
                                <option value="">Select Subject...</option>
                                {subjects.map(sub => (
                                    <option key={sub.id} value={sub.id}>{sub.name}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Score Input */}
                    <div className="mb-4">
                        <label className="form-label text-muted fw-bold small">SCORE (0-100)</label>
                        <div className="input-group">
                            <span className="input-group-text bg-light border-end-0"><FaStar className="text-secondary"/></span>
                            <input 
                                type="number" 
                                className="form-control border-start-0 bg-light" 
                                placeholder="e.g. 85"
                                value={score} 
                                onChange={e => setScore(e.target.value)} 
                                max="100" min="0" required 
                            />
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        className="btn btn-primary w-100 py-2 fw-bold shadow-sm"
                        disabled={loading}
                    >
                        {loading ? 'Saving...' : <><FaSave className="me-2"/> Save Result</>}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default TeacherForm;