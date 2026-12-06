
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { useSelector } from 'react-redux';

export default function ArticleDetail() {
    const { id } = useParams();
    const navigate = useNavigate();

    // Récupérer l'utilisateur connecté depuis Redux
    const user = useSelector((state) => state.auth.user);

    const [article, setArticle] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // États pour la synthèse Gemini
    const [synthese, setSynthese] = useState(null);
    const [loadingAI, setLoadingAI] = useState(false);
    const [errorAI, setErrorAI] = useState('');

    // Récupérer l'article depuis MongoDB
    useEffect(() => {
        async function fetchOne() {
            try {
                const res = await api.get(`/articles/${id}`);
                setArticle(res.data);
            } catch (err) {
                console.error('Erreur récupération :', err);
                setError(
                    err.response?.data?.message ||
                    'Impossible de récupérer cet article.'
                );
            } finally {
                setLoading(false);
            }
        }

        if (id) {
            fetchOne();
        } else {
            setError('Identifiant de l’article manquant.');
            setLoading(false);
        }
    }, [id]);

    // Générer une synthèse en 3 points avec Gemini
    const handleResumer = async () => {
        try {
            setLoadingAI(true);
            setErrorAI('');

            const res = await api.post('/ai/summarize', {
                titre: article.title,
                contenu: article.content
            });

            // Récupération directe du JSON structuré
            setSynthese(res.data);

        } catch (err) {
            console.error('Erreur synthèse Gemini :', err);
            setErrorAI(
                err.response?.data?.message ||
                'Impossible de générer la synthèse.'
            );
        } finally {
            setLoadingAI(false);
        }
    };

    // Supprimer l'article
    const handleDelete = async () => {
        const confirmation = window.confirm(
            'Voulez-vous vraiment supprimer cet article ?'
        );

        if (!confirmation) return;

        try {
            await api.delete(`/articles/${id}`);
            alert('Article supprimé avec succès !');
            navigate('/articles');
        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Erreur lors de la suppression de l'article."
            );
        }
    };

    if (loading) {
        return <p>Chargement de l'article...</p>;
    }

    if (error || !article) {
        return (
            <div>
                <p>{error || 'Article introuvable.'}</p>
                <Link to="/articles">← Retour à la liste</Link>
            </div>
        );
    }

    return (
        <article
            style={{
                background: 'white',
                padding: '24px',
                borderRadius: '12px',
                maxWidth: '800px',
                margin: '20px auto',
                boxShadow: '0 2px 10px rgba(0,0,0,0.08)'
            }}
        >
            <span className="badge">
                {article.category}
            </span>

            <h1 style={{ marginTop: '15px' }}>
                {article.title}
            </h1>

            <p style={{
                lineHeight: '1.7',
                whiteSpace: 'pre-wrap'
            }}>
                {article.content}
            </p>

            {/* Panneau Synthèse Express Gemini */}
            <div style={{
                background: '#e8f5e9',
                border: '1px solid #a5d6a7',
                borderRadius: '10px',
                padding: '20px',
                marginTop: '25px'
            }}>
                <h2 style={{ color: '#2e7d32' }}>
                    ✨ Synthèse Express
                </h2>

                <button
                    type="button"
                    onClick={handleResumer}
                    disabled={loadingAI}
                >
                    {loadingAI
                        ? 'Analyse en cours...'
                        : 'Résumer en 3 points clés'}
                </button>

                {errorAI && (
                    <p style={{ color: 'red' }}>
                        {errorAI}
                    </p>
                )}

                {synthese && (
                    <div style={{ marginTop: '15px' }}>
                        <h3>Les 3 points clés :</h3>

                        <ul>
                            {synthese.points.map((pt, i) => (
                                <li key={i}>
                                    {pt}
                                </li>
                            ))}
                        </ul>

                        <p>
                            <strong>Temps de lecture :</strong>{' '}
                            {synthese.tempsLecture} minute(s)
                        </p>
                    </div>
                )}
            </div>

            <p>
                <strong>Auteur :</strong>{' '}
                {article.author?.name || 'Inconnu'}
            </p>

            <p>
                <strong>Date de publication :</strong>{' '}
                {article.createdAt
                    ? new Date(article.createdAt).toLocaleDateString('fr-FR')
                    : 'Non disponible'}
            </p>

            <div style={{
                display: 'flex',
                gap: '15px',
                alignItems: 'center',
                marginTop: '20px'
            }}>
                {user && (
                    <button onClick={handleDelete}>
                        Supprimer l'article
                    </button>
                )}

                <Link to="/articles">
                    ← Retour à la liste
                </Link>
            </div>
        </article>
    );
}
