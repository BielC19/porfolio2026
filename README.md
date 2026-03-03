# 🚀 Portafoli Professional 2026 — Gabriel Costa

> Desenvolupament web & automatització n8n · Construït amb React · TypeScript · Vite

[![Deploy](https://img.shields.io/badge/GitHub%20Pages-Live-green?logo=github)](https://bielc19.github.io/porfolio2026/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite)](https://vite.dev/)
[![n8n](https://img.shields.io/badge/n8n-Automatització-EF4C4C?logo=n8n)](https://n8n.io/)

---

## 📋 Descripció

Portafoli professional que presenta els meus projectes web i el sistema d'automatització n8n que gestiono. Inclou un quadre de comandament en temps real dels workflows actius, una galeria de projectes amb previsualització en viu i un formulari de sol·licitud de pressupost connectat a n8n.

---

## ✨ Seccions

| Secció | Descripció |
|--------|-----------|
| **Hero** | Presentació amb accions rapids a les seccions principals |
| **Sistema n8n** | Quadre de comandament en temps real dels workflows actius |
| **Projectes** | Galeria de projectes amb captures automàtiques i enllaços en viu |
| **Pressupost** | Formulari de contacte que dispara un workflow n8n per generar un PDF |

---

## 🛠️ Stack Tecnològic

### Frontend
- **[React 19](https://react.dev/)** — Llibreria d'interfície d'usuari
- **[TypeScript 5.9](https://www.typescriptlang.org/)** — Tipatge estàtic
- **[Vite 7](https://vite.dev/)** — Build tool i dev server ultraràpid
- **[Tailwind CSS 4](https://tailwindcss.com/)** — Estils utilitaris
- **CSS semàntic** — Variables CSS personalitzades i CSS component-level

### Formularis & Validació
- **[react-hook-form](https://react-hook-form.com/)** — Gestió de formularis
- **[Zod](https://zod.dev/)** — Esquemes de validació

### Backend / Automatització
- **[n8n](https://n8n.io/)** — Plataforma d'automatització self-hosted (`autocosta.duckdns.org`)

---

## 📁 Estructura del Projecte

```
porfolio2026/
├── public/
├── src/
│   ├── components/
│   │   ├── AutomationDashboard.tsx   # Quadre de comandament n8n en temps real
│   │   ├── AutomationDashboard.css
│   │   ├── ProjectGallery.tsx        # Galeria de projectes amb previews
│   │   ├── ProjectGallery.css
│   │   ├── QuoteGenerator.tsx        # Formulari de pressupost → n8n
│   │   └── QuoteGenerator.css
│   ├── hooks/
│   │   └── useWorkflowsStatus.ts     # Hook per obtenir l'estat dels workflows
│   ├── services/
│   │   └── api.ts                    # Crides als webhooks n8n
│   ├── types/
│   │   └── index.ts                  # Tipus TypeScript compartits
│   ├── App.tsx                       # Component arrel
│   ├── App.css
│   └── index.css                     # Tokens de disseny (variables CSS)
├── .env.example                      # Variables d'entorn d'exemple
├── vite.config.ts
└── package.json
```

---

## ⚙️ Variables d'entorn

Copia `.env.example` a `.env.local` i omple les URLs dels teus webhooks n8n:

```bash
cp .env.example .env.local
```

```env
# Webhook que retorna els projectes del portafoli (Google Sheets → n8n)
VITE_N8N_PROJECTS_URL=https://autocosta.duckdns.org/webhook/projects

# Webhook que retorna l'estat dels workflows actius
VITE_N8N_WORKFLOWS_URL=https://autocosta.duckdns.org/webhook/workflows-status

# Webhook que rep les sol·licituds de pressupost
VITE_N8N_QUOTE_URL=https://autocosta.duckdns.org/webhook/quote-request
```

> ⚠️ **Mai facis commit de `.env.local`** — ja està inclòs al `.gitignore`.

---

## 🚀 Posada en marxa

### Prerequisits
- Node.js >= 18
- npm >= 9

### Instal·lació

```bash
# Clona el repositori
git clone https://github.com/bielc19/porfolio2026.git
cd porfolio2026

# Instal·la les dependències
npm install

# Configura les variables d'entorn
cp .env.example .env.local
# → Edita .env.local amb les teves URLs de n8n
```

### Desenvolupament

```bash
npm run dev
# Servidor disponible a http://localhost:5173
```

### Producció

```bash
npm run build    # Compila TypeScript + genera /dist
npm run preview  # Previsualitza el build en local
```

---

## 🌐 Desplegament a GitHub Pages

El projecte es desplega automàticament a GitHub Pages amb `base: '/porfolio2026/'` configurat a `vite.config.ts`.

```bash
npm run build
# Puja el contingut de /dist a la branca gh-pages
```

**URL de producció:** [https://bielc19.github.io/porfolio2026/](https://bielc19.github.io/porfolio2026/)

---

## 🤖 Integració n8n

El portafoli es connecta a tres webhooks n8n self-hosted:

| Webhook | Mètode | Funció |
|---------|--------|--------|
| `/webhook/workflows-status` | `GET` | Retorna l'estat i execucions dels workflows |
| `/webhook/projects` | `GET` | Retorna els projectes del portafoli des de Google Sheets |
| `/webhook/quote-request` | `POST` | Rep una sol·licitud i genera un PDF de pressupost per email |

---

## 📂 Projectes del Portafoli

| Projecte | Tecnologies | Descripció |
|----------|-------------|-----------|
| [Can Sici Masia](https://cansici.com) | React · TypeScript · Bootstrap · n8n | Web de lloguer rural |
| [Web Reserves Samarretes](https://bielc19.github.io/web-Formulari/) | React · Tailwind CSS · n8n | Formulari de comandes |
| [Web Tècnic](https://bielc19.github.io/web-tecnic/) | React · TypeScript · Bootstrap | Web de serveis tecnològics |

---

## 📄 Llicència

© 2026 Gabriel Costa. Tots els drets reservats.
