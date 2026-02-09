import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '@services/api';
import { useChatStore } from '@stores/useChatStore';

const InviteHandler = () => {
    const { code } = useParams();
    const navigate = useNavigate();
    const { addServer } = useChatStore();
    const [status, setStatus] = useState<'loading' | 'error' | 'success'>('loading');
    const [inviteInfo, setInviteInfo] = useState<any>(null);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchInviteInfo = async () => {
            try {
                const res = await api.get(`/invites/${code}`);
                setInviteInfo(res.data);
                setStatus('success');
            } catch (err: any) {
                setStatus('error');
                setError(err.response?.data?.message || 'Invalid invite link');
            }
        };

        if (code) {
            fetchInviteInfo();
        }
    }, [code]);

    const handleJoin = async () => {
        setStatus('loading');
        try {
            const res = await api.post(`/invites/${code}/join`);
            const server = res.data;

            // Add to store immediately
            addServer(server);
            const sid = server.id || (server as any)._id;

            // Get the first channel if available
            const channels = server.channels || [];
            const channelId = channels.length > 0
                ? (channels[0].id || (channels[0] as any)._id || channels[0])
                : '';

            // Redirect to server with channel
            navigate(`/servers/${sid}${channelId ? `/${channelId}` : ''}`);
        } catch (err: any) {
            setStatus('error');
            setError(err.response?.data?.message || 'Failed to join server');
        }
    };

    if (status === 'loading') {
        return (
            <div className="h-full flex items-center justify-center bg-discord-gray-400">
                <div className="w-10 h-10 border-4 border-discord-blurple border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    if (status === 'error') {
        return (
            <div className="h-full flex items-center justify-center bg-discord-gray-400 p-4">
                <div className="bg-discord-gray-300 p-8 rounded-lg shadow-xl w-full max-w-md text-center">
                    <h2 className="text-2xl font-bold text-red-500 mb-4">Oops!</h2>
                    <p className="text-gray-300 mb-6">{error}</p>
                    <button
                        onClick={() => navigate('/')}
                        className="bg-discord-blurple text-white px-6 py-2 rounded font-bold hover:bg-opacity-90 transition-colors"
                    >
                        Go Home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="h-full flex items-center justify-center bg-discord-gray-400 p-4">
            <div className="bg-discord-gray-300 p-8 rounded-lg shadow-xl w-full max-w-md text-center">
                <div className="w-20 h-20 bg-discord-blurple rounded-[24px] mx-auto mb-6 flex items-center justify-center text-3xl font-bold uppercase">
                    {inviteInfo?.serverId?.name?.[0] || '?'}
                </div>
                <h3 className="text-gray-400 text-sm font-bold uppercase mb-1">You've been invited to join</h3>
                <h2 className="text-2xl font-bold mb-6">{inviteInfo?.serverId?.name}</h2>

                <button
                    onClick={handleJoin}
                    className="w-full bg-discord-blurple text-white py-3 rounded font-bold hover:bg-opacity-90 transition-colors text-lg"
                >
                    Accept Invite
                </button>

                <p className="mt-4 text-xs text-gray-500">
                    Already a member? <button onClick={() => navigate(`/servers/${inviteInfo.serverId._id || inviteInfo.serverId.id}`)} className="text-blue-400 hover:underline">Click here to enter</button>
                </p>
            </div>
        </div>
    );
};

export default InviteHandler;
