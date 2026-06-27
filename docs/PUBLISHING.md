# Publishing Guide

A step-by-step guide to publishing your Memory Game to the web and Google Play Store. Each step explains **why** it's needed so you learn the process, not just the commands.

---

## Step 1 — Version Control with Git & GitHub

### Why?
Version control tracks every change you make to your code. Think of it like a "save game" system for your project — you can go back to any previous save if something breaks. GitHub stores your code online so it's backed up, accessible from anywhere, and visible to others. It also enables free web hosting (GitHub Pages) and is required by many build services.

---

### Step 1.1 — Install Git

Git may already be installed on your PC. Open a terminal and check:

```bash
git --version
```

If you see a version number (e.g., `git version 2.45.0`), you're good — skip to Step 1.2.

If not, install Git:
1. Go to https://git-scm.com/download/win
2. Download the installer and run it
3. Use all the default options during installation (just click Next)
4. Close and reopen your terminal, then run `git --version` again to confirm

---

### Step 1.2 — Configure Git (One-Time Setup)

Git needs to know who you are. This name and email are attached to every change you make. Run these two commands, replacing with your own info:

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

**Why?** Every commit (saved change) records who made it. If you ever work with others, this is how they know which changes are yours.

---

### Step 1.3 — Initialize Git in Your Project

Open a terminal and navigate to your project folder:

```bash
cd "c:\Users\sebas\OneDrive\Documents\VS Code Project\Project 4 - Kids Mobile Game\kids-memory-game"
```

Now initialize Git:

```bash
git init
```

**What this does:** Creates a hidden `.git` folder inside your project. This is where Git stores the entire history of your code. You'll never need to open this folder — Git manages it for you.

---

### Step 1.4 — Understand .gitignore

Before saving anything, check that your project has a `.gitignore` file. Expo created one for you. It tells Git to skip files that shouldn't be tracked:

```
node_modules/     ← thousands of library files (anyone can re-download with npm install)
.expo/            ← temporary Expo cache files
dist/             ← generated build output
*.log             ← log files
```

**Why?** The `node_modules` folder alone can be 200MB+. It would make your repository huge and slow. Since anyone can regenerate it by running `npm install`, there's no reason to store it.

---

### Step 1.5 — Stage Your Files

"Staging" means selecting which files to include in your next save point. To stage everything (except what's in `.gitignore`):

```bash
git add .
```

The `.` means "all files in the current folder." To check what's staged:

```bash
git status
```

You should see a list of green filenames — these are the files that will be saved. If you see `node_modules` in the list, your `.gitignore` isn't working (ask for help!).

**Tip:** You can also stage specific files instead of everything:
```bash
git add App.js
git add components/Card.js
```

---

### Step 1.6 — Make Your First Commit

A "commit" is a saved snapshot of your code at a point in time. Each commit has a message describing what changed:

```bash
git commit -m "Initial commit: complete memory game with 6 phases"
```

**What this does:** Saves the current state of all staged files with a message. You can always come back to this exact state later.

To verify it worked:

```bash
git log --oneline
```

You should see something like:
```
a1b2c3d Initial commit: complete memory game with 6 phases
```

The random letters/numbers (a1b2c3d) are a unique ID for this commit.

---

### Step 1.7 — Create a GitHub Account

1. Go to https://github.com
2. Click **Sign up**
3. Enter a username, your email address, and a password
4. Complete the verification steps
5. Choose the **Free** plan (it includes everything you need)

---

### Step 1.8 — Create a Repository on GitHub

A "repository" (or "repo") is where your project lives on GitHub.

1. After logging in, click the **+** icon in the top-right corner → **New repository**
2. Fill in:
   - **Repository name:** `kids-memory-game`
   - **Description:** `A fun memory card matching game for kids, built with React Native and Expo`
   - **Visibility:** Public (so you can use free GitHub Pages hosting)
   - **DO NOT** check "Add a README file" (you already have one)
3. Click **Create repository**

GitHub will show you a page with setup instructions. You'll use the commands in the next step.

---

### Step 1.9 — Connect Your Local Project to GitHub

Back in your terminal, link your local project to the GitHub repo. Replace `YOUR_USERNAME` with your actual GitHub username:

```bash
git remote add origin https://github.com/YOUR_USERNAME/kids-memory-game.git
```

**What this does:** Tells Git where to upload your code. `origin` is the nickname for this remote location.

---

### Step 1.10 — Push Your Code to GitHub

```bash
git branch -M main
git push -u origin main
```

**What these commands do:**
- `git branch -M main` — Renames your default branch to "main" (the modern standard)
- `git push -u origin main` — Uploads your code to GitHub. The `-u` flag means "remember this connection" so future pushes only need `git push`

**Authentication:** The first time you push, Git will ask you to log in. A browser window may open asking you to authorize Git. Click **Authorize** and follow the prompts.

If you're asked for a password in the terminal instead, you'll need a **Personal Access Token** (GitHub no longer accepts passwords):
1. Go to https://github.com/settings/tokens
2. Click **Generate new token (classic)**
3. Give it a name like "My PC"
4. Check the **repo** scope
5. Click **Generate token**
6. Copy the token and paste it as your password in the terminal

---

### Step 1.11 — Verify It Worked

1. Go to `https://github.com/YOUR_USERNAME/kids-memory-game` in your browser
2. You should see all your project files listed
3. Your README.md should display nicely at the bottom of the page

**Congratulations!** Your code is now backed up on GitHub and ready for deployment.

---

### Making Future Changes

Whenever you change your code and want to save + upload:

```bash
git add .
git status                  # check what's staged
git commit -m "Add new dinosaur theme"
git push
```

This three-step cycle (add → commit → push) is the core of working with Git. You'll do it every time you make changes you want to keep.

---

## Step 2 — Deploy to the Web (GitHub Pages — Free)

### Why?
GitHub Pages hosts static websites for free directly from your repository. Since Expo can export your app as a plain HTML/CSS/JS website, you can publish it without paying for a server.

### How

**Export your app as a static website:**

```bash
npx expo export --platform web
```

This creates a `dist/` folder containing your entire game as a website.

**Deploy with GitHub Pages:**

Option A — Manual:
1. Create a branch called `gh-pages`
2. Copy the contents of `dist/` into it
3. Push to GitHub
4. In your repo Settings → Pages → select `gh-pages` branch → Save

Option B — Automated (recommended):

### What is GitHub Actions?
GitHub Actions is a free automation service built into GitHub. You write a recipe (called a "workflow") that tells GitHub: "every time I push code, do these steps automatically." It's like having a helper that builds and deploys your app for you — you just push code, and the rest happens on its own.

### Step 2.1 — Set the Base Path in `app.json`

GitHub Pages serves your site from a subdirectory (e.g., `/kids-memory-game/`), not the root. Without this setting, the app would look for files at the wrong path.

Add `experiments.baseUrl` to your `app.json`:

```json
{
  "expo": {
    ...
    "experiments": {
      "baseUrl": "/kids-memory-game"
    }
  }
}
```

### Step 2.2 — Create the Workflow File

The workflow file lives at `.github/workflows/deploy.yml` in your project. The folder structure matters — GitHub looks for this exact path.

The file has already been created for you. Here's what each part does:

```yaml
name: Deploy to GitHub Pages       # Name shown in the Actions tab

on:                                 # TRIGGER: when does this run?
  push:
    branches: [main]               # → every time you push to "main"

permissions:                        # PERMISSIONS: what can this workflow do?
  contents: read                   # → read your code
  pages: write                     # → publish to GitHub Pages
  id-token: write                  # → prove identity for deployment

jobs:
  build-and-deploy:                # JOB: a set of steps that run in order
    runs-on: ubuntu-latest         # → runs on a Linux computer in the cloud

    steps:
      - Checkout code              # Download your code from GitHub
      - Setup Node.js              # Install Node.js (like on your PC)
      - Install dependencies       # Run "npm install"
      - Build web app              # Run "npx expo export --platform web"
      - Setup Pages                # Prepare for GitHub Pages
      - Upload artifact            # Package the dist/ folder
      - Deploy to GitHub Pages     # Publish the site
```

### Step 2.3 — Enable GitHub Pages in Your Repository

Before the workflow can deploy, you need to tell GitHub to use Actions as the source for Pages:

1. Go to your repository on GitHub: `https://github.com/YOUR_USERNAME/kids-memory-game`
2. Click **Settings** (tab at the top, near "Insights")
3. In the left sidebar, click **Pages**
4. Under **Source**, select **GitHub Actions** from the dropdown
5. Click **Save** (if prompted)

### Step 2.4 — Commit and Push to Trigger Deployment

Stage and push all the new files:

```bash
git add .
git commit -m "Add GitHub Actions workflow for automated deployment"
git push
```

This push to `main` will automatically trigger the workflow.

### Step 2.5 — Watch the Deployment

1. Go to your repository on GitHub
2. Click the **Actions** tab (near the top, between "Pull requests" and "Projects")
3. You should see a workflow run in progress with an orange dot
4. Click on it to watch the steps execute in real-time
5. When all steps show green checkmarks, your site is deployed!

If a step fails (red X), click on it to see the error message. Common issues:
- **"Pages not enabled"** → go back to Step 2.3 and make sure Source is set to "GitHub Actions"
- **Build errors** → check that the app runs locally with `npx expo start --web` first

### Step 2.6 — Visit Your Live Game!

Once the workflow finishes, your game is live at:

```
https://YOUR_USERNAME.github.io/kids-memory-game
```

Share this URL with friends and family — anyone can play your game in their browser! No app install needed.

### Making Updates
From now on, every time you `git push` to main, GitHub will automatically rebuild and redeploy your game. Change a theme, fix a bug, add a feature — push and it's live within a couple of minutes.

---

## Step 3 — Prepare for Google Play Store

### Why Does It Cost $25?
Google charges a one-time $25 fee to register as a developer. This discourages spam apps and establishes your identity as a publisher. Unlike Apple ($99/year), this is a one-time payment.

### Create a Developer Account
1. Go to https://play.google.com/console
2. Sign in with a Google account
3. Pay the $25 registration fee
4. Fill in your developer profile (name, email, phone)

### Configure app.json
Your `app.json` needs additional fields for Android. Update it:

```json
{
  "expo": {
    "name": "Kids Memory Game",
    "slug": "kids-memory-game",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "android": {
      "package": "com.yourname.kidmemorygame",
      "versionCode": 1,
      "adaptiveIcon": {
        "foregroundImage": "./assets/android-icon-foreground.png",
        "backgroundImage": "./assets/android-icon-background.png",
        "backgroundColor": "#E6F4FE"
      }
    }
  }
}
```

Key fields explained:
- **`android.package`**: A unique identifier for your app (like a website domain in reverse). Once published, this can never change.
- **`versionCode`**: An integer that must increase with every update you upload. Google uses this to know which version is newer.
- **`version`**: The human-readable version number (e.g., "1.0.0") that users see on the store.

---

## Step 4 — Build the Android App with EAS

### Why?
Your game is written in JavaScript, but Android phones run apps packaged as APK or AAB (Android App Bundle) files. Expo Application Services (EAS) compiles your JavaScript code into a native Android app in the cloud — you don't need Android Studio installed.

### How

```bash
# Install EAS CLI globally
npm install -g eas-cli

# Log in to your Expo account (create one at https://expo.dev if needed)
eas login

# Initialize EAS in your project
eas init

# Build for Android (this runs in the cloud and takes ~10 minutes)
eas build --platform android --profile production
```

When the build finishes, you'll get a download link for your `.aab` file. Save this — you'll upload it to the Play Store.

### First Build Notes
- EAS will ask you to create a keystore (signing key). Say **yes** and let EAS manage it. This key proves you are the app's author — if you lose it, you can never update your app.
- The first build takes longer because it sets everything up.

---

## Step 5 — Create Your Play Store Listing

### Why?
The store listing is what users see before downloading. Google requires specific information to approve your app.

### Required Information

| Field | What to Write |
|-------|---------------|
| App name | Kids Memory Game |
| Short description | A fun emoji memory matching game for kids! |
| Full description | Test your memory with this colorful card matching game! Choose from 4 emoji themes (Animals, Food, Space, Sports) and 3 difficulty levels. Track your best scores and challenge your friends! |
| Category | Games → Casual |
| Content rating | Complete the questionnaire → result: "Everyone" |
| Target audience | General (not "children" — that triggers stricter review) |

### Screenshots
You need at least 2 screenshots. Take them from your browser:
1. Open the game in Chrome
2. Press F12 → click the phone icon (device toolbar) → select a phone size
3. Take screenshots of: Title screen, Game board, Win screen

### Privacy Policy (Required)
Google requires every app to have a privacy policy, even if you collect nothing. Create a simple page and host it on GitHub Pages.

Create a file `privacy-policy.html` in your repo:

```html
<!DOCTYPE html>
<html>
<head><title>Privacy Policy - Kids Memory Game</title></head>
<body>
  <h1>Privacy Policy</h1>
  <p>Last updated: [DATE]</p>
  <p>Kids Memory Game does not collect, store, or transmit any personal data.
     All game data (high scores and player names) is stored locally on your
     device and is never sent to any server.</p>
  <p>This app contains no ads, no analytics, and no third-party services.</p>
  <p>Contact: [YOUR EMAIL]</p>
</body>
</html>
```

Host it at: `https://YOUR_USERNAME.github.io/kids-memory-game/privacy-policy.html`

---

## Step 6 — Submit for Review

### Why?
Google reviews every app to check for malware, policy violations, and misleading content. This protects users and maintains store quality.

### How

1. Go to https://play.google.com/console
2. Select your app → **Production** → **Create new release**
3. Upload the `.aab` file from Step 4
4. Fill in release notes (e.g., "Initial release of Kids Memory Game")
5. Complete all sections in the left sidebar (store listing, content rating, pricing)
6. Set pricing to **Free**
7. Click **Submit for review**

### What Google Checks
- **Malware scan**: automated check of your app bundle
- **Policy compliance**: does your listing match what the app does?
- **Content rating accuracy**: does the game match your declared rating?
- **Privacy policy**: is there a valid, accessible privacy policy URL?

### Timeline
- Review typically takes **1–7 days**
- You'll receive an email when approved (or if changes are needed)
- Once approved, the app appears on the Play Store within a few hours

---

## Summary Checklist

- [ ] Git initialized and code pushed to GitHub
- [ ] Web version deployed to GitHub Pages
- [ ] Google Play Developer account created ($25)
- [ ] `app.json` configured with Android package name
- [ ] EAS build completed (`.aab` downloaded)
- [ ] Play Store listing filled in (name, description, screenshots)
- [ ] Privacy policy hosted and linked
- [ ] Content rating questionnaire completed
- [ ] App submitted for review
