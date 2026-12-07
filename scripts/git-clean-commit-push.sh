#!/usr/bin/env bash
set -euo pipefail

COMMIT_MSG="${1:-Update HTS Navigator}"

if ! REPO_ROOT="$(git rev-parse --show-toplevel 2>/dev/null)"; then
  echo "ERROR: Run this script from a Git checkout."
  exit 1
fi
cd "$REPO_ROOT"

echo "Current branch:"
BRANCH="$(git branch --show-current)"
echo "$BRANCH"

if [ -z "$BRANCH" ]; then
  echo "ERROR: Detached HEAD. Checkout a real branch first."
  exit 1
fi

echo "Cleaning Python/cache artifacts..."
find . -type d \( -name "__pycache__" -o -name ".pytest_cache" -o -name ".mypy_cache" -o -name ".ruff_cache" \) -prune -exec rm -rf {} +
find . -type f \( -name "*.pyc" -o -name "*.pyo" \) -delete

echo "Checking status..."
git status --short

echo "Staging changes..."
git add -A

if git diff --cached --quiet; then
  echo "No staged changes to commit."
  exit 0
fi

echo "Committing..."
git commit -m "$COMMIT_MSG"

echo "Integrating the latest origin/$BRANCH..."
if ! git pull --rebase origin "$BRANCH"; then
  echo "ERROR: Rebase stopped on a conflict. Resolve the conflicts, run 'git rebase --continue', then push origin/$BRANCH."
  exit 1
fi

echo "Pushing to origin/$BRANCH..."
git push origin "$BRANCH"

echo "Done."

