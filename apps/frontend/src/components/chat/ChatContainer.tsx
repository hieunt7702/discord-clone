import React from 'react';
import MessageList from '@chat/MessageList';
import MessageInput from '@chat/MessageInput';
import { Hash, Bell, Pin, Users, Search, HelpCircle } from 'lucide-react';

import { useParams } from 'react-router-dom';
import { useChatStore } from '@stores/useChatStore';

const ChatContainer = () => {
    const { serverId, channelId } = useParams();
    const { currentChannel, currentServer, setCurrentChannel } = useChatStore();

    // Small effect to sync currentChannel if page is refreshed
    React.useEffect(() => {
        if (channelId && currentServer && (!currentChannel || (currentChannel as any)._id !== channelId)) {
            const channel = (currentServer as any).channels?.find((ch: any) => (ch._id || ch.id) === channelId);
            if (channel) setCurrentChannel(channel);
        }
    }, [channelId, currentServer, currentChannel, setCurrentChannel]);

    const channelName = (currentChannel as any)?.name || (channelId === 'me' ? 'Direct Messages' : 'general');
    const channelDescription = (currentChannel as any)?.description || 'Welcome to the beginning of this channel.';

    return (
        <div className="flex-1 flex flex-col min-w-0 bg-discord-gray-200">
            {/* Chat Header */}
            <header className="h-12 px-4 flex items-center justify-between shadow-sm border-b border-discord-gray-400 shrink-0">
                <div className="flex items-center gap-2 min-w-0">
                    <Hash size={24} className="text-gray-400 shrink-0" />
                    <span className="font-bold truncate">{channelName}</span>
                    <div className="w-[1px] h-6 bg-discord-gray-100 mx-2 shrink-0" />
                    <span className="text-sm text-gray-400 font-medium truncate">{channelDescription}</span>
                </div>

                <div className="flex items-center gap-4 text-gray-400">
                    <button className="hover:text-white transition-colors"><Bell size={24} /></button>
                    <button className="hover:text-white transition-colors"><Pin size={24} /></button>
                    <button className="hover:text-white transition-colors"><Users size={24} /></button>
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search"
                            className="bg-discord-gray-400 text-xs px-2 py-1 rounded w-36 outline-none focus:w-48 transition-all"
                        />
                        <Search size={14} className="absolute right-2 top-1.5" />
                    </div>
                    <button className="hover:text-white transition-colors"><HelpCircle size={24} /></button>
                </div>
            </header>

            {/* Messages Area */}
            <MessageList />

            {/* Input Area */}
            <MessageInput />
        </div>
    );
};

export default ChatContainer;
