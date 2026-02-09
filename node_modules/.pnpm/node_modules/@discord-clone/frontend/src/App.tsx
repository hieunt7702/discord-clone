import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Server from './pages/Server';

function App() {
    const isAuthenticated = true; // Temporary mock

    return (
        <div className="h-screen w-full">
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route
                    path="/channels/:serverId/:channelId?"
                    element={isAuthenticated ? <Server /> : <Navigate to="/login" />}
                />
                <Route path="/" element={<Navigate to="/channels/me" />} />
            </Routes>
        </div>
    );
}

export default App;
