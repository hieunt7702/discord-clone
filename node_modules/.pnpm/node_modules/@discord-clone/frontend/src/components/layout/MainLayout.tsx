import React from 'react';
import ServerSidebar from '../sidebar/ServerSidebar';
import ChannelSidebar from '../sidebar/ChannelSidebar';

interface MainLayoutProps {
    children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
    return (
        <div className="flex h-full w-full">
            {/* Servers Sidebar (Leftmost) */}
            <ServerSidebar />

            {/* Channels Sidebar (Second Left) */}
            <ChannelSidebar />

            {/* Main Chat Area */}
            <main className="flex-1 flex flex-col bg-discord-gray-200">
                {children}
            </main>
        </div>
    );
};

export default MainLayout;
