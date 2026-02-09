import React, { useEffect } from 'react';
import { ChevronDown, Hash, Volume2, Settings, Mic, Headphones, Plus, UserPlus } from 'lucide-react';
import { useAuthStore } from '@stores/useAuthStore';

import { useNavigate, useParams } from 'react-router-dom';
import { useChatStore } from '@stores/useChatStore';
import api from '@services/api';

const ChannelSidebar = () => {
    const { user } = useAuthStore();
    const { currentServer, setCurrentChannel, currentChannel } = useChatStore();
    const { serverId, channelId } = useParams();
    const navigate = useNavigate();

    // Effect to auto-select first channel if none selected
    useEffect(() => {
        if (serverId && serverId !== 'me' && !channelId && currentServer) {
            const channels = (currentServer as any).channels;
            if (channels && channels.length > 0) {
                const firstChannel = channels[0];
                const cid = firstChannel._id || firstChannel.id || firstChannel;
                navigate(`/servers/${serverId}/${cid}`);
            }
        }
    }, [serverId, channelId, currentServer, navigate]);

    const handleChannelClick = (channel: any) => {
        setCurrentChannel(channel);
        const cid = channel._id || channel.id || channel;
        navigate(`/servers/${serverId}/${cid}`);
    };

    const inviteMember = async () => {
        const userId = prompt('Enter User ID to invite:');
        if (!userId || !serverId) return;
        try {
            await api.post(`/groups/${serverId}/members`, { userId });
            alert('Member added!');
        } catch (err) {
            alert('Failed to add member');
        }
    };

    const createInviteLink = async () => {
        if (!serverId || serverId === 'me') return;
        try {
            const res = await api.post(`/invites/server/${serverId}`);
            const inviteUrl = `${window.location.origin}/invite/${res.data.code}`;
            await navigator.clipboard.writeText(inviteUrl);
            alert(`Invite link created and copied to clipboard!\n${inviteUrl}`);
        } catch (err) {
            alert('Failed to create invite link');
        }
    };

    const serverName = currentServer?.name || 'Group Settings';
    const channels = (currentServer as any)?.channels || [];
    const members = (currentServer as any)?.members || [];

    return (
        <div className="w-60 flex flex-col bg-discord-gray-300 shrink-0">
            {/* Server Header */}
            <div className="h-12 px-4 flex items-center justify-between shadow-sm hover:bg-white/5 transition-colors border-b border-discord-gray-400 min-w-0 text-white group relative">
                <span className="font-bold text-sm truncate">{serverName}</span>
                <div className="flex items-center gap-1">
                    {serverId && serverId !== 'me' && (
                        <button
                            onClick={(e) => { e.stopPropagation(); createInviteLink(); }}
                            title="Create Invite Link"
                            className="p-1 hover:bg-discord-blurple rounded transition-colors"
                        >
                            <UserPlus size={16} />
                        </button>
                    )}
                    <ChevronDown size={18} className="shrink-0" />
                </div>
            </div>

            {/* Channels List / Members */}
            <div className="flex-1 overflow-y-auto pt-4 px-2 space-y-4 no-scrollbar">
                {/* Channels Section */}
                {serverId && serverId !== 'me' && (
                    <div>
                        <div className="flex items-center justify-between px-2 mb-1 group">
                            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider group-hover:text-white transition-colors cursor-pointer">Text Channels</span>
                            <Plus size={14} className="text-gray-400 hover:text-white cursor-pointer" />
                        </div>
                        <div className="space-y-[2px]">
                            {/* If server has channels, map them. Otherwise show placeholder */}
                            {channels.length > 0 ? (
                                channels.map((ch: any) => {
                                    const cid = ch._id || ch.id || ch;
                                    const isActive = channelId === cid;
                                    const name = ch.name || `channel-${cid.substring(0, 4)}`;

                                    return (
                                        <div
                                            key={cid}
                                            onClick={() => handleChannelClick(ch)}
                                            className={`group flex items-center px-2 py-1.5 rounded-md cursor-pointer transition-colors ${isActive ? 'bg-discord-gray-100/50 text-white' : 'text-gray-400 hover:bg-discord-gray-100/30 hover:text-white'}`}
                                        >
                                            <Hash size={20} className="mr-1.5 text-gray-500" />
                                            <span className="font-medium text-[15px] truncate">{name}</span>
                                        </div>
                                    );
                                })
                            ) : (
                                <div className="px-2 py-1 text-xs text-gray-500 italic">No channels</div>
                            )}
                        </div>
                    </div>
                )}

                {/* Members Section */}
                <div>
                    <div className="flex items-center justify-between px-2 mb-1 group">
                        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider group-hover:text-white transition-colors cursor-pointer">Members — {members.length}</span>
                        <Plus onClick={inviteMember} size={14} className="text-gray-400 hover:text-white cursor-pointer" />
                    </div>
                    <div className="space-y-[2px]">
                        {members.map((member: any) => {
                            const isMe = member._id === user?.id || member.id === user?.id;
                            const statusColor = member.status === 'online' ? 'bg-discord-green' : 'bg-gray-500';

                            return (
                                <div key={member._id || member.id} className="group flex items-center px-2 py-1.5 rounded-md hover:bg-discord-gray-100/50 cursor-pointer text-gray-400 hover:text-white transition-colors">
                                    <div className="relative shrink-0 mr-2">
                                        <div className="w-8 h-8 rounded-full bg-discord-blurple flex items-center justify-center text-xs font-bold text-white uppercase">
                                            {member.avatar ? (
                                                <img src={member.avatar} alt="" className="w-full h-full rounded-full" />
                                            ) : (
                                                member.username[0]
                                            )}
                                        </div>
                                        <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 ${statusColor} rounded-full border-[2px] border-discord-gray-300`} />
                                    </div>
                                    <span className={`font-medium text-[15px] truncate ${isMe ? 'text-white' : ''}`}>
                                        {member.username}
                                        {isMe && <span className="text-[10px] ml-1 opacity-60">(You)</span>}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* User Status Bar */}
            <div className="bg-[#232428] h-[52px] px-2 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-2 hover:bg-white/5 p-1 rounded-md cursor-pointer flex-1 min-w-0">
                    <div className="relative shrink-0">
                        <div className="w-8 h-8 rounded-full bg-discord-blurple flex items-center justify-center text-xs font-bold">
                            {user?.username[0].toUpperCase() || 'U'}
                        </div>
                        <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-discord-green rounded-full border-[3px] border-[#232428]" />
                    </div>
                    <div className="flex flex-col min-w-0">
                        <span className="text-sm font-bold truncate text-white">{user?.username}</span>
                        <span className="text-[11px] text-gray-400 leading-3 truncate">Online</span>
                    </div>
                </div>
                <div className="flex items-center gap-0.5 text-gray-400 shrink-0">
                    <button className="p-1.5 hover:bg-white/10 rounded-md"><Mic size={20} /></button>
                    <button className="p-1.5 hover:bg-white/10 rounded-md"><Headphones size={20} /></button>
                    <button className="p-1.5 hover:bg-white/10 rounded-md"><Settings size={20} /></button>
                </div>
            </div>
        </div>
    );
};

export default ChannelSidebar;
