
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function ArticleList() {
    const [categorieActive, setCategorieActive] = useState('Tous');
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Catégories disponibles dans le modèle MongoDB
    const categories = [
        'Tous',
        'Architecture',
        'Développement',
        'Sécurité',
        'Technologie'
    ];

    // Filtrer les articles
    const articlesFiltres =
        categorieActive === 'Tous'
            ? articles
            : articles.filter(
                (article) => article.category === categorieActive
            );

    // Récupérer les articles depuis Express
    useEffect(() => {
        async function fetchArticles() {
            try {
                setLoading(true);
                const res = await api.get('/articles');
                setArticles(res.data);
            } catch (err) {
                console.error(err);
                setError(
                    'Impossible de contacter le serveur Express.'
                );
            } finally {
                setLoading(false);
            }
        }

        fetchArticles();
    }, []);

    if (loading) {
        return <p>Chargement des articles...</p>;
    }

    if (error) {
        return <div style={{ color: 'red' }}>{error}</div>;
    }

    return (
        <div>
            {/* En-tête et filtres */}
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '15px',
                    marginBottom: '20px'
                }}
            >
                <div className="filters">
                    {categories.map((categorie) => (
                        <button
                            key={categorie}
                            className={
                                categorieActive === categorie
                                    ? 'filter-btn active'
                                    : 'filter-btn'
                            }
                            onClick={() =>
                                setCategorieActive(categorie)
                            }
                        >
                            {categorie}
                        </button>
                    ))}
                </div>

                <h2>
                    Catalogue des Articles ({articlesFiltres.length})
                </h2>

                <Link to="/nouveau" className="btn-primary">
                    + Nouvel Article
                </Link>
            </div>

            {/* Liste des articles */}
            <div className="card-grid">
                {articlesFiltres.length === 0 ? (
                    <p>Aucun article dans cette catégorie.</p>
                ) : (
                    articlesFiltres.map((article) => (
                        <div
                            key={article._id}
                            className="card"
                        >
                            <span className="badge">
                                {article.category}
                            </span>

                            <h3>{article.title}</h3>

                            <p>{article.content}</p>

                            <p>
                                Auteur : {article.author?.name || 'Inconnu'}
                            </p>

                            <Link
                                to={`/articles/${article._id}`}
                            >
                                Lire le détail →
                            </Link>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
