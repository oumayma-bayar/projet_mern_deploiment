
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';

export default function Navbar() {
    // Récupérer l'utilisateur connecté depuis Redux
    const user = useSelector((state) => state.auth.user);

    // Permet de déclencher les actions Redux
    const dispatch = useDispatch();

    // Permet de naviguer entre les pages
    const navigate = useNavigate();

    // Fonction de déconnexion
    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    return (
        <header
            style={{
                backgroundColor: '#1e3a8a',
                color: 'white',
                padding: '14px 20px'
            }}
        >
            <div
                className="container"
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}
            >
                <h1 style={{ fontSize: '1.2rem' }}>
                    Polytech Portal -- MERN S7
                </h1>

                <nav
                    style={{
                        display: 'flex',
                        gap: '8px',
                        alignItems: 'center'
                    }}
                >
                    <NavLink
                        to="/"
                        end
                        className={({ isActive }) =>
                            isActive ? 'nav-link active' : 'nav-link'
                        }
                    >
                        Accueil
                    </NavLink>

                    <NavLink
                        to="/articles"
                        className={({ isActive }) =>
                            isActive ? 'nav-link active' : 'nav-link'
                        }
                    >
                        Articles (API)
                    </NavLink>

                    <NavLink
                        to="/nouveau"
                        className={({ isActive }) =>
                            isActive ? 'nav-link active' : 'nav-link'
                        }
                    >
                        + Publier
                    </NavLink>

                    {/* Si l'utilisateur est connecté */}
                    {user ? (
                        <button onClick={handleLogout}>
                            Déconnexion ({user.name})
                        </button>
                    ) : (
                        /* Sinon, afficher le lien de connexion */
                        <NavLink
                            to="/login"
                            className={({ isActive }) =>
                                isActive ? 'nav-link active' : 'nav-link'
                            }
                        >
                            Connexion
                        </NavLink>
                    )}
                </nav>
            </div>
        </header>
    );
}
