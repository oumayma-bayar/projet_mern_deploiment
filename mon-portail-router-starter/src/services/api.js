
import axios from 'axios';
import { store } from '../redux/store';
import { logout } from '../redux/authSlice';

// URL dynamique selon l'environnement
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
});

// Ajouter le token JWT à chaque requête
api.interceptors.request.use((config) => {
    const token = store.getState().auth.token;

    console.log('Token envoyé :', token);

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

// Intercepter les réponses
api.interceptors.response.use(
    (response) => response,

    (error) => {
        const status = error.response?.status;

        console.log('Status reçu :', status);

        // Déconnexion automatique si le token est invalide
        // Ne pas rediriger lors d'un échec de connexion
        if (
            status === 401 &&
            !error.config?.url?.includes('/auth/login')
        ) {
            console.log('Erreur 401 : déconnexion automatique');

            store.dispatch(logout());

            console.log(
                'État Redux après logout :',
                store.getState().auth
            );

            window.location.replace('/login');
        }

        return Promise.reject(error);
    }
);

export default api;
