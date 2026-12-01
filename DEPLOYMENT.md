# Deploying Kaamanti Enterprises Website to Cloudflare Pages (Free)

This project is configured for static export (`output: 'export'` in `next.config.ts`), which builds a fast, zero-server static site in the `out/` directory.

## Step 1: Set Up Free Contact Form Email Delivery (Web3Forms)

1. Go to [https://web3forms.com](https://web3forms.com).
2. Enter `kaamanti22@gmail.com` and create a free access key.
3. For local testing, create `.env.local` in the project root:
   ```env
   NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_access_key_here
   ```

## Step 2: Push Code to GitHub

1. Create a new repository on GitHub (e.g., `kaamanti-enterprises`).
2. From the project folder (`kaamanti-enterprises/`), run:
   ```bash
   git init
   git add .
   git commit -m "Initial Kaamanti Enterprises website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/kaamanti-enterprises.git
   git push -u origin main
   ```

## Step 3: Deploy on Cloudflare Workers (Static Assets) or Pages (Free)

### Option A: Cloudflare Workers (Static Assets — uses `wrangler.jsonc`)

1. Sign in to [https://dash.cloudflare.com](https://dash.cloudflare.com) and go to **Workers & Pages** -> **Create application** -> **Import a repository**.
2. Select your `kaamantienterprises` GitHub repository.
3. Under **Build configuration**, set:
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
4. Under **Variables and secrets / Build environment variables**, add:
   - `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` = your Web3Forms key
   - `NODE_VERSION` = `20`
5. Click **Save and Deploy**.

*(Ensure the project name in Cloudflare matches `"name": "kaamantienterprises"` in `wrangler.jsonc`.)*

### Option B: Cloudflare Pages

1. Sign in to [https://dash.cloudflare.com](https://dash.cloudflare.com) and go to **Workers & Pages** -> **Create** -> **Pages** -> **Connect to Git**.
2. Select your `kaamantienterprises` GitHub repository.
3. Configure the build settings:
   - **Framework preset:** `Next.js (Static HTML Export)` (or `None`)
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
4. Under **Environment variables (Production & Preview)**, add:
   - `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` = your Web3Forms key
   - `NODE_VERSION` = `20`
5. Click **Save and Deploy**.

Your site will go live on a free `*.pages.dev` URL with automatic HTTPS. You can also connect your custom domain under **Custom domains** in Cloudflare Pages at no hosting cost.
