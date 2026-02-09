import React from 'react';

const MessageList = () => {
    const messages = [
        { id: 1, user: 'JohnDoe', content: 'Hello everyone!', time: 'Today at 5:00 PM', avatar: 'JD' },
        { id: 2, user: 'JaneSmith', content: 'Hey John, how are you?', time: 'Today at 5:05 PM', avatar: 'JS' },
        { id: 3, user: 'AI Assistant', content: 'Welcome to the Discord clone!', time: 'Today at 5:10 PM', avatar: 'AI' },
    ];

    return (
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
                <div key={msg.id} className="flex gap-4 group hover:bg-black/5 -mx-4 px-4 py-1">
                    <div className="w-10 h-10 rounded-full bg-discord-blurple shrink-0 flex items-center justify-center font-bold text-sm">
                        {msg.avatar}
                    </div>
                    <div className="flex flex-col min-w-0">
                        <div className="flex items-center gap-2">
                            <span className="font-bold text-[15px] hover:underline cursor-pointer">{msg.user}</span>
                            <span className="text-xs text-gray-400">{msg.time}</span>
                        </div>
                        <p className="text-[15px] text-gray-300 whitespace-pre-wrap">{msg.content}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default MessageList;
