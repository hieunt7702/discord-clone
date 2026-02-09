import { useEffect } from 'react';
import { socketService } from '../services/socket';
import { useAuthStore } from '../stores/useAuthStore';
import { useChatStore } from '../stores/useChatStore';

export const useSocket = () => {
    const { token, isAuthenticated } = useAuthStore();
    const { addMessage } = useChatStore();

    useEffect(() => {
        if (isAuthenticated && token) {
            socketService.connect(token);

            socketService.on('message:new', (message) => {
                addMessage(message);
            });

            return () => {
                socketService.disconnect();
            };
        }
    }, [isAuthenticated, token, addMessage]);
};
