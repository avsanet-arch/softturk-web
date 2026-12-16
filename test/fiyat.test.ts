import { test } from "node:test";
import assert from "node:assert/strict";
import { sayiOku, indirimYuzdesi, bedavaAy, paraBirimi } from "../src/lib/fiyat.ts";

test("sayiOku Türkçe yazımı anlar", () => {
  assert.equal(sayiOku("1.250 ₺"), 1250);
  assert.equal(sayiOku("900 ₺ / ay"), 900);
  assert.equal(sayiOku("1.250,50 TL"), 1250.5);
  assert.equal(sayiOku("20 €"), 20);
  assert.equal(sayiOku("Fiyat sorunuz"), null);
  assert.equal(sayiOku(""), null);
});

test("indirim ve bedava ay", () => {
  assert.equal(indirimYuzdesi("1.500 ₺", "900 ₺"), 40);
  assert.equal(indirimYuzdesi("900 ₺", "900 ₺"), null);
  assert.equal(indirimYuzdesi("", "900 ₺"), null);
  assert.equal(bedavaAy("900 ₺", "9.000 ₺"), 2);
  assert.equal(bedavaAy("900 ₺", "10.800 ₺"), null);
  assert.equal(paraBirimi("20 €"), "€");
  assert.equal(paraBirimi("900 TL"), "₺");
});

test("yıl sonu indirimi", async () => {
  const { indirimli, yilSonuAcik } = await import("../src/lib/fiyat.ts");
  assert.equal(indirimli("900 ₺", 30), "630 ₺");
  assert.equal(indirimli("1.250 ₺", 30), "875 ₺");
  assert.equal(indirimli("9.000 TL", 30), "6.300 ₺");
  assert.equal(indirimli("Fiyat sorunuz", 30), "Fiyat sorunuz");
  assert.equal(yilSonuAcik(Date.parse("2026-12-31T23:59:00+03:00")), true);
  assert.equal(yilSonuAcik(Date.parse("2027-01-01T00:00:00+03:00")), false);
});
