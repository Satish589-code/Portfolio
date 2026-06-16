# Satish Prajapati — Developer Portfolio

A dark cyberpunk-themed developer portfolio built with React + Vite + Framer Motion.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
# http://localhost:5173
```

## 📁 Project Structure

```
src/
  components/     → All UI components
  data/           → portfolioData.js  ← EDIT YOUR INFO HERE
  context/        → ThemeContext (dark/light mode)
```

## ✏️ How to Customize

**All your personal content lives in ONE file:**

```
src/data/portfolioData.js
```

Edit your name, bio, skills, projects, education, links — and the whole site updates automatically. You never need to touch any component.

## 📧 Setting Up Contact Form (EmailJS)

1. Go to https://emailjs.com and create a free account
2. Create a service (Gmail works great)
3. Create an email template — use these variables:
   - `{{from_name}}` — sender name
   - `{{from_email}}` — sender email
   - `{{message}}` — message body
4. Copy your **Service ID**, **Template ID**, and **Public Key**
5. Paste them into `portfolioData.js` under the `emailjs` field

## 🎵 Changing the Background Music

In `portfolioData.js`, update the `musicSrc` field:

```js
musicSrc: "/your-song.mp3",  // place file in /public folder
```

## 🌐 Deployment

```bash
npm run build
# Upload the /dist folder to Netlify, Vercel, or GitHub Pages
```

## 🛠 Tech Stack

- React 18 + Vite
- Tailwind CSS
- Framer Motion
- React Icons
- Devicons CDN
- EmailJS
