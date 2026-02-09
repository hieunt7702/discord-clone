import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { socketService } from '@services/socket';
import { useAuthStore } from '@stores/useAuthStore';
import { useChatStore } from '@stores/useChatStore';

export const useSocket = () => {
    const { token, isAuthenticated } = useAuthStore();
    const { addMessage, updateServer, addServer } = useChatStore();
    const { serverId, channelId } = useParams();

    // 1. Connection management
    useEffect(() => {
        if (isAuthenticated && token) {
            console.log('Connecting to socket...');
            socketService.connect(token);
            return () => {
                console.log('Disconnecting socket...');
                socketService.disconnect();
            };
        }
    }, [isAuthenticated, token]);

    // 2. Event listeners
    useEffect(() => {
        if (!isAuthenticated) return;

        const handleNewMessage = (message: any) => {
            console.log('Received new message via socket:', message);
            const currentPath = window.location.pathname;
            const pathParts = currentPath.split('/');
            const activeChannelId = pathParts[pathParts.length - 1];

            if (message.channelId === activeChannelId) {
                addMessage(message);
            }
        };

        const handleMemberAdded = ({ serverId: sid, server: updatedServer }: any) => {
            console.log('Member added to server:', sid, updatedServer);

            // 1. Update existing server data (for member list)
            updateServer(updatedServer);

            // 2. If this is a new server for the user, add it to their list
            addServer(updatedServer);
        };

        socketService.on('new_message', handleNewMessage);
        socketService.on('member_added', handleMemberAdded);

        return () => {
            socketService.off('new_message', handleNewMessage);
            socketService.off('member_added', handleMemberAdded);
        };
    }, [isAuthenticated, addMessage, updateServer, addServer]);

    // 3. Room management
    useEffect(() => {
        if (isAuthenticated && serverId && serverId !== 'me') {
            console.log('Joining server room:', serverId);
            socketService.emit('join_server', serverId);
        }
    }, [isAuthenticated, serverId]);

    useEffect(() => {
        if (isAuthenticated && channelId && channelId !== 'me') {
            console.log('Joining channel room:', channelId);
            socketService.emit('join_channel', channelId);
        }
    }, [isAuthenticated, channelId]);
};
