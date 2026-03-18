# TEKH Admin — Back-office standalone

Interface d’administration TEKH (deals, utilisateurs, DealBox, stats, etc.) dans un dépôt séparé, pour l’ouvrir et le modifier dans **Lovable** ou en local.

## Prérequis

- Node 18+
- Compte Supabase (même projet que l’app principale TEKH)

## Installation

```bash
npm install
cp .env.example .env
# Éditer .env avec vos VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY
```

## Variables d’environnement (.env)

| Variable | Description |
|----------|-------------|
| `VITE_SUPABASE_URL` | URL du projet Supabase |
| `VITE_SUPABASE_ANON_KEY` | Clé anon Supabase |
| `VITE_ADMIN_EMAILS` | (Optionnel) Emails admin, séparés par des virgules. `tekhswap@gmail.com` est déjà admin. |
| `VITE_API_URL` | (Optionnel) URL de l’API produits pour marques/modèles |
| `VITE_ADMIN_PASSWORD` | (Optionnel) Mot de passe pour la page /admin-tekh-control |

## Lancer en dev

```bash
npm run dev
```

Ouvre par défaut sur **http://localhost:5174**. La page d’accueil redirige vers `/admin` (connexion requise).

## Importer dans Lovable

1. Pousser ce dépôt sur GitHub (voir section Git ci‑dessous).
2. Dans Lovable : **Import** → importer le repo GitHub.
3. Configurer les variables d’environnement dans les paramètres du projet Lovable (équivalent de `.env`).
4. Modifier l’admin comme n’importe quel projet Lovable.

## Routes

- `/login` — Connexion (email/mot de passe ou Google si configuré dans Supabase).
- `/admin` — Tableau de bord admin (protégé, réservé aux utilisateurs admin).
- `/admin-denied` — Message si l’utilisateur connecté n’est pas admin.
- `/admin-tekh-control` — Page « Tekh Control » (mot de passe optionnel `VITE_ADMIN_PASSWORD`).

## Git (dépôt séparé)

Ce dossier est un dépôt Git indépendant. Pour le pousser sur GitHub :

```bash
cd tekh-admin
git init
git add .
git commit -m "Initial commit: TEKH Admin standalone"
git remote add origin https://github.com/VOTRE_USER/tekh-admin.git
git push -u origin main
```

Ensuite vous pouvez cloner, modifier et réimporter dans Lovable à tout moment.

Si `npm run build` échoue (dépendances manquantes), exécutez `npm install` une fois à la racine du projet.

## Structure (résumé)

- `src/features/admin/` — Pages et composants admin (Dashboard, Deals, Users, etc.).
- `src/features/auth/` — Auth (Login, AdminRoute, auth.context).
- `src/features/misc/AdminPage.tsx` — Page « Tekh Control ».
- `src/core/api/` — Supabase client, API (deals, dealbox, etc.), auth.
- `src/shared/ui/` — Composants UI (shadcn-style).

## Lien avec le projet TEKH principal

Ce dépôt contient une **copie** du code admin du projet TEKH. Pour resynchroniser après des changements dans TEKH :

- Recopier `src/features/admin/`, `src/features/auth/AdminRoute.tsx`, `src/features/auth/auth.context.tsx`, `src/features/auth/Login.tsx`, `src/features/misc/AdminPage.tsx`.
- Recopier les parties de `src/core/api/` et `src/shared/` utilisées par l’admin si nécessaire.
