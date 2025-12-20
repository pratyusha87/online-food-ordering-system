# 📚 Complete GitHub Commands Quick Reference

## 🎯 ONE-TIME SETUP (Do this first!)

```powershell
# Navigate to project
cd c:\Users\praty\online-food-ordering-system

# Configure git (one-time only)
git config --global user.name "Your Name"
git config --global user.email "your.email@gmail.com"

# Add GitHub remote
git remote add origin https://github.com/YOUR_USERNAME/online-food-ordering-system.git

# Set main branch and push
git branch -M main
git push -u origin main
```

---

## 📝 Daily Development Commands

### Check Status
```powershell
git status
```

### Add & Commit Changes
```powershell
# Add all changes
git add .

# Commit
git commit -m "feat: Description of what you did"

# Push to GitHub
git push
```

### View History
```powershell
git log --oneline -10
git log --graph --oneline --all
```

---

## 🌿 Branch Management

### Create Feature Branch
```powershell
git checkout -b feature/my-feature
# or: git switch -c feature/my-feature
```

### Switch Branch
```powershell
git checkout main
git checkout feature/payment-integration
```

### List Branches
```powershell
git branch          # Local branches
git branch -a       # All branches (local + remote)
```

### Merge Branch
```powershell
git checkout main
git merge feature/my-feature
```

### Delete Branch
```powershell
git branch -d feature/my-feature           # Local
git push origin --delete feature/my-feature # Remote
```

---

## 🔄 Sync & Update

### Pull Latest Changes
```powershell
git pull origin main
```

### Fetch (without merging)
```powershell
git fetch origin
```

### Update Fork from Upstream
```powershell
git remote add upstream https://github.com/ORIGINAL_OWNER/repo.git
git fetch upstream
git merge upstream/main
```

---

## ↩️ Undo & Revert

### Undo Unstaged Changes
```powershell
git checkout -- filename.js
git restore filename.js
```

### Undo Staged Changes
```powershell
git reset filename.js
```

### Undo Last Commit (Keep Changes)
```powershell
git reset --soft HEAD~1
```

### Undo Last Commit (Discard Changes)
```powershell
git reset --hard HEAD~1
```

### Revert Specific Commit
```powershell
git revert COMMIT_ID
```

---

## 💾 Stash (Temporary Save)

### Save Work Temporarily
```powershell
git stash
```

### List Stashed Changes
```powershell
git stash list
```

### Restore Stashed Changes
```powershell
git stash pop      # Last stash
git stash apply 0  # Specific stash
```

### Delete Stashed Changes
```powershell
git stash drop
git stash clear    # Delete all
```

---

## 🏷️ Tags & Releases

### Create Tag
```powershell
git tag v1.0.0
git tag -a v1.0.0 -m "Version 1.0.0 Release"
```

### Push Tags
```powershell
git push origin v1.0.0      # Single tag
git push origin --tags      # All tags
```

### List Tags
```powershell
git tag
git show v1.0.0
```

---

## 📊 View Changes

### See Differences
```powershell
git diff                    # Unstaged changes
git diff --staged           # Staged changes
git diff main feature/my    # Compare branches
```

### View File History
```powershell
git log filename.js
git show COMMIT_ID:filename.js
```

### Blame (Who changed what)
```powershell
git blame filename.js
```

---

## 🤝 Collaboration

### Clone Repository
```powershell
git clone https://github.com/username/repo.git
```

### Add Collaborator Remote
```powershell
git remote add upstream https://github.com/other/repo.git
```

### Push to Multiple Remotes
```powershell
git remote -v                  # View remotes
git push origin main           # Push to main remote
git push upstream feature/fix   # Push to upstream
```

---

## 🔍 Search & Debug

### Search Commit History
```powershell
git log --grep="keyword"
git log --oneline --all --grep="fix"
```

### Find When Code was Changed
```powershell
git log -p -- filename.js
git blame filename.js
```

### Bisect (Find Breaking Commit)
```powershell
git bisect start
git bisect bad HEAD
git bisect good v1.0.0
```

---

## 🧹 Cleanup

### Remove Untracked Files
```powershell
git clean -fd
```

### Compact Repository
```powershell
git gc
```

### Remove Deleted Remote Branches
```powershell
git remote prune origin
```

---

## 🔐 Security

### View Commit Signature
```powershell
git log --show-signature
```

### Sign Commits
```powershell
git commit -S -m "Signed commit"
```

### Verify Tags
```powershell
git verify-tag v1.0.0
```

---

## 💡 Pro Tips

### Better Log View
```powershell
git log --oneline --decorate --graph --all

# Or create alias
git config --global alias.logpretty "log --oneline --decorate --graph --all"
git logpretty
```

### Auto-complete
```powershell
git config --global core.autocrlf true
```

### Ignore Mode Changes
```powershell
git config --global core.fileMode false
```

### Set Default Branch
```powershell
git config --global init.defaultBranch main
```

---

## 📋 Commit Message Template

```
<type>: <subject>

<body>

<footer>
```

**Types:**
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation
- `style:` - Code style (no logic changes)
- `refactor:` - Code refactoring
- `perf:` - Performance improvement
- `test:` - Test additions
- `chore:` - Maintenance

**Examples:**
```bash
git commit -m "feat: Add payment gateway integration"
git commit -m "fix: Resolve CORS issue on checkout"
git commit -m "docs: Update API documentation"
git commit -m "refactor: Optimize database queries"
```

---

## 🚀 GitHub-Specific Commands

### Create GitHub CLI (gh) Alias
```powershell
# Install GitHub CLI first: https://cli.github.com/

# Create PR
gh pr create --title "My PR Title" --body "Description"

# View PRs
gh pr list

# Create Release
gh release create v1.0.0 --generate-notes
```

---

## 🐛 Troubleshooting

### Merge Conflicts
```powershell
# View conflicts
git status

# Resolve manually, then:
git add .
git commit -m "Resolve merge conflicts"
```

### Detached HEAD
```powershell
git checkout main
```

### Lost Commits
```powershell
git reflog
git checkout LOST_COMMIT_ID
```

### Reset to Remote
```powershell
git fetch origin
git reset --hard origin/main
```

---

## 📞 Get Help

```powershell
git --version           # Check git version
git help <command>      # Help for specific command
git config --list       # View all settings
```

---

**Last Updated:** December 20, 2025
**Foodify Version:** 1.0.0
