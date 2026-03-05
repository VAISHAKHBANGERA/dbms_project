import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
    persist(
        (set) => ({
            user: null,
            token: null,
            isAuthenticated: false,

            login: (user, token) => {
                localStorage.setItem('placement_token', token);
                set({ user, token, isAuthenticated: true });
            },

            logout: () => {
                localStorage.removeItem('placement_token');
                set({ user: null, token: null, isAuthenticated: false });
            },

            updateUser: (updates) =>
                set((state) => ({ user: { ...state.user, ...updates } })),
        }),
        {
            name: 'placement_auth',
            partialize: (state) => ({ user: state.user, token: state.token, isAuthenticated: state.isAuthenticated }),
        }
    )
);
