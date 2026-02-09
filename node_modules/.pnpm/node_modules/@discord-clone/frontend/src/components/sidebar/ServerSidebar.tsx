import React, { useEffect, useState } from 'react';
import { Plus, Compass, LogOut } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '@services/api';
import { useAuthStore } from '@stores/useAuthStore';
import { Group } from '@discord-clone/shared-types';

const ServerSidebar = () => {
    const [groups, setGroups] = useState<Group[]>([]);
    const navigate = useNavigate();
    const { groupId } = useParams();
    const logout = useAuthStore((state) => state.logout);

    useEffect(() => {
        const fetchGroups = async () => {
            try {
                const res = await api.get('/groups/my');
                setGroups(res.data);
            } catch (err) {
                console.error('Failed to fetch groups');
            }
        };
        fetchGroups();
    }, []);

    const createGroup = async () => {
        const name = prompt('Group Name:');
        if (!name) return;
        try {
            const res = await api.post('/groups', { name });
            setGroups([...groups, res.data]);
            navigate(`/groups/${res.data._id}`);
        } catch (err) {
            alert('Failed to create group');
        }
    };

    return (
        <div className="w-[72px] bg-discord-gray-400 flex flex-col items-center py-3 gap-2 shrink-0 h-full overflow-y-auto no-scrollbar">
            {/* Direct Messages Icon */}
            <div
                onClick={() => navigate('/groups/me')}
                className={`w-12 h-12 rounded-[24px] hover:rounded-[16px] bg-discord-gray-200 flex items-center justify-center cursor-pointer transition-all duration-200 group ${!groupId || groupId === 'me' ? 'rounded-[16px] bg-discord-blurple text-white' : 'text-gray-400 hover:bg-discord-blurple hover:text-white'}`}
            >
                <img src="/discord-icon.svg" className="w-7 h-7" alt="" onError={(e) => (e.currentTarget.style.display = 'none')} />
                {!groupId || groupId === 'me' ? <Compass size={28} /> : null}
            </div>

            <div className="w-8 h-[2px] bg-discord-gray-100/30 rounded-lg mx-auto my-1" />

            {/* Server List */}
            {groups.map((group) => (
                <div
                    key={group.id}
                    onClick={() => navigate(`/groups/${group.id}`)}
                    className="relative flex items-center group"
                >
                    <div className={`absolute left-0 w-1 bg-white rounded-r-lg transition-all duration-200 ${groupId === group.id ? 'h-10' : 'h-2 group-hover:h-5 opacity-0 group-hover:opacity-100'}`} />
                    <div className={`w-12 h-12 rounded-[24px] hover:rounded-[16px] bg-discord-gray-200 flex items-center justify-center cursor-pointer transition-all duration-200 overflow-hidden ${groupId === group.id ? 'rounded-[16px] bg-discord-blurple text-white' : 'text-gray-300 hover:bg-discord-blurple hover:text-white'}`}>
                        {group.name[0].toUpperCase()}
                    </div>
                </div>
            ))}

            {/* Add Server Button */}
            <button
                onClick={createGroup}
                className="w-12 h-12 rounded-[24px] hover:rounded-[16px] bg-discord-gray-200 flex items-center justify-center cursor-pointer transition-all duration-200 group text-discord-green hover:bg-discord-green hover:text-white"
            >
                <Plus size={25} />
            </button>

            <div className="mt-auto">
                <button
                    onClick={logout}
                    className="w-12 h-12 rounded-[24px] hover:rounded-[16px] bg-discord-gray-200 flex items-center justify-center cursor-pointer transition-all duration-200 text-red-500 hover:bg-red-500 hover:text-white"
                >
                    <LogOut size={25} />
                </button>
            </div>
        </div>
    );
};

export default ServerSidebar;
