import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // TODO: Implement actual login
        navigate('/');
    };

    return (
        <div className="h-full flex items-center justify-center bg-discord-gray-400">
            <div className="bg-discord-gray-300 p-8 rounded-lg shadow-xl w-full max-w-md">
                <h2 className="text-2xl font-bold text-center mb-2">Welcome back!</h2>
                <p className="text-gray-400 text-center mb-6">We're so excited to see you again!</p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Email</label>
                        <input
                            type="email"
                            className="w-full bg-discord-gray-400 border-none outline-none p-2.5 rounded text-gray-200 focus:ring-2 focus:ring-discord-blurple"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Password</label>
                        <input
                            type="password"
                            className="w-full bg-discord-gray-400 border-none outline-none p-2.5 rounded text-gray-200 focus:ring-2 focus:ring-discord-blurple"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-discord-blurple hover:bg-opacity-90 transition-colors text-white font-bold py-2.5 rounded mt-4"
                    >
                        Log In
                    </button>
                </form>

                <p className="text-sm text-gray-400 mt-4">
                    Need an account? <Link to="/register" className="text-blue-400 hover:underline">Register</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
