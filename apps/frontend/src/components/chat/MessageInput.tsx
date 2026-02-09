import React, { useState } from 'react';
import { PlusCircle, Gift, StickyNote, Smile, Mic } from 'lucide-react';

const MessageInput = () => {
    const [message, setMessage] = useState('');

    return (
        <div className="px-4 pb-6 pt-2">
            <div className="flex items-center gap-4 bg-[#383a40] rounded-lg px-4 py-2.5">
                <button className="text-gray-400 hover:text-white transition-colors">
                    <PlusCircle size={24} />
                </button>

                <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Message #general"
                    className="flex-1 bg-transparent border-none outline-none text-[15px] text-gray-200"
                />

                <div className="flex items-center gap-3 text-gray-400">
                    <button className="hover:text-white transition-colors"><Gift size={24} /></button>
                    <button className="hover:text-white transition-colors"><StickyNote size={24} /></button>
                    <button className="hover:text-white transition-colors"><Smile size={24} /></button>
                    <button className="hover:text-white transition-colors"><Mic size={24} /></button>
                </div>
            </div>
        </div>
    );
};

export default MessageInput;
