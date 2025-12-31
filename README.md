# 📩 Backend Formulaire de contact – Node.js

Ce projet est un **backend Node.js exécuté en local** permettant de recevoir les messages d’un formulaire de contact et de les envoyer par **email** via **Nodemailer**.

Il est destiné à être utilisé avec un **portfolio ou un site statique**, afin de ne pas exposer publiquement une adresse email tout en permettant un contact sécurisé.

---

## 🚀 Fonctionnalités
- Envoi d’emails via Gmail (Nodemailer)
- Endpoint `/send`
- Protection anti-spam :
  - Rate limit (anti-flood)
  - Délai minimum entre deux messages
- Configuration sécurisée via variables d’environnement

---

## 🛠️ Technologies utilisées
- Node.js
- Express
- Nodemailer
- express-rate-limit
- dotenv

---

## ⚙️ Installation

### 1️⃣ Cloner le projet
```bash
git clone <url-du-repo>
cd <nom-du-projet>
```

### 2️⃣ Installer les dépendances
```bash
npm install
```

---

## 🔐 Configuration

Créer un fichier `.env` à la racine du projet :

```env
EMAIL_USER=tonemail@gmail.com
EMAIL_PASS=mot_de_passe_application
EMAIL_TO=emaildereception@gmail.com
```

⚠️ `EMAIL_PASS` correspond à un **mot de passe d’application Google**, et non au mot de passe Gmail classique.

---

## ▶️ Lancer le serveur

```bash
node index.js
```

Le serveur démarre par défaut sur :
```
http://localhost:3000
```

---

## 📬 Endpoint API

### POST `/send`

**Champs attendus :**
- `email` : email de l’expéditeur
- `message` : message (maximum 5000 caractères)

---

## 🛡️ Sécurité & anti-spam
- Rate limit par IP
- Délai minimum entre deux messages

---

## 🎓 Contexte
Projet réalisé en **local** dans le cadre d’un **portfolio personnel** pour le fun.

---

## 📌 Remarques
- Ce backend ne peut pas être hébergé sur GitHub Pages
- À déployer sur Render, Railway, Fly.io ou un VPS
