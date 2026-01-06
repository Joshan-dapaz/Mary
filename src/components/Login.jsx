// frontend/src/components/Login.jsx
import { useState } from 'react';
import axios from 'axios';

function Login({ onLogin }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        axios.post('http://127.0.0.1:8000/api/login/', {
            username: username,
            password: password
        })
        .then(response => {
            // The server sent back a Token!
            const token = response.data.token;
            
            // Save it in the browser so we stay logged in even if we refresh
            localStorage.setItem('school_token', token);
            
            // Tell the main App that we are logged in
            onLogin();
        })
        .catch(err => {
            console.error(err);
            setError("Invalid Username or Password");
        });
    };

    return (
        <div className="card shadow-sm p-4 mx-auto" style={{ maxWidth: '400px' }}>
            <h3 className="text-center mb-3">Teacher Login</h3>
            {error && <div className="alert alert-danger">{error}</div>}
            
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Username</label>
                    <input 
                        type="text" 
                        className="form-control" 
                        value={username}
                        onChange={e => setUsername(e.target.value)}
                        required
                    />
                </div>
                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input 
                        type="password" 
                        className="form-control" 
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button type="submit" className="btn btn-primary w-100">Login</button>
            </form>
        </div>
    );
}

export default Login;