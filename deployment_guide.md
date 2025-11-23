# Deployment Guide

## Vercel Deployment
This project is configured for deployment on Vercel.

1.  **Install Vercel CLI**:
    ```bash
    npm install -g vercel
    ```

2.  **Deploy**:
    Run the following command in the project root:
    ```bash
    vercel
    ```

3.  **Environment Variables**:
    You do not need to set environment variables on Vercel for this project because the Supabase keys are currently hardcoded in `script.js`.
    *Recommendation*: For production, move keys to `.env` and use a build process (like Vite or Webpack) to inject them, then set them in Vercel Project Settings.

## Netlify Deployment (Alternative)
1.  Drag and drop the project folder to Netlify Drop.
2.  Or use `netlify deploy` if CLI is installed.

## Live Demo
(Placeholder for your actual deployment URL)
`https://todolist-yourname.vercel.app`
