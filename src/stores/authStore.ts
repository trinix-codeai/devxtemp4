import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Portal, UserRole } from '../types';

interface AuthUser {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    portal: Portal;
    avatar?: string;
}

interface AuthState {
    user: AuthUser | null;
    portal: Portal | null;
    isAuthenticated: boolean;
    login: (credentials: { email: string; password: string; portal: Portal }) => boolean;
    logout: () => void;
}

const mockUsers: Record<string, AuthUser & { password: string }> = {
    'customer@demo.com': { id: 'cu1', name: 'Emma Thompson', email: 'customer@demo.com', password: 'demo123', role: 'customer', portal: 'customer', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma' },
    'agent@demo.com': { id: 'a1', name: 'David Park', email: 'agent@demo.com', password: 'demo123', role: 'agent', portal: 'agent', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=DavidPark' },
    'admin@demo.com': { id: 'adm1', name: 'Alex Jordan', email: 'admin@demo.com', password: 'demo123', role: 'admin', portal: 'admin', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=AlexAdmin' },
};

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            portal: null,
            isAuthenticated: false,

            login: ({ email, password, portal }) => {
                const record = mockUsers[email];
                if (record && record.password === password && record.portal === portal) {
                    const { password: _p, ...user } = record;
                    set({ user, portal, isAuthenticated: true });
                    return true;
                }
                return false;
            },

            logout: () => set({ user: null, portal: null, isAuthenticated: false }),
        }),
        { name: 'travel-os-auth' }
    )
);
