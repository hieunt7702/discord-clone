import { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '@pages/Login';
import Register from '@pages/Register';
import Server from '@pages/Server';
import { useAuthStore } from '@stores/useAuthStore';
import { useSocket } from '@hooks/useSocket';

function App() {
    const { isAuthenticated, hydrate } = useAuthStore();

    useEffect(() => {
        hydrate();
    }, [hydrate]);

    useSocket(); // Initialize socket connection when authenticated

    return (
        <div className="h-screen w-full">
            <Routes>
                <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/" />} />
                <Route path="/register" element={!isAuthenticated ? <Register /> : <Navigate to="/" />} />
                <Route
                    path="/groups/:groupId?"
                    element={isAuthenticated ? <Server /> : <Navigate to="/login" />}
                />
                <Route path="/" element={<Navigate to="/groups/me" />} />
            </Routes>
        </div>
    );
}

export default App;
