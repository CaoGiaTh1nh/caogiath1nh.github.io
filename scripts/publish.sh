#!/usr/bin/env bash
# First publication from WSL. Later pushes to main deploy automatically.
set -euo pipefail
cd "$(dirname "$0")/.."

owner=CaoGiaTh1nh
repo="$owner/caogiath1nh.github.io"
export GH_HOST=github.com
if [[ $(git remote get-url --push origin) != "https://github.com/$repo.git" ]]; then
    echo "Remote origin không trỏ tới $repo." >&2
    exit 1
fi

if ! account=$(gh api user --jq .login 2>/dev/null); then
    gh auth login --hostname github.com --web --scopes workflow
    account=$(gh api user --jq .login)
fi
if [[ ${account,,} != ${owner,,} ]]; then
    echo "Đang đăng nhập bằng $account. Hãy đăng nhập bằng $owner rồi chạy lại." >&2
    exit 1
fi

if ! private=$(gh api "repos/$repo" --jq .private 2>/dev/null); then
    gh repo create "$repo" --public --homepage https://caogiath1nh.github.io
elif [[ $private != false ]]; then
    echo "Repo hiện có không công khai. Dừng để giữ nguyên quyền riêng tư." >&2
    exit 1
fi

git -c credential.helper= -c 'credential.helper=!gh auth git-credential' push -u origin main

if ! mode=$(gh api "repos/$repo/pages" --jq .build_type 2>/dev/null); then
    gh api --method POST "repos/$repo/pages" -f build_type=workflow --silent
elif [[ $mode != workflow ]]; then
    gh api --method PUT "repos/$repo/pages" -f build_type=workflow --silent
fi

echo "Theo dõi quá trình tạo và đăng trang tại https://github.com/$repo/actions"
