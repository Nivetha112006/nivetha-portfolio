# Nivetha V — Interactive AI & Engineering Portfolio

An interactive, high-performance developer portfolio built with **React 19**, **TypeScript**, **Tailwind CSS**, **Three.js**, and **Google Gemini AI**.

![Portfolio Preview](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/Tailwind-v4-cyan?style=for-the-badge&logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-6.2-purple?style=for-the-badge&logo=vite)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-black?style=for-the-badge&logo=vercel)

---

## ✨ Features

- 🌌 **3D Globe & Aurora Shader**: Interactive 3D particle globe canvas and real-time GLSL shader background powered by Three.js.
- 🤖 **Interactive AI Assistant**: Built-in AI Copilot drawer for visitors to ask questions about projects, research, skills, and background.
- 🎯 **Radar Matrix & Competency Chart**: Dynamic skill breakdown visualization without clutter.
- 🔊 **Cyber Sound Effects**: Web Audio API audio synthesis providing responsive UI feedback.
- 📱 **Fully Responsive**: Mobile-first grid layouts, glassmorphic cards, and smooth navigation.
- 🚀 **Vercel Ready**: Pre-configured SPA fallback routes for single-page routing on Vercel deployment.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS v4, Lucide React Icons
- **Animations & 3D**: Motion (`motion/react`), Three.js
- **AI Integration**: `@google/genai` (Google Gemini SDK)
- **Deployment**: Vercel / Cloud Run

---

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v18 or higher) and `npm` installed on your system.

### 1. Clone the Repository

```bash
git clone https://github.com/Nivetha112006/nivetha-portfolio.git
cd nivetha-portfolio
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Setup (Optional for AI Copilot)

Copy `.env.example` to `.env` and configure your Gemini API Key if you want to enable the local server-side AI features:

```bash
cp .env.example .env
```

Inside `.env`:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## 📦 Build for Production

To create an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

## 🌐 Deploying to Vercel

1. Push your repository to GitHub:
   ```bash
   git add .
   git commit -m "Updated portfolio code and documentation"
   git push -u origin main
   ```
2. Go to [Vercel](https://vercel.com) and click **Add New > Project**.
3. Import your `nivetha-portfolio` repository.
4. Keep the default settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click **Deploy**. Vercel will build and assign a public URL to your portfolio.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
