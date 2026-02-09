import React, { useEffect, useState } from 'react';
import { Plus, Compass, LogOut } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '@services/api';
import { useAuthStore } from '@stores/useAuthStore';
import { useChatStore } from '@stores/useChatStore';
import { Server } from '@discord-clone/shared-types';

const ServerSidebar = () => {
    const { servers, setServers, currentServer, setCurrentServer } = useChatStore();
    const navigate = useNavigate();
    const { serverId } = useParams();
    const logout = useAuthStore((state) => state.logout);

    useEffect(() => {
        const fetchServers = async () => {
            try {
                const res = await api.get('/groups/my');
                setServers(res.data);

                // If we are on a specific server URL, set it as current
                if (serverId && serverId !== 'me') {
                    const server = res.data.find((s: Server) => s.id === serverId || (s as any)._id === serverId);
                    if (server) setCurrentServer(server);
                }
            } catch (err) {
                console.error('Failed to fetch servers');
            }
        };
        fetchServers();
    }, [setServers, serverId, setCurrentServer]);

    const handleCreateServer = async () => {
        const name = prompt('Server Name:');
        if (!name) return;
        try {
            const res = await api.post('/groups', { name });
            const newServer = res.data;
            setServers([...servers, newServer]);

            // Navigate to the new server's first channel (usually 'general')
            const firstChannelId = newServer.channels?.[0];
            navigate(`/servers/${newServer._id || newServer.id}${firstChannelId ? `/${firstChannelId}` : ''}`);
        } catch (err) {
            alert('Failed to create server');
        }
    };

    return (
        <div className="w-[72px] bg-discord-gray-400 flex flex-col items-center py-3 gap-2 shrink-0 h-full overflow-y-auto no-scrollbar">
            {/* Direct Messages Icon */}
            <div
                onClick={() => {
                    setCurrentServer(null as any);
                    navigate('/servers/me');
                }}
                className={`w-12 h-12 rounded-[24px] hover:rounded-[16px] bg-discord-gray-200 flex items-center justify-center cursor-pointer transition-all duration-200 group ${!serverId || serverId === 'me' ? 'rounded-[16px] bg-discord-blurple text-white' : 'text-gray-400 hover:bg-discord-blurple hover:text-white'}`}
            >
                <img src="/discord-icon.svg" className="w-7 h-7" alt="" onError={(e) => (e.currentTarget.style.display = 'none')} />
                {!serverId || serverId === 'me' ? <Compass size={28} /> : null}
            </div>

            <div className="w-8 h-[2px] bg-discord-gray-100/30 rounded-lg mx-auto my-1" />

            {/* Server List */}
            {servers.map((server: any) => {
                const id = server._id || server.id;
                const isActive = serverId === id;
                return (
                    <div
                        key={id}
                        onClick={() => {
                            setCurrentServer(server);
                            const channelId = server.channels?.[0] || '';
                            navigate(`/servers/${id}${channelId ? `/${channelId}` : ''}`);
                        }}
                        className="relative flex items-center group"
                    >
                        <div className={`absolute left-0 w-1 bg-white rounded-r-lg transition-all duration-200 ${isActive ? 'h-10' : 'h-2 group-hover:h-5 opacity-0 group-hover:opacity-100'}`} />
                        <div className={`w-12 h-12 rounded-[24px] hover:rounded-[16px] bg-discord-gray-200 flex items-center justify-center cursor-pointer transition-all duration-200 overflow-hidden ${isActive ? 'rounded-[16px] bg-discord-blurple text-white' : 'text-gray-300 hover:bg-discord-blurple hover:text-white'}`}>
                            {server.icon ? (
                                <img src={server.icon} alt={server.name} className="w-full h-full object-cover" />
                            ) : (
                                server.name[0].toUpperCase()
                            )}
                        </div>
                    </div>
                );
            })}

            {/* Add Server Button */}
            <button
                onClick={handleCreateServer}
                className="w-12 h-12 rounded-[24px] hover:rounded-[16px] bg-discord-gray-200 flex items-center justify-center cursor-pointer transition-all duration-200 group text-discord-green hover:bg-discord-green hover:text-white"
            >
                <Plus size={25} />
            </button>

            <div className="mt-auto">
                <button
                    onClick={logout}
                    className="w-12 h-12 rounded-[24px] hover:rounded-[16px] bg-discord-gray-200 flex items-center justify-center cursor-pointer transition-all duration-200 text-red-500 hover:bg-red-500 hover:text-white"
                >
                    <LogOut size={25} />
                </button>
            </div>
        </div>
    );
};

export default ServerSidebar;
