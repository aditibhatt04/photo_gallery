# Upload to GitHub - Step by Step Guide

## Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. **Repository name:** `photo-gallery` (or `Photo-Gallery-React-Vite`)
3. **Description:** `A responsive photo gallery web app built with React, Vite, and Tailwind CSS`
4. **Visibility:** Public
5. Click **Create repository** (do NOT initialize with README)

---

## Step 2: Open Terminal in Project Directory

```bash
cd "c:\Users\Aditi Bhatt\OneDrive - Graphic Era University\Desktop\yoy\photo-gallery"
```

---

## Step 3: Initialize Git (if not already done)

```bash
git init
```

---

## Step 4: Add All Files

```bash
git add .
```

---

## Step 5: Create First Commit

```bash
git commit -m "Initial commit: Photo Gallery app with React, Vite, Tailwind CSS"
```

---

## Step 6: Add Remote Repository

Replace `YOUR_USERNAME` with your actual GitHub username:

```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/photo-gallery.git
```

---

## Step 7: Push to GitHub

```bash
git push -u origin main
```

**When prompted:** Enter your GitHub username and personal access token (or password)

---

## If You Get Authentication Error

### Using Personal Access Token (Recommended):

1. Go to https://github.com/settings/tokens
2. Click **Generate new token (classic)**
3. Give it a name: "GitHub Desktop"
4. Select scope: ✅ `repo` (Full control of private repositories)
5. Click **Generate token**
6. **Copy the token immediately** (you won't see it again)
7. When git asks for password, paste the token instead

### Or Use Git Credentials Manager:

```bash
git config --global credential.helper manager
```

Then run the push command again and sign in through the credentials popup.

---

## Step 8: Verify Upload

1. Go to your GitHub repository: `https://github.com/YOUR_USERNAME/photo-gallery`
2. You should see all project files
3. README.md should display as the repository description

---

## Add to Your README (Optional)

Add a link to your GitHub repository in your local README:

```markdown
## GitHub Repository

View the full project on GitHub: [photo-gallery](https://github.com/YOUR_USERNAME/photo-gallery)

## Live Demo

Live hosted version: [Photo Gallery App](#) (if deployed)
```

---

## Optional: Deploy Live (for easy viewing)

### Using Vercel (Easiest):

1. Go to https://vercel.com
2. Click **New Project**
3. Select "Import from GitHub"
4. Find your `photo-gallery` repository
5. Click **Deploy**
6. Your app will be live at a Vercel URL instantly

### Using GitHub Pages:

1. Go to repository **Settings**
2. Scroll to **Pages** section
3. Under "Build and deployment", select:
   - Source: **GitHub Actions**
4. Setup will auto-detect Vite and deploy

---

## Complete Commands (Copy & Paste)

```bash
cd "c:\Users\Aditi Bhatt\OneDrive - Graphic Era University\Desktop\yoy\photo-gallery"

git init
git add .
git commit -m "Initial commit: Photo Gallery app with React, Vite, Tailwind CSS"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/photo-gallery.git
git push -u origin main
```

Replace `YOUR_USERNAME` before running!

---

## Verify Files Uploaded

Your GitHub repo should have:

```
photo-gallery/
├── src/
│   ├── components/
│   │   ├── PhotoCard.jsx
│   │   └── SearchFilter.jsx
│   ├── hooks/
│   │   └── useFetchPhotos.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── public/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── README.md
├── RECORDING_SCRIPT.md
├── RECORDING_QUICK_REFERENCE.md
├── .gitignore
└── eslint.config.js
```

---

## .gitignore Check

Your `.gitignore` should already exclude:
- `node_modules/`
- `dist/`
- `.env`
- etc.

This prevents uploading large files.

---

## Future Updates

After initial upload, to push changes:

```bash
git add .
git commit -m "Description of changes"
git push
```

---

## Share Your Repository

Once uploaded, share the link:
```
https://github.com/YOUR_USERNAME/photo-gallery
```

You can include this in:
- Resume/Portfolio
- LinkedIn profile
- Assignment submission
- Job applications
