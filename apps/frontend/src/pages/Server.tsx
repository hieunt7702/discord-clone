import React from 'react';
import MainLayout from '@layout/MainLayout';
import ChatContainer from '@chat/ChatContainer';
import { useSocket } from '@hooks/useSocket';

const Server = () => {
    useSocket();

    return (
        <MainLayout>
            <ChatContainer />
        </MainLayout>
    );
};

export default Server;
