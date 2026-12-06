
import React from 'react';
import { Routes, Route } from 'react-router-dom';

import RootLayout from './layouts/RootLayout';

import Accueil from './pages/Accueil';
import ArticleList from './pages/ArticleList';
import ArticleDetail from './pages/ArticleDetail';
import ArticleCreate from './pages/ArticleCreate';
import Login from './pages/Login';
import Register from './pages/Register';
import NotFound from './pages/NotFound';

import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<RootLayout />}>

                {/* Page d'accueil publique */}
                <Route index element={<Accueil />} />

                {/* Pages publiques */}
                <Route path="login" element={<Login />} />
                <Route path="register" element={<Register />} />

                {/* Pages protégées */}
                <Route path="articles">
                    <Route
                        index
                        element={
                            <ProtectedRoute>
                                <ArticleList />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path=":id"
                        element={
                            <ProtectedRoute>
                                <ArticleDetail />
                            </ProtectedRoute>
                        }
                    />
                </Route>

                <Route
                    path="nouveau"
                    element={
                        <ProtectedRoute>
                            <ArticleCreate />
                        </ProtectedRoute>
                    }
                />

                {/* Page 404 */}
                <Route path="*" element={<NotFound />} />

            </Route>
        </Routes>
    );
}
