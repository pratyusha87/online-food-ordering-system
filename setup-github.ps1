#!/usr/bin/env powershell
# Foodify - Automated GitHub Push Script
# This script will push your entire project to GitHub

Write-Host @"
╔═══════════════════════════════════════════════════════════════╗
║     🚀 FOODIFY - AUTOMATED GITHUB DEPLOYMENT SCRIPT 🚀       ║
╚═══════════════════════════════════════════════════════════════╝
"@ -ForegroundColor Cyan

# Set project directory
$projectDir = "c:\Users\praty\online-food-ordering-system"
$githubUser = "Pratyusha87"
$repoName = "online-food-ordering-system"
$repoUrl = "https://github.com/$githubUser/$repoName.git"

Write-Host "`n📋 Checking prerequisites..." -ForegroundColor Yellow

# Check if git is installed
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "❌ Git is not installed!" -ForegroundColor Red
    exit 1
}
Write-Host "✅ Git found" -ForegroundColor Green

# Check project directory
if (-not (Test-Path $projectDir)) {
    Write-Host "❌ Project directory not found!" -ForegroundColor Red
    exit 1
}
Write-Host "✅ Project directory found" -ForegroundColor Green

# Navigate to project
cd $projectDir

# Check git repository
if (-not (Test-Path ".git")) {
    Write-Host "❌ Git repository not initialized!" -ForegroundColor Red
    exit 1
}
Write-Host "✅ Git repository found" -ForegroundColor Green

Write-Host "`n📊 Git Status:" -ForegroundColor Yellow
git status

Write-Host "`n📝 Recent Commits:" -ForegroundColor Yellow
git log --oneline -5

Write-Host "`n🔍 Checking remote URL..." -ForegroundColor Yellow
$remoteUrl = git config --get remote.origin.url
Write-Host "Current remote: $remoteUrl" -ForegroundColor Cyan

Write-Host "`n" 

# Prompt user for GitHub credentials
Write-Host "⚠️  GitHub Repository Status Check:" -ForegroundColor Yellow
Write-Host "Attempting to push to: $repoUrl`n" -ForegroundColor Cyan

Write-Host @"
IMPORTANT - Choose ONE of these options:

[A] If repository EXISTS on GitHub:
   → Just paste your Personal Access Token when prompted
   → The script will push automatically

[B] If repository DOES NOT exist yet:
   → Create it at: https://github.com/new
   → Name: $repoName
   → Then run: git push -u origin main
   → Paste Personal Access Token when prompted

To get a Personal Access Token:
   1. Go to: https://github.com/settings/tokens
   2. Click: "Generate new token (classic)"
   3. Select scopes: "repo" and "user"
   4. Generate and copy the token

"@ -ForegroundColor Magenta

$choice = Read-Host "Do you want to attempt push now? (yes/no)"

if ($choice -eq "yes" -or $choice -eq "y") {
    Write-Host "`n🚀 Attempting to push code to GitHub..." -ForegroundColor Cyan
    Write-Host "Repository URL: $repoUrl`n" -ForegroundColor Yellow
    
    # Try to push
    git push -u origin main
    
    $pushExitCode = $LASTEXITCODE
    
    if ($pushExitCode -eq 0) {
        Write-Host @"
╔═══════════════════════════════════════════════════════════════╗
║                    ✅ SUCCESS! ✅                             ║
║                                                               ║
║  Your code is now on GitHub!                                 ║
║  Visit: https://github.com/$githubUser/$repoName                  ║
║                                                               ║
║  Share this link with others to showcase your project!       ║
╚═══════════════════════════════════════════════════════════════╝
"@ -ForegroundColor Green
    } else {
        Write-Host @"
╔═══════════════════════════════════════════════════════════════╗
║                    ⚠️  PUSH FAILED ⚠️                         ║
║                                                               ║
║  If you got "Repository not found" error:                    ║
║  1. Create repo: https://github.com/new                      ║
║  2. Name: $repoName
║  3. Run again: powershell .\setup-github.ps1                 ║
║                                                               ║
║  Need Personal Access Token?                                 ║
║  → https://github.com/settings/tokens                        ║
╚═══════════════════════════════════════════════════════════════╝
"@ -ForegroundColor Yellow
    }
} else {
    Write-Host "`n📌 Manual push command:" -ForegroundColor Yellow
    Write-Host "git push -u origin main`n" -ForegroundColor Cyan
    Write-Host "Next steps:" -ForegroundColor Yellow
    Write-Host "1. Create repo: https://github.com/new" -ForegroundColor Gray
    Write-Host "2. Get token: https://github.com/settings/tokens" -ForegroundColor Gray
    Write-Host "3. Run command above" -ForegroundColor Gray
}

Write-Host "`n" -ForegroundColor Gray
