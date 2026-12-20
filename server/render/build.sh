#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

npm --prefix ../client ci --include=dev --ignore-scripts --no-audit
npm --prefix ../client run build
npm --prefix ../client test

python -m pip install -r requirements.txt
python -m pip check
python manage.py check
python manage.py collectstatic --no-input
