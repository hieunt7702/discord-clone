import React from 'react';
import { useChatStore } from '@stores/useChatStore';

const MessageList = () => {
    const messages = useChatStore((state) => state.messages);

    return (
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
                <div key={msg.id} className="flex gap-4 group hover:bg-black/5 -mx-4 px-4 py-1">
                    <div className="w-10 h-10 rounded-full bg-discord-blurple shrink-0 flex items-center justify-center font-bold text-sm">
                        {msg.senderName[0].toUpperCase()}
                    </div>
                    <div className="flex flex-col min-w-0">
                        <div className="flex items-center gap-2">
                            <span className="font-bold text-[15px] hover:underline cursor-pointer">{msg.senderName}</span>
                            <span className="text-xs text-gray-400">
                                {new Date(msg.createdAt).toLocaleTimeString()}
                            </span>
                        </div>
                        <p className="text-[15px] text-gray-300 whitespace-pre-wrap">{msg.content}</p>
                    </div>
                </div>
            ))}
            {messages.length === 0 && (
                <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
                    <p className="text-lg">No messages yet.</p>
                    <p className="text-sm">Start the conversation!</p>
                </div>
            )}
        </div>
    );
};

export default MessageList;
