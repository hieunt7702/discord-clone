import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '@services/api';
import { useAuthStore } from '@stores/useAuthStore';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const login = useAuthStore((state) => state.login);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await api.post('/auth/login', { email, password });
            login(res.data.user, res.data.token, res.data.expiresIn);
            navigate('/');
        } catch (err) {
            alert('Login failed');
        } finally {
            setLoading(false);
        }
    };

    const handleOAuth = (provider: string) => {
        const width = 500, height = 600;
        const left = (window.innerWidth - width) / 2;
        const top = (window.innerHeight - height) / 2;
        const popup = window.open(
            `http://localhost:5050/api/auth/${provider}`,
            `Login with ${provider}`,
            `width=${width},height=${height},top=${top},left=${left}`
        );

        window.addEventListener('message', (event) => {
            if (event.origin !== 'http://localhost:5050') return;
            if (event.data.token) {
                login(event.data.user, event.data.token, event.data.expiresIn);
                navigate('/');
                popup?.close();
            }
        }, { once: true });
    };

    return (
        <div className="h-full flex items-center justify-center bg-discord-gray-400 p-4">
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
                        disabled={loading}
                        className="w-full bg-discord-blurple hover:bg-opacity-90 transition-colors text-white font-bold py-2.5 rounded mt-4 flex justify-center"
                    >
                        {loading ? 'Logging in...' : 'Log In'}
                    </button>
                </form>

                <div className="mt-6 flex flex-col gap-2">
                    <button
                        onClick={() => handleOAuth('google')}
                        className="w-full bg-white text-gray-700 font-bold py-2.5 rounded flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors"
                    >
                        Login with Google
                    </button>
                    <button
                        onClick={() => handleOAuth('facebook')}
                        className="w-full bg-[#1877F2] text-white font-bold py-2.5 rounded flex items-center justify-center gap-2 hover:opacity-90 transition-colors"
                    >
                        Login with Facebook
                    </button>
                </div>

                <p className="text-sm text-gray-400 mt-4 text-center">
                    Need an account? <Link to="/register" className="text-blue-400 hover:underline">Register</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
