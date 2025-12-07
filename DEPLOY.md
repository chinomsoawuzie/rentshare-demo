# Deploy RentShare to Netlify - Quick Start

Follow these steps exactly, in order.

## Step 1: Create a GitHub Account (if needed)

1. Go to https://github.com
2. Click "Sign up"
3. Enter email, create password, choose username
4. Verify your email
5. Done ✓

## Step 2: Create a GitHub Repository

1. Log in to GitHub
2. Click the **+** icon at top right
3. Click **New repository**
4. Fill in:
   - Repository name: `rentshare-demo`
   - Description: `Rental and room-sharing listing platform`
   - Choose **Public**
5. Click **Create repository**
6. You'll see a page with commands — **keep this tab open**

## Step 3: Push Your Code to GitHub

From PowerShell in your project folder (`c:\Users\SYS 1\My Git\task-manager-app`):

Copy and paste these commands **one at a time**:

```powershell
git remote add origin https://github.com/YOUR_USERNAME/rentshare-demo.git
```

Replace `YOUR_USERNAME` with your actual GitHub username.

Then run:

```powershell
git branch -M main
```

Then run:

```powershell
git push -u origin main
```

Enter your GitHub username and password (or personal access token) when prompted.

Wait for it to complete. ✓

## Step 4: Create a Netlify Account

1. Go to https://netlify.com
2. Click **Sign up**
3. Choose **Sign up with GitHub**
4. Click **Authorize netlify**
5. Done ✓

## Step 5: Deploy to Netlify

1. Log in to Netlify (should auto-redirect after signup)
2. Click **Add new site** (top button)
3. Click **Import an existing project**
4. Click **GitHub**
5. Find and click **rentshare-demo** in the list
6. Click **Deploy site** (Netlify auto-detects all settings)
7. Wait 1-2 minutes for deployment to finish

Netlify gives you a URL like: `https://random-name-12345.netlify.app`

## Step 6: Test Your Live Site

1. Click the URL Netlify gives you
2. Verify the site works:
   - Homepage loads
   - Click "Properties for Rent"
   - Click a listing card
   - Try the contact form (it logs messages; email not active yet)

## Step 7 (Optional): Enable Email via SendGrid

**Skip this if you don't need emails.**

### 7a: Create SendGrid Account

1. Go to https://sendgrid.com
2. Click **Sign up**
3. Fill in details, verify email
4. Go to Settings → API Keys
5. Click **Create API Key**
6. Copy the key (save it somewhere safe)

### 7b: Add Email to Netlify

1. Go to your Netlify site dashboard
2. Click **Site settings**
3. Click **Build & deploy**
4. Click **Environment**
5. Click **Edit variables**
6. Click **Add a variable**

Add these three:

| Key | Value |
|-----|-------|
| `SENDGRID_API_KEY` | Paste your SendGrid API key |
| `SENDER_EMAIL` | `noreply@yoursite.com` (any email) |
| `RECEIVER_EMAIL` | Your real email (where messages go) |

7. Click **Save**
8. Netlify auto-redeploys (1-2 minutes)
9. Test the contact form on your live site — emails should arrive!

---

## Done! 🎉

Your site is now live and auto-updates every time you push code to GitHub.

**Questions?**
- Check [README.md](README.md) for feature overview
- Check Netlify dashboard → Functions to see contact form logs
- Netlify support: https://docs.netlify.com

