# 🚀 GitHub Setup Guide for Foodify

## Step-by-Step Instructions to Push to GitHub

### 1️⃣ Create Repository on GitHub

1. Go to [GitHub.com](https://github.com)
2. Log in to your account (create one if needed)
3. Click **"New"** or **"+"** icon → **"New repository"**
4. Fill in the details:
   - **Repository name:** `online-food-ordering-system`
   - **Description:** `Modern online food ordering platform with Tailwind CSS, JWT auth, and real-time order tracking`
   - **Visibility:** Public (for open-source) or Private (for personal)
   - **Skip** adding README, .gitignore, license (we already have them)
5. Click **"Create repository"**

---

### 2️⃣ Push Code to GitHub

Copy and paste these commands in PowerShell (in your project directory):

```powershell
cd c:\Users\praty\online-food-ordering-system

# Set your GitHub username and email
git config user.name "Your Name"
git config user.email "your.email@gmail.com"

# Add GitHub as remote
git remote add origin https://github.com/YOUR_USERNAME/online-food-ordering-system.git

# Rename branch to main (if not already)
git branch -M main

# Push code to GitHub
git push -u origin main
```

**Replace:**
- `YOUR_USERNAME` with your GitHub username
- `Your Name` with your actual name
- `your.email@gmail.com` with your GitHub email

---

### 3️⃣ Verify on GitHub

1. Go to your repository URL: `https://github.com/YOUR_USERNAME/online-food-ordering-system`
2. You should see all your files uploaded! ✅

---

## 📝 Daily Git Workflow

### Making Changes

```powershell
# 1. Check status
git status

# 2. Add files you changed
git add .

# 3. Commit with message
git commit -m "feat: Add payment gateway integration"

# 4. Push to GitHub
git push
```

---

### Feature Development (Branching)

```powershell
# Create new feature branch
git checkout -b feature/payment-integration

# Make your changes...
git add .
git commit -m "WIP: Payment integration"

# Push branch
git push -u origin feature/payment-integration

# After done, go back to main
git checkout main
git merge feature/payment-integration

# Delete old branch
git branch -d feature/payment-integration
git push origin --delete feature/payment-integration
```

---

## 🔑 Setting Up SSH (Optional but Recommended)

For passwordless pushes:

```powershell
# Generate SSH key (if you don't have one)
ssh-keygen -t ed25519 -C "your.email@gmail.com"

# Copy the public key (on Windows)
Get-Content $env:USERPROFILE\.ssh\id_ed25519.pub | Set-Clipboard

# Go to GitHub Settings → SSH and GPG keys → New SSH key
# Paste the key and save

# Update remote URL to use SSH
git remote set-url origin git@github.com:YOUR_USERNAME/online-food-ordering-system.git
```

---

## 📊 Commit Message Examples

Use these conventions for clear commit history:

```bash
# Features
git commit -m "feat: Add shopping cart functionality"
git commit -m "feat: Implement order tracking system"

# Fixes
git commit -m "fix: Add to Cart button visibility issue"
git commit -m "fix: CORS configuration for localhost"

# Documentation
git commit -m "docs: Update README with setup instructions"
git commit -m "docs: Add API documentation"

# Refactoring
git commit -m "refactor: Optimize food card rendering"
git commit -m "refactor: Extract cart logic into separate module"

# Styling
git commit -m "style: Update Tailwind CSS theme colors"
git commit -m "style: Add hover effects to buttons"

# Maintenance
git commit -m "chore: Update dependencies"
git commit -m "chore: Add .gitignore file"
```

---

## 🔄 Handling Common Scenarios

### Pull Latest Changes
```powershell
git pull origin main
```

### Undo Last Commit (Keep Changes)
```powershell
git reset --soft HEAD~1
```

### Undo Last Commit (Discard Changes)
```powershell
git reset --hard HEAD~1
```

### See All Changes
```powershell
git diff
```

### View Commit History
```powershell
git log --oneline -10
```

### Switch Between Branches
```powershell
git checkout feature/payment-integration
git switch main
```

---

## 🤝 Collaboration Tips

### Clone a Repo
```powershell
git clone https://github.com/someone/online-food-ordering-system.git
```

### Create Pull Request (After pushing branch)
1. Go to GitHub repository
2. Click **"Compare & pull request"**
3. Add title and description
4. Click **"Create pull request"**
5. After review and approval, merge to main

### Sync Fork with Upstream
```powershell
git remote add upstream https://github.com/ORIGINAL_OWNER/online-food-ordering-system.git
git fetch upstream
git merge upstream/main
```

---

## 🔒 Authentication

### Using Personal Access Token (Recommended)

If pushing via HTTPS:

1. Go to GitHub → Settings → Developer settings → Personal access tokens
2. Click "Generate new token"
3. Select scopes: `repo`, `read:user`, `user:email`
4. Copy the token
5. When pushing, use token as password

```powershell
# OR set credentials
git config --global credential.helper store
git push  # First time will ask for username and token
```

---

## 📋 Project Status & Branches

Current commits:
```
✅ c30ad1c - Add .gitignore file
✅ 0a707e6 - Initial commit: Online food ordering system with Tailwind CSS, JWT auth, and order tracking
```

Suggested future branches:
- `feature/admin-dashboard`
- `feature/payment-gateway`
- `feature/real-time-tracking`
- `feature/mobile-app`
- `bugfix/performance-optimization`

---

## ✨ Useful GitHub Features

### Create Release
```powershell
# After pushing a version
git tag -a v1.0.0 -m "Version 1.0.0 - Initial Release"
git push origin v1.0.0
```

Then on GitHub: Releases → Create release from tag

### GitHub Actions (CI/CD)
Create `.github/workflows/ci.yml` for automated tests on each push.

### GitHub Pages
Deploy frontend directly from GitHub:
1. Go to Settings → Pages
2. Select `main` branch and `/frontend` folder
3. Your site will be live at `https://username.github.io/online-food-ordering-system`

---

## 🎯 Next Steps

1. ✅ Initialize git locally (DONE)
2. ✅ Create commits (DONE)
3. ⏭️ Create GitHub repository
4. ⏭️ Push code using the commands above
5. ⏭️ Add GitHub topics (food-delivery, nodejs, mongodb, etc.)
6. ⏭️ Create a nice GitHub profile README
7. ⏭️ Set up GitHub Actions for CI/CD

---

## 📞 Need Help?

- GitHub Docs: https://docs.github.com
- Git Cheat Sheet: https://github.github.com/training-kit/downloads/github-git-cheat-sheet.pdf
- SSH Setup: https://docs.github.com/en/authentication/connecting-to-github-with-ssh

---

**Happy coding! 🚀**
