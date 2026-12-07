# portisoft.com'u Portisoft VPS'ine kurma

Tanıtım sitesi, programla (otel.portisoft.com) aynı VPS'te ama ayrı kullanıcı ve klasörde çalışır.
Program kurulumu (otel-yazilimi › deploy/vps/kur.sh) önce yapılmış olmalı: Node, nginx ve certbot oradan gelir.

| | Program | Tanıtım sitesi |
|---|---|---|
| Adres | otel.portisoft.com | www.portisoft.com (portisoft.com → www) |
| Kullanıcı | portisoft | portiweb |
| Servis | portisoft (:3000) | portisoft-web (:3001) |
| Klasör | /home/portisoft/app | /home/portiweb/portisoft-site |

## 1. DNS

Alan adının DNS'ini yöneten yerde (Squarespace › Domains › portisoft.com › DNS):

| Tür | Ad | Değer |
|---|---|---|
| A | @ | 104.247.166.219 |
| A | www | 104.247.166.219 |
| AAAA | @ | 2a06:41c0:1:1::d0ae:af10 (isteğe bağlı) |
| AAAA | www | 2a06:41c0:1:1::d0ae:af10 (isteğe bağlı) |

`www` için eski bir CNAME varsa silin. E-posta (MX/SPF/DKIM) kayıtlarına dokunmayın.
Kontrol: `getent hosts portisoft.com www.portisoft.com` sunucunun IP'sini göstermeli.

## 2. Kurulum (root olarak, SSH)

```bash
read -r -s -p "GitHub anahtarı: " GT; echo; export GT
curl -fsSL -H "Authorization: Bearer $GT" -H "Accept: application/vnd.github.raw" \
  https://api.github.com/repos/avsanet-arch/softturk-web/contents/deploy/vps/kur.sh -o /root/site-kur.sh
bash /root/site-kur.sh
```

Anahtar ekranda görünmez, sohbete yazılmaz. Programın anahtarı bu depoyu da okuyabiliyorsa betik onu kendisi kullanır.
DNS henüz yayılmadıysa betik SSL adımını atlar ve sonra çalıştırılacak `certbot` komutunu yazar.

## 3. Yönetim şifresi

```bash
sudo -u portiweb -H bash -c 'cd ~/portisoft-site && node scripts/sifre.mjs'
```

Sonra https://www.portisoft.com/yonetim adresinden girilir.

## 4. Videolar (bir kez, sonra yeni video eklenince)

```bash
sudo -u portiweb -H sh /home/portiweb/portisoft-web-kod/deploy/videolar.sh
```

## Güncelleme

GitHub'a her gönderimde site otomatik derlenir. Sunucuya almak için:

```bash
sudo -u portiweb -H bash -c 'cd ~/portisoft-web-kod && git pull -q; sh deploy/guncelle.sh'
```

`git pull` için anahtar gerekirse: `git -c http.extraHeader="Authorization: Basic $(printf 'x-access-token:%s' "$(cat ~/.github-token)" | base64 -w0)" pull`.

## Sorun giderme

- Durum: `systemctl status portisoft-web`
- Son kayıtlar: `journalctl -u portisoft-web -n 80` ve `/home/portiweb/portisoft-site/portisoft.log`
- nginx: `nginx -t && systemctl reload nginx`
- Veriler (yazılar, talepler, fiyatlar, şifre): `/home/portiweb/portisoft-site/veri`. Her gece 03:15 `/home/portiweb/yedek` klasörüne yedeklenir (30 gün).
