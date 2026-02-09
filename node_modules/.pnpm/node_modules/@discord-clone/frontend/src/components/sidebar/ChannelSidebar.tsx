import React from 'react';
import { ChevronDown, Hash, Volume2, Settings, Mic, Headphones } from 'lucide-react';

const ChannelSidebar = () => {
    return (
        <div className="w-60 flex flex-col bg-discord-gray-300 shrink-0">
            {/* Server Header */}
            <button className="h-12 px-4 flex items-center justify-between shadow-sm hover:bg-white/5 transition-colors border-b border-discord-gray-400">
                <span className="font-bold text-sm">Server Name</span>
                <ChevronDown size={18} />
            </button>

            {/* Channels List */}
            <div className="flex-1 overflow-y-auto pt-4 px-2">
                <div className="mb-4">
                    <div className="flex items-center justify-between px-2 mb-1 group">
                        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider group-hover:text-white transition-colors cursor-pointer">Text Channels</span>
                    </div>
                    <div className="space-y-[2px]">
                        {['general', 'random', 'development'].map((ch) => (
                            <div key={ch} className="group flex items-center px-2 py-1.5 rounded-md hover:bg-discord-gray-100/50 cursor-pointer text-gray-400 hover:text-white transition-colors">
                                <Hash size={20} className="mr-1.5 opacity-60" />
                                <span className="font-medium text-[15px]">{ch}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mb-4">
                    <div className="flex items-center justify-between px-2 mb-1 group">
                        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider group-hover:text-white transition-colors cursor-pointer">Voice Channels</span>
                    </div>
                    <div className="space-y-[2px]">
                        <div className="group flex items-center px-2 py-1.5 rounded-md hover:bg-discord-gray-100/50 cursor-pointer text-gray-400 hover:text-white transition-colors">
                            <Volume2 size={20} className="mr-1.5 opacity-60" />
                            <span className="font-medium text-[15px]">General Voice</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* User Status Bar */}
            <div className="bg-[#232428] h-[52px] px-2 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-2 hover:bg-white/5 p-1 rounded-md cursor-pointer flex-1 mr-2">
                    <div className="relative">
                        <div className="w-8 h-8 rounded-full bg-discord-blurple flex items-center justify-center text-xs font-bold">U</div>
                        <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-discord-green rounded-full border-[3px] border-[#232428]" />
                    </div>
                    <div className="flex flex-col min-w-0">
                        <span className="text-sm font-bold truncate">Username</span>
                        <span className="text-[11px] text-gray-400 leading-3">#1234</span>
                    </div>
                </div>
                <div className="flex items-center gap-0.5 text-gray-400">
                    <button className="p-1.5 hover:bg-white/10 rounded-md"><Mic size={20} /></button>
                    <button className="p-1.5 hover:bg-white/10 rounded-md"><Headphones size={20} /></button>
                    <button className="p-1.5 hover:bg-white/10 rounded-md"><Settings size={20} /></button>
                </div>
            </div>
        </div>
    );
};

export default ChannelSidebar;
