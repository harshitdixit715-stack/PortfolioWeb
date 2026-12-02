# Harshit Dixit — Personal Developer Portfolio

A modern, responsive personal portfolio website built with **React.js**, **Vite**, **Tailwind CSS**, and **Lucide Icons**.

## Tech Stack

- **Framework:** React 18 + Vite
- **Styling:** Tailwind CSS (dark navy/obsidian theme, glassmorphism cards, purple/blue gradient accents)
- **Icons:** `lucide-react`

## Project Structure

```text
harshit-dixit-portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Achievements.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── IconMapper.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   ├── ResumeModal.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── Skills.jsx
│   │   ├── SocialLinks.jsx
│   │   └── Toast.jsx
│   ├── data/
│   │   └── portfolioData.js
│   ├── hooks/
│   │   └── useScrollReveal.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
└── tailwind.config.js
```

## Run Locally

### 1. Prerequisites

Ensure **Node.js (v18 or higher)** and **npm** are installed on your system:

```bash
node -v
npm -v
```

If Node.js is not installed yet, download the LTS version from [nodejs.org](https://nodejs.org/) or install via winget on Windows:

```powershell
winget install OpenJS.NodeJS.LTS
```

*(Restart your terminal after installation so `node` and `npm` are available on your `PATH`.)*

### 2. Install Dependencies

Navigate into the project directory and install packages:

```bash
cd harshit-dixit-portfolio
npm install
```

### 3. Start Development Server

```bash
npm run dev
```

Open the local URL printed in the terminal (typically `http://localhost:5173`).

### 4. Build for Production

```bash
npm run build
npm run preview
```

## Customizing Placeholders

All profile details and placeholder links live in `src/data/portfolioData.js`:

1. **Social Links:** Update `url` values in `SOCIAL_LINKS` for GitHub, LinkedIn, and LeetCode.
2. **Project Repositories:** Update `githubUrl` in `PROJECTS` for each project.
3. **Profile Photo:** Place your photo in `public/profile.jpg` and set `profileImage: '/profile.jpg'` in `PERSONAL_INFO`.
4. **Resume PDF:** Place your PDF in `public/Harshit_Dixit_Resume.pdf` and set `resumeUrl: '/Harshit_Dixit_Resume.pdf'` in `PERSONAL_INFO` (until set, clicking **Download Resume** opens an interactive printable Resume Preview).
