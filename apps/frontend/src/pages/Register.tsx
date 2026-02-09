import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '@stores/useAuthStore';
import api from '@services/api';

const Register = () => {
    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();
    const login = useAuthStore((state) => state.login);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            const response = await api.post('/auth/register', {
                email,
                username,
                password
            });

            const { user, token, expiresIn } = response.data;
            login(user, token, expiresIn);
            navigate('/');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="h-full flex items-center justify-center bg-discord-gray-400">
            <div className="bg-discord-gray-300 p-8 rounded-lg shadow-xl w-full max-w-md">
                <h2 className="text-2xl font-bold text-center mb-6">Create an account</h2>

                {error && (
                    <div className="bg-red-500 text-white text-sm p-3 rounded mb-4">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Email</label>
                        <input
                            type="email"
                            className="w-full bg-discord-gray-400 border-none outline-none p-2.5 rounded text-gray-200 focus:ring-2 focus:ring-discord-blurple disabled:opacity-50"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            disabled={isLoading}
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Username</label>
                        <input
                            type="text"
                            className="w-full bg-discord-gray-400 border-none outline-none p-2.5 rounded text-gray-200 focus:ring-2 focus:ring-discord-blurple disabled:opacity-50"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                            disabled={isLoading}
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Password</label>
                        <input
                            type="password"
                            className="w-full bg-discord-gray-400 border-none outline-none p-2.5 rounded text-gray-200 focus:ring-2 focus:ring-discord-blurple disabled:opacity-50"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            disabled={isLoading}
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-discord-blurple hover:bg-opacity-90 transition-colors text-white font-bold py-2.5 rounded mt-4 disabled:bg-opacity-50 flex justify-center items-center"
                    >
                        {isLoading ? (
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        ) : (
                            'Continue'
                        )}
                    </button>
                </form>

                <p className="text-sm text-gray-400 mt-4">
                    Already have an account? <Link to="/login" className="text-blue-400 hover:underline">Log In</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
