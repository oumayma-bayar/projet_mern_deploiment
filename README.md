# projet_mern_deploiment

## Déploiement en production

- **Frontend (Vercel)** : https://projet-mern-deploiment.vercel.app
- **API (Render)** : https://projet-mern-deploiement.onrender.com
- **État de l’API** : https://projet-mern-deploiement.onrender.com/api/health

### Configuration

- **MongoDB Atlas** : renseigner `MONGODB_URI` dans les variables d’environnement Render.
- **Render** : répertoire racine `mon-api-blog`, commande de build `npm install`, commande de démarrage `npm start`.
- **Render** : renseigner `CORS_ORIGINS` avec les origines séparées par des virgules, dont `https://projet-mern-deploiment.vercel.app`.
- **Vercel** : répertoire racine `mon-portail-router-starter` et variable `VITE_API_URL=https://projet-mern-deploiement.onrender.com/api`.

### Vérifications après déploiement

1. Ouvrir `/api/health` sur l’URL de l’API et vérifier une réponse JSON avec `status: "OK"` et `database: "connected"`.
2. Ouvrir https://projet-mern-deploiment.vercel.app/nouveau directement, puis actualiser la page (F5). Vercel doit renvoyer l’application React pour cette route.
