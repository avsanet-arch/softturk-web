import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { MAKALELER } from "../src/lib/makaleler.ts";
import { yazilariBirlestir } from "../src/lib/yazi-birlestir.ts";

const varsayilan = readFileSync("src/lib/varsayilan.ts", "utf8");
const anlatim = JSON.parse(readFileSync("src/lib/video-anlatim.json", "utf8"));
const urun = readFileSync("src/lib/urun.ts", "utf8");

test("makale adresleri benzersiz, özetler arama sonucuna sığar", () => {
  assert.equal(new Set(MAKALELER.map((y) => y.slug)).size, MAKALELER.length);
  for (const y of MAKALELER) {
    assert.match(y.slug, /^[a-z0-9-]+$/);
    assert.ok(y.ozet.length >= 110 && y.ozet.length <= 170, `${y.slug}: özet ${y.ozet.length} karakter`);
    assert.ok(existsSync(`public${y.resim}`), `${y.slug}: kapak yok`);
  }
});

test("makalelerdeki site içi bağlantılar ve videolar var olan sayfalara gider", () => {
  for (const y of MAKALELER) {
    for (const v of y.videolar ?? []) assert.ok(anlatim[v], `${y.slug}: video yok ${v}`);
    for (const [, yol] of y.icerik.matchAll(/\]\((\/[^)\s]*)\)/g)) {
      const [, bolum, alt] = yol.split("/");
      const var_ =
        bolum === "blog" ? MAKALELER.some((x) => x.slug === alt) || varsayilan.includes(`slug: "${alt}"`)
        : bolum === "egitim-videolari" && alt ? !!anlatim[alt]
        : bolum === "cozumler" ? urun.includes(`slug: "${alt}"`)
        : existsSync(`src/app/(site)/${bolum}/page.tsx`);
      assert.ok(var_, `${y.slug}: kırık bağlantı ${yol}`);
    }
  }
});

test("panelde aynı yazı varsa paneldeki geçerlidir", () => {
  const kod = [{ id: "a", slug: "a", b: "kod" }, { id: "b", slug: "b", b: "kod" }, { id: "c", slug: "c", b: "kod" }];
  const son = yazilariBirlestir([{ id: "a", slug: "yeni-adres", b: "panel" }, { id: "x", slug: "b", b: "panel" }], kod);
  assert.deepEqual(son.map((y) => [y.id, y.b]), [["a", "panel"], ["x", "panel"], ["c", "kod"]]);
});
