// frontend/src/components/ResultList.jsx
import { useEffect, useState } from 'react';
import axios from 'axios';
import { FaSyncAlt, FaTrophy } from 'react-icons/fa';

function ResultList({ refreshTrigger }) {
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchResults = () => {
        setLoading(true);
        axios.get('http://127.0.0.1:8000/api/results/')
            .then(response => {
                setResults(response.data.results || response.data);
            })
            .catch(error => console.error("Error fetching results", error))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchResults();
    }, [refreshTrigger]);

    // Helper to get badge color based on grade
    const getGradeColor = (grade) => {
        if (grade === 'A') return 'bg-success'; // Green
        if (grade === 'B') return 'bg-info text-dark'; // Blue
        if (grade === 'C') return 'bg-warning text-dark'; // Yellow
        if (grade === 'D') return 'bg-secondary'; // Grey
        return 'bg-danger'; // Red (F)
    };

    return (
        <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
            <div className="card-header bg-white p-3 border-bottom-0 d-flex justify-content-between align-items-center">
                <h5 className="mb-0 fw-bold text-dark"><FaListAlt className="me-2 text-primary"/> Recent Entries</h5>
                <button 
                    onClick={fetchResults} 
                    className="btn btn-sm btn-outline-primary rounded-pill px-3"
                    disabled={loading}
                >
                    <FaSyncAlt className={loading ? 'fa-spin' : ''} /> Refresh
                </button>
            </div>
            <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                    <thead className="bg-light">
                        <tr className="text-muted small text-uppercase">
                            <th className="ps-4">Student</th>
                            <th>Subject</th>
                            <th>Score</th>
                            <th>Grade</th>
                            <th>Rank</th>
                        </tr>
                    </thead>
                    <tbody>
                        {results.length === 0 ? (
                            <tr><td colSpan="5" className="text-center p-5 text-muted">No results found. Start adding some!</td></tr>
                        ) : (
                            results.map(result => (
                                <tr key={result.id}>
                                    <td className="ps-4 fw-bold text-dark">{result.student_name}</td>
                                    <td className="text-secondary">{result.subject_name}</td>
                                    <td>
                                        <span className="fw-bold">{result.score}</span>
                                    </td>
                                    <td>
                                        <span className={`badge rounded-pill ${getGradeColor(result.grade)} px-3`}>
                                            {result.grade}
                                        </span>
                                    </td>
                                    <td>
                                        <div 
                                            className="d-flex align-items-center justify-content-center bg-light rounded-circle fw-bold text-primary" 
                                            style={{ width: '30px', height: '30px', border: '1px solid #dee2e6' }}
                                        >
                                            {result.rank}
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

// Icon import helper
import { FaListAlt } from 'react-icons/fa';

export default ResultList;