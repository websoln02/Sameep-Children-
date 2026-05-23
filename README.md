# Sameep Children Hospital (સમીપ ચિલ્ડ્રન હોસ્પિટલ)

A beautiful, fully responsive, and highly polished pediatric children's hospital website built using **React 18+**, **TypeScript**, **Vite**, **Tailwind CSS**, and **motion** micro-animations. Styled elegantly with the **Geometric Balance** design system.

---

## 🚀 Quick Deployment Guide: Push to GitHub & Live on Netlify

We have fully customized this workspace with a pre-configured `netlify.toml` file. This automates the setup, letting Netlify detect your build triggers instantly.

### Step 1: Create your GitHub Repository and Push Code
1. Open your local terminal inside this project folder and initialize Git:
   ```bash
   git init
   ```
2. Save your current progress by staging and committing the website files:
   ```bash
   git add .
   git commit -m "feat: Initial hospital website codebase ready for Netlify"
   ```
3. Create a brand-new repository on your [GitHub Dashboard](https://github.com).
4. Connect your local folder to GitHub and push your codebase:
   ```bash
   git branch -M main
   git remote add origin https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPOSITORY_NAME.git
   git push -u origin main
   ```

### Step 2: Deploy Free on Netlify (Continuous Delivery)
1. Head over to [Netlify](https://app.netlify.com) and log in.
2. Select **Add new site** -> **Import an existing project**.
3. Authenticate with **GitHub**, and select your fresh repository (`YOUR_REPOSITORY_NAME`).
4. Netlify will read your `netlify.toml` automation profile instantly:
   * **Build Command:** `npm run build`
   * **Publish Directory:** `dist`
5. Click **Deploy site**!
6. Netlify will build your website and generate a premium live URL in less than 2 minutes. Every time you push a code change to your GitHub main branch, Netlify will redeploy your revisions automatically!

---

## 💻 Local Sandbox Dev Run
To run this clinic website on your local computer:

1. **Clone the code** or download and extract the repository zip:
   ```bash
   git clone https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPOSITORY_NAME.git
   cd YOUR_REPOSITORY_NAME
   ```
2. **Install modules**:
   ```bash
   npm install
   ```
3. **Launch dev environment**:
   ```bash
   npm run dev
   ```
4. Access the workspace inside your browser at `http://localhost:3000` or the corresponding address.
