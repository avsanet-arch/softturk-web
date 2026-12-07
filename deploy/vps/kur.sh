#!/bin/bash
# Portisoft tanıtım sitesini (portisoft.com) Portisoft VPS'ine kurar.
# Programın (otel.portisoft.com, kullanıcı "portisoft", port 3000) yanına AYRI kullanıcı ve klasörle kurulur:
#   kullanıcı  : portiweb
#   site       : /home/portiweb/portisoft-site   (veri/ klasörü: yazılar, talepler, videolar, şifre)
#   kod        : /home/portiweb/portisoft-web-kod
#   servis     : systemd "portisoft-web", 127.0.0.1:3001
#   nginx      : portisoft.com + www.portisoft.com  (portisoft.com -> https://www.portisoft.com 301)
#
# Kullanım (root olarak, bkz. deploy/vps/VPS-KURULUM.md):
#   bash site-kur.sh
# GitHub anahtarı GT ortam değişkeniyle gelir; yoksa programın anahtarı (/home/portisoft/.github-token) denenir, o da olmazsa sorulur.
set -e
ALAN="${ALAN:-portisoft.com}"
EPOSTA="${EPOSTA:-destek@portisoft.com}"
KUL=portiweb
EV=/home/$KUL
PORT="${PORT_SITE:-3001}"
DEPO=avsanet-arch/softturk-web

[ "$(id -u)" = 0 ] || { echo "Bu betik root olarak çalışmalı."; exit 1; }

echo "== 1/7 Gerekli paketler"
NODE=$(command -v node || true)
if [ -z "$NODE" ] || [ "$(node -v | sed 's/v\([0-9]*\).*/\1/')" -lt 20 ]; then
  echo "Node 20+ yok; önce program kurulumu (otel-yazilimi deploy/vps/kur.sh) yapılmalı."; exit 1
fi
command -v nginx >/dev/null || apt-get install -y nginx
command -v certbot >/dev/null || apt-get install -y certbot python3-certbot-nginx
command -v git >/dev/null || apt-get install -y git
echo "   Node: $NODE ($(node -v))"

echo "== 2/7 Kullanıcı: $KUL"
id $KUL >/dev/null 2>&1 || useradd -m -s /bin/bash $KUL
chmod 750 $EV

echo "== 3/7 GitHub anahtarı"
dene() { curl -fsS -o /dev/null -H "Authorization: Bearer $1" "https://api.github.com/repos/$DEPO"; }
if [ -z "$GT" ] && [ -s /home/portisoft/.github-token ] && dene "$(cat /home/portisoft/.github-token)"; then
  GT=$(cat /home/portisoft/.github-token); echo "   Programın anahtarı bu depoyu da okuyabiliyor, o kullanıldı."
fi
while [ -z "$GT" ] || ! dene "$GT"; do
  [ -n "$GT" ] && echo "   Bu anahtar $DEPO deposunu okuyamıyor."
  read -r -s -p "   GitHub anahtarı (ekranda görünmez): " GT; echo
done
umask 077
printf '%s' "$GT" > $EV/.github-token
chown $KUL: $EV/.github-token; chmod 600 $EV/.github-token
umask 022

echo "== 4/7 Kod"
B64=$(printf 'x-access-token:%s' "$GT" | base64 -w0)
if [ -d $EV/portisoft-web-kod/.git ]; then
  sudo -u $KUL git -C $EV/portisoft-web-kod -c http.extraHeader="Authorization: Basic $B64" pull -q
else
  sudo -u $KUL git -c http.extraHeader="Authorization: Basic $B64" clone -q https://github.com/$DEPO.git $EV/portisoft-web-kod
fi

echo "== 5/7 Servis + hazır derleme: portisoft-web (127.0.0.1:$PORT)"
cat > /etc/systemd/system/portisoft-web.service <<UNIT
[Unit]
Description=Portisoft tanitim sitesi (portisoft.com)
After=network.target

[Service]
User=$KUL
WorkingDirectory=$EV/portisoft-site
Environment=NODE_ENV=production
Environment=PORT=$PORT
Environment=HOSTNAME=127.0.0.1
Environment=SITE_URL=https://www.$ALAN
Environment=NODE_OPTIONS=--max-old-space-size=384
Environment=MALLOC_ARENA_MAX=2
EnvironmentFile=-$EV/portisoft-site/.env
ExecStart=$NODE baslat.js
Restart=always
RestartSec=3
MemoryMax=700M

[Install]
WantedBy=multi-user.target
UNIT
# guncelle.sh siteyi şifresiz yeniden başlatabilsin
echo "$KUL ALL=(root) NOPASSWD: /usr/bin/systemctl restart portisoft-web, /bin/systemctl restart portisoft-web" > /etc/sudoers.d/portisoft-web
chmod 440 /etc/sudoers.d/portisoft-web
systemctl daemon-reload
systemctl enable portisoft-web
sudo -u $KUL -H sh $EV/portisoft-web-kod/deploy/guncelle.sh   # indirir, yerleştirir, servisi başlatır
sleep 3
curl -fsS -o /dev/null -w "   Yerel deneme: HTTP %{http_code}\n" http://127.0.0.1:$PORT/ || echo "   Uyarı: site yerelde cevap vermedi (journalctl -u portisoft-web -n 50)"

echo "== 6/7 nginx: $ALAN + www.$ALAN"
cat > /etc/nginx/sites-available/portisoft-web <<NGX
server {
    listen 80;
    listen [::]:80;
    server_name $ALAN www.$ALAN;
    client_max_body_size 25m;

    location / {
        if (\$host = $ALAN) { return 301 https://www.$ALAN\$request_uri; }
        proxy_pass http://127.0.0.1:$PORT;
        proxy_http_version 1.1;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_read_timeout 120s;
    }
}
NGX
ln -sf /etc/nginx/sites-available/portisoft-web /etc/nginx/sites-enabled/portisoft-web
nginx -t
systemctl reload nginx

echo "== 7/7 SSL (Let's Encrypt)"
IP=$(curl -fsS -4 https://api.ipify.org 2>/dev/null || hostname -I | awk '{print $1}')
A1=$(getent ahostsv4 $ALAN | awk 'NR==1{print $1}'); A2=$(getent ahostsv4 www.$ALAN | awk 'NR==1{print $1}')
if [ "$A1" = "$IP" ] && [ "$A2" = "$IP" ]; then
  certbot --nginx --non-interactive --agree-tos -m "$EPOSTA" -d $ALAN -d www.$ALAN --redirect
  echo "   SSL tamam."
else
  echo "   DNS henüz bu sunucuyu göstermiyor ($ALAN=$A1, www=$A2, sunucu=$IP)."
  echo "   DNS yayılınca şunu çalıştırın:"
  echo "   certbot --nginx -m $EPOSTA -d $ALAN -d www.$ALAN --redirect"
fi

# Günlük veri yedeği (yazılar, talepler, ayarlar, şifre; videolar hariç), 30 gün saklanır
mkdir -p $EV/yedek; chown $KUL: $EV/yedek
echo "15 3 * * * tar czf \$HOME/yedek/veri-\$(date +\%F).tgz --exclude=video -C \$HOME/portisoft-site veri && find \$HOME/yedek -name 'veri-*.tgz' -mtime +30 -delete" | crontab -u $KUL -
echo "   Günlük veri yedeği: $EV/yedek (03:15)"

echo
if [ ! -s $EV/portisoft-site/veri/yonetici.json ]; then
  echo "Son adım, yönetim şifresi (www.$ALAN/yonetim):"
  echo "   sudo -u $KUL -H bash -c 'cd ~/portisoft-site && node scripts/sifre.mjs'"
fi
echo "Kurulum bitti."
