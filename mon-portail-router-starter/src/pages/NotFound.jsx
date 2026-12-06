
import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function NotFound() {
    const navigate = useNavigate();

    return (
        <div style={{ textAlign: 'center', padding: '50px' }}>
            <h1>404</h1>

            <h2>Page introuvable</h2>

            <p>
                Désolé, la page que vous recherchez n'existe pas.
            </p>

            <button
                className="btn-primary"
                onClick={() => navigate(-1)}
            >
                ← Retour à la page précédente
            </button>
        </div>
    );
}
