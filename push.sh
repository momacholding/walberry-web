#!/usr/bin/env bash
# Publica la web de Walberry Holding en GitHub.
# Uso:  ./push.sh git@github.com:USUARIO/walberry-web.git
set -euo pipefail
REMOTE="${1:-}"
if [ -z "$REMOTE" ]; then
  echo "Falta la URL del repositorio."
  echo "Uso: ./push.sh git@github.com:USUARIO/walberry-web.git"
  exit 1
fi
git remote remove origin 2>/dev/null || true
git remote add origin "$REMOTE"
git branch -M main
git push -u origin main
echo
echo "Empujado. Ahora en GitHub:"
echo "  Settings -> Pages -> Source: Deploy from a branch -> main / (root)"
echo "  Settings -> Pages -> Custom domain: walberryholdings.com"
echo "  DNS: A @ 185.199.108.153 .109 .110 .111  |  CNAME www USUARIO.github.io"
