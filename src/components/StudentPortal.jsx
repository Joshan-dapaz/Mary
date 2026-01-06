// frontend/src/components/StudentPortal.jsx
import { useState } from 'react';
import axios from 'axios';

function StudentPortal() {
    // Search Inputs
    const [searchName, setSearchName] = useState('');
    const [searchClass, setSearchClass] = useState(''); // Stores the selected class
    
    // Results Data
    const [matchingStudents, setMatchingStudents] = useState([]); 
    const [selectedStudent, setSelectedStudent] = useState(null); 
    const [results, setResults] = useState([]);
    const [error, setError] = useState('');

    // Hardcoded list of classes (You can edit this list to match your school)
    const classOptions = [
        "Nursery",
        "Standard 1",
        "Standard 2",
        "Standard 3",
        "Standard 4",
        "Standard 5",
        "Standard 6",
        "Standard 7"
    ];

    const handleSearch = () => {
        setError('');
        setMatchingStudents([]);
        setSelectedStudent(null);

        // Validation: Must enter name AND select class
        if (!searchName.trim()) {
            setError("Please enter a student name.");
            return;
        }
        if (!searchClass) {
            setError("Please select a class.");
            return;
        }

        // 1. Search by Name
        axios.get(`http://127.0.0.1:8000/api/students/?search=${searchName}`)
            .then(res => {
                const students = res.data.results || res.data;
                
                // 2. Filter by Class (React Side)
                // We only keep students who match BOTH the name AND the selected class
                const filteredStudents = students.filter(student => 
                    student.current_class === searchClass
                );

                if (filteredStudents.length === 0) {
                    setError(`No student named "${searchName}" found in ${searchClass}.`);
                } else {
                    setMatchingStudents(filteredStudents);
                }
            })
            .catch(err => {
                console.error(err);
                setError("Error searching for student.");
            });
    };

    const handleSelectStudent = (student) => {
        setSelectedStudent(student);
        setMatchingStudents([]); 
        
        axios.get(`http://127.0.0.1:8000/api/results/?student=${student.id}`)
            .then(res => {
                setResults(res.data.results || res.data);
            })
            .catch(err => console.error("Error loading marks", err));
    };

    const handlePrint = () => {
        window.print();
    };

    const handleReset = () => {
        setSelectedStudent(null);
        setResults([]);
        setMatchingStudents([]);
        // We keep the name/class in the box so they can correct a typo easily
    };

    return (
        <div className="card shadow mt-4">
            <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">
                <h5 className="mb-0">Parent Portal: Check Results</h5>
                {selectedStudent && <button onClick={handleReset} className="btn btn-sm btn-light d-print-none">Search Again</button>}
            </div>
            <div className="card-body">
                
                {/* SEARCH SECTION */}
                {!selectedStudent && (
                    <div className="d-print-none mb-4">
                        <div className="row g-2">
                            {/* 1. Name Input */}
                            <div className="col-md-6">
                                <label className="form-label">Student Name:</label>
                                <input 
                                    type="text" 
                                    className="form-control" 
                                    placeholder="e.g. Rimeila"
                                    value={searchName}
                                    onChange={(e) => setSearchName(e.target.value)}
                                />
                            </div>

                            {/* 2. Class Select */}
                            <div className="col-md-4">
                                <label className="form-label">Select Class:</label>
                                <select 
                                    className="form-select" 
                                    value={searchClass} 
                                    onChange={(e) => setSearchClass(e.target.value)}
                                >
                                    <option value="">-- Select Class --</option>
                                    {classOptions.map(cls => (
                                        <option key={cls} value={cls}>{cls}</option>
                                    ))}
                                </select>
                            </div>

                            {/* 3. Search Button */}
                            <div className="col-md-2 d-flex align-items-end">
                                <button className="btn btn-primary w-100" onClick={handleSearch}>
                                    Search
                                </button>
                            </div>
                        </div>

                        {error && <div className="alert alert-danger mt-3">{error}</div>}

                        {/* RESULT LIST */}
                        {matchingStudents.length > 0 && (
                            <div className="list-group mt-3">
                                <div className="list-group-item active">Select your child:</div>
                                {matchingStudents.map(student => (
                                    <button 
                                        key={student.id} 
                                        className="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
                                        onClick={() => handleSelectStudent(student)}
                                    >
                                        <strong>{student.first_name} {student.last_name}</strong> 
                                        <span className="badge bg-secondary rounded-pill">{student.current_class}</span>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* REPORT CARD */}
                {selectedStudent && (
                    <div className="border p-4 rounded" id="report-card">
                        <div className="text-center mb-4">
                            <h2 className="fw-bold">ST. MARY GORETTI SCHOOL</h2>
                            <h4>Official Term Report</h4>
                        </div>

                        <div className="row mb-4">
                            <div className="col-6">
                                <p><strong>Name:</strong> {selectedStudent.first_name} {selectedStudent.last_name}</p>
                                <p><strong>Reg Number:</strong> {selectedStudent.registration_number}</p>
                            </div>
                            <div className="col-6 text-end">
                                <p><strong>Class:</strong> {selectedStudent.current_class}</p>
                                <p><strong>Year:</strong> 2024</p>
                            </div>
                        </div>

                        <table className="table table-bordered">
                            <thead className="table-light">
                                <tr>
                                    <th>Subject</th>
                                    <th>Score</th>
                                    <th>Grade</th>
                                    <th>Position</th>
                                </tr>
                            </thead>
                            <tbody>
                                {results.length === 0 ? (
                                    <tr><td colSpan="4" className="text-center">No results found for this student.</td></tr>
                                ) : (
                                    results.map(r => (
                                        <tr key={r.id}>
                                            <td>{r.subject_name}</td>
                                            <td>{r.score}</td>
                                            <td>{r.grade}</td>
                                            <td>{r.rank}</td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>

                        <div className="mt-5 text-center d-print-none">
                            <button className="btn btn-lg btn-success" onClick={handlePrint}>
                                🖨️ Download / Print Report PDF
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default StudentPortal;