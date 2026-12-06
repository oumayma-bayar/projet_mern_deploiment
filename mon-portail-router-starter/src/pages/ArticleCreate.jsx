
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function ArticleCreate() {
    const [titre, setTitre] = useState('');
    const [ton, setTon] = useState('Académique');
    const [categorie, setCategorie] = useState('Architecture');
    const [contenu, setContenu] = useState('');
    const [error, setError] = useState('');

    // État pour suivre la génération Gemini
    const [loadingAI, setLoadingAI] = useState(false);

    const navigate = useNavigate();

    // Générer automatiquement le contenu avec Gemini
    const handleGenererIA = async () => {
        if (!titre.trim()) {
            setError("Saisissez d'abord un titre.");
            return;
        }

        try {
            setError('');
            setLoadingAI(true);

            // L'intercepteur Axios ajoute automatiquement le token JWT
            const res = await api.post('/ai/draft', {
                titre: titre.trim(),
                ton
            });

            // Remplir automatiquement le champ contenu
            setContenu(res.data.brouillon);

        } catch (err) {
            console.error('Erreur Gemini :', err);

            setError(
                err.response?.data?.message ||
                'Erreur assistant Gemini.'
            );

        } finally {
            setLoadingAI(false);
        }
    };

    // Publier l'article
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!titre.trim() || !contenu.trim()) {
            setError('Veuillez remplir tous les champs.');
            return;
        }

        try {
            setError('');

            const res = await api.post('/articles', {
                title: titre,
                content: contenu,
                category: categorie
            });

            console.log('Article créé :', res.data);

            navigate('/articles');

        } catch (err) {
            console.error('Erreur création article :', err);

            setError(
                err.response?.data?.message ||
                "Erreur lors de la création de l'article."
            );
        }
    };

    return (
        <div className="article-form">

            <h2>Publier un nouvel article</h2>

            {error && (
                <p className="form-error">
                    {error}
                </p>
            )}

            <form onSubmit={handleSubmit}>

                <div className="form-group">
                    <label>Titre :</label>

                    <input
                        type="text"
                        value={titre}
                        onChange={(e) => setTitre(e.target.value)}
                        placeholder="Titre de l'article"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="ton">Ton du brouillon :</label>

                    <select
                        id="ton"
                        value={ton}
                        onChange={(e) => setTon(e.target.value)}
                    >
                        <option value="Académique">Académique</option>
                        <option value="Vulgarisation">Vulgarisation</option>
                        <option value="Synthétique">Synthétique</option>
                    </select>
                </div>

                {/* Bouton de génération Gemini */}
                <button
                    type="button"
                    onClick={handleGenererIA}
                    disabled={loadingAI}
                    style={{
                        backgroundColor: '#7c3aed',
                        color: 'white',
                        padding: '12px',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: loadingAI ? 'not-allowed' : 'pointer',
                        opacity: loadingAI ? 0.7 : 1,
                        marginBottom: '15px'
                    }}
                >
                    {loadingAI
                        ? 'Génération Gemini...'
                        : '✨ Générer brouillon (Gemini)'}
                </button>

                <div className="form-group">
                    <label>Catégorie :</label>

                    <select
                        value={categorie}
                        onChange={(e) => setCategorie(e.target.value)}
                    >
                        <option value="Architecture">Architecture</option>
                        <option value="Développement">Développement</option>
                        <option value="Sécurité">Sécurité</option>
                        <option value="Technologie">Technologie</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>Contenu :</label>

                    <textarea
                        value={contenu}
                        onChange={(e) => setContenu(e.target.value)}
                        placeholder="Écrivez votre article..."
                        rows="8"
                    />
                </div>

                <button
                    type="submit"
                    className="form-submit"
                >
                    Publier l'article
                </button>

            </form>
        </div>
    );
}
