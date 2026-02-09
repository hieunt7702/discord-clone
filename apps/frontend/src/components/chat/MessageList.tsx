import { useRef, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useChatStore } from '@stores/useChatStore';
import api from '@services/api';

const MessageList = () => {
    const messages = useChatStore((state) => state.messages);
    const setMessages = useChatStore((state) => state.setMessages);
    const { channelId } = useParams();
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!channelId || channelId === 'me') {
            setMessages([]);
            return;
        }

        const fetchMessages = async () => {
            try {
                // Assuming we have an endpoint /channels/:channelId/messages
                // If not, we'll need to create it. For now, we clear them.
                const res = await api.get(`/channels/${channelId}/messages`);
                setMessages(res.data);
            } catch (err) {
                console.error('Failed to fetch messages');
                setMessages([]);
            }
        };
        fetchMessages();
    }, [channelId, setMessages]);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    return (
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
                <div key={msg.id} className="flex gap-4 group hover:bg-black/5 -mx-4 px-4 py-1">
                    <div className="w-10 h-10 rounded-full bg-discord-blurple shrink-0 flex items-center justify-center font-bold text-sm text-white sticky top-0">
                        {msg.senderName[0].toUpperCase()}
                    </div>
                    <div className="flex flex-col min-w-0">
                        <div className="flex items-center gap-2">
                            <span className="font-bold text-[15px] hover:underline cursor-pointer text-white">{msg.senderName}</span>
                            <span className="text-xs text-gray-400">
                                {new Date(msg.createdAt).toLocaleTimeString()}
                            </span>
                        </div>
                        <p className="text-[15px] text-gray-300 whitespace-pre-wrap">{msg.content}</p>
                    </div>
                </div>
            ))}
            {messages.length === 0 && (
                <div className="flex-1 flex flex-col items-center justify-center text-gray-400 min-h-[50%]">
                    <p className="text-lg">No messages yet.</p>
                    <p className="text-sm">Start the conversation!</p>
                </div>
            )}
        </div>
    );
};

export default MessageList;
