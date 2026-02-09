import { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '@pages/Login';
import Register from '@pages/Register';
import Server from '@pages/Server';
import InviteHandler from '@pages/InviteHandler';
import { useAuthStore } from '@stores/useAuthStore';
import { useSocket } from '@hooks/useSocket';

function App() {
    const { isAuthenticated, hydrate } = useAuthStore();

    useEffect(() => {
        hydrate();
    }, [hydrate]);

    return (
        <div className="h-screen w-full">
            <Routes>
                <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/" />} />
                <Route path="/register" element={!isAuthenticated ? <Register /> : <Navigate to="/" />} />
                <Route
                    path="/servers/:serverId?/:channelId?"
                    element={isAuthenticated ? <Server /> : <Navigate to="/login" />}
                />
                <Route
                    path="/invite/:code"
                    element={isAuthenticated ? <InviteHandler /> : <Navigate to="/login" />}
                />
                <Route path="/" element={<Navigate to="/servers/me" />} />
            </Routes>
        </div>
    );
}

export default App;
