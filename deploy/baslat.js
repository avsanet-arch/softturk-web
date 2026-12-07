// cPanel "Application startup file": siteyi başlatır, başlama / çökme / kapatılma olaylarını portisoft.log'a yazar.
// (Bu sunucudaki Node yükleyicisi cPanel'deki log dosyası ayarını kullanmıyor.)
const fs = require("fs"), dosya = __dirname + "/portisoft.log";
const yaz = (s) => { try { fs.appendFileSync(dosya, new Date().toISOString() + " " + s + "\n"); } catch {} };
for (const k of ["log", "info", "warn", "error"]) { const o = console[k]; console[k] = (...a) => { yaz(k + ": " + a.map(String).join(" ")); o(...a); }; }
process.on("uncaughtException", (e) => { yaz("CÖKME: " + ((e && e.stack) || e)); process.exit(1); });
process.on("unhandledRejection", (e) => yaz("REJECTION: " + ((e && e.stack) || e)));
for (const s of ["SIGTERM", "SIGINT", "SIGHUP"]) process.on(s, () => { yaz("sinyal " + s + " (dışarıdan kapatıldı)"); process.exit(0); });
process.on("exit", (c) => yaz("çıkış kodu " + c));
yaz("başladı, NODE_OPTIONS=" + process.env.NODE_OPTIONS);
require("./server.js");
