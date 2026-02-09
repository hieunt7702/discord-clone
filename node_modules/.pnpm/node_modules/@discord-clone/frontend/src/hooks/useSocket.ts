import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { socketService } from '@services/socket';
import { useAuthStore } from '@stores/useAuthStore';
import { useChatStore } from '@stores/useChatStore';

export const useSocket = () => {
    const { token, isAuthenticated } = useAuthStore();
    const { addMessage } = useChatStore();
    const { groupId } = useParams();

    useEffect(() => {
        if (isAuthenticated && token) {
            socketService.connect(token);

            socketService.on('new_message', (message) => {
                addMessage(message);
            });

            return () => {
                socketService.disconnect();
            };
        }
    }, [isAuthenticated, token, addMessage]);

    useEffect(() => {
        if (isAuthenticated && groupId) {
            socketService.emit('join_group', groupId);
        }
    }, [isAuthenticated, groupId]);
};
