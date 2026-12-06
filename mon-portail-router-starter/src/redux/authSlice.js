
import { createSlice } from '@reduxjs/toolkit';

// Récupérer les données sauvegardées sans provoquer d'erreur
const getStoredUser = () => {
    try {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    } catch (error) {
        console.error('Erreur de lecture utilisateur :', error);
        localStorage.removeItem('user');
        return null;
    }
};

const initialState = {
    user: getStoredUser(),
    token: localStorage.getItem('token') || null
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        loginSuccess: (state, action) => {
            state.user = action.payload.user;
            state.token = action.payload.token;

            localStorage.setItem(
                'user',
                JSON.stringify(action.payload.user)
            );

            localStorage.setItem('token', action.payload.token);
        },

        logout: (state) => {
            state.user = null;
            state.token = null;

            localStorage.removeItem('user');
            localStorage.removeItem('token');
        }
    }
});

export const { loginSuccess, logout } = authSlice.actions;

export default authSlice.reducer;
