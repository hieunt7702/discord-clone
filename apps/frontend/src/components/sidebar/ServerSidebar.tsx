import React from 'react';
import { Plus, Compass } from 'lucide-react';

const ServerSidebar = () => {
    return (
        <div className="w-[72px] flex flex-col items-center py-3 bg-discord-gray-400 gap-2 shrink-0">
            {/* Home Button */}
            <div className="relative group flex items-center mb-2">
                <div className="absolute left-0 w-1 bg-white rounded-r-full h-8 -ml-3 group-hover:h-5 transition-all duration-200" />
                <div className="w-12 h-12 rounded-[24px] hover:rounded-[16px] bg-discord-blurple flex items-center justify-center transition-all duration-200 cursor-pointer">
                    <Compass className="text-white" size={28} />
                </div>
            </div>

            <div className="w-8 h-[2px] bg-discord-gray-100 rounded-lg mb-2" />

            {/* Mock Servers */}
            {[1, 2, 3].map((i) => (
                <div key={i} className="group relative flex items-center">
                    <div className="absolute left-0 w-1 bg-white rounded-r-full h-0 -ml-3 group-hover:h-5 transition-all duration-200" />
                    <div className="w-12 h-12 rounded-[24px] hover:rounded-[16px] bg-discord-gray-200 flex items-center justify-center transition-all duration-200 cursor-pointer overflow-hidden border-discord-gray-200 hover:bg-discord-blurple">
                        <span className="text-white text-sm font-semibold">S{i}</span>
                    </div>
                </div>
            ))}

            {/* Add Server Button */}
            <button className="w-12 h-12 rounded-[24px] hover:rounded-[16px] bg-discord-gray-200 flex items-center justify-center transition-all duration-200 cursor-pointer hover:bg-discord-green group">
                <Plus className="text-discord-green group-hover:text-white transition-colors" size={24} />
            </button>
        </div>
    );
};

export default ServerSidebar;
