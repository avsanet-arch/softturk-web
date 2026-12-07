#!/bin/sh
# Yardım videolarını (MP4) GitHub'daki "portisoft-videolar" sürümünden sunucuya indirir.
# Videolar site paketine konmaz (büyük); bir kez indirilir, yalnız değişen / eksik olan yeniden iner.
# Kullanım:  sh ~/portisoft-web-kod/deploy/videolar.sh
set -e
HEDEF="${SITE_KLASORU:-$HOME/portisoft-site}/veri/video"
API="https://api.github.com/repos/avsanet-arch/softturk-web/releases/tags/portisoft-videolar"
TOKEN=$(cat "${GITHUB_TOKEN_FILE:-$HOME/.github-token}")
mkdir -p "$HEDEF"
LISTE=$(curl -fsSL -H "Authorization: Bearer $TOKEN" "$API" | tr ',' '\n' | grep -E '"(url|name|size)"' | grep -v '/releases/[0-9]' )
# Her varlık için: url, name, size (bu sırayla gelir)
echo "$LISTE" | sed 's/^ *"\([a-z]*\)": *"\{0,1\}\([^"]*\)"\{0,1\}.*/\1 \2/' | awk '
  $1=="url" && $2 ~ /releases\/assets/ {u=$2}
  $1=="name" && u!="" {n=$2}
  $1=="size" && n!="" {print u, n, $2; u=""; n=""}' | while read U AD BOYUT; do
  case "$AD" in *.mp4|*.jpg|*.webm) ;; *) continue ;; esac
  if [ -f "$HEDEF/$AD" ] && [ "$(wc -c < "$HEDEF/$AD" | tr -d ' ')" = "$BOYUT" ]; then echo "  var: $AD"; continue; fi
  echo "  indiriliyor: $AD"
  LOC=$(curl -fsS -o /dev/null -w '%{redirect_url}' -H "Authorization: Bearer $TOKEN" -H "Accept: application/octet-stream" "$U")
  curl -fsSL -o "$HEDEF/$AD.tmp" "$LOC" && mv "$HEDEF/$AD.tmp" "$HEDEF/$AD"
done
echo "Videolar: $HEDEF ($(ls "$HEDEF" | wc -l) dosya)"
