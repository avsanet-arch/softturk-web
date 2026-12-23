import { Fragment, type ReactNode } from "react";

/*
 * Yönetim panelinde yazılan basit metni sayfaya çevirir (HTML kabul etmez, güvenli):
 *   ## Başlık      ### Alt başlık
 *   - madde        1. numaralı madde
 *   **kalın**      [bağlantı metni](https://adres)
 *   | sütun | sütun |   art arda satırlar = tablo (ilk satır başlık)
 *   [[ad]]             tek başına satır = sayfanın verdiği özel bölüm (ör. [[fiyatlar]])
 *   *eğik*             yalnız bütün satır yıldız içindeyse
 *   Boş satır = yeni paragraf
 */
function satirIci(metin: string, anahtar: string): ReactNode[] {
  const sonuc: ReactNode[] = [];
  const re = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let son = 0, m: RegExpExecArray | null, i = 0;
  while ((m = re.exec(metin))) {
    if (m.index > son) sonuc.push(metin.slice(son, m.index));
    if (m[1]) sonuc.push(<strong key={`${anahtar}-${i++}`}>{m[1]}</strong>);
    else {
      const adres = m[3];
      const guvenli = /^(https?:\/\/|\/|mailto:|tel:)/.test(adres) ? adres : "#";
      const dis = guvenli.startsWith("http");
      sonuc.push(
        <a key={`${anahtar}-${i++}`} href={guvenli} {...(dis ? { target: "_blank", rel: "noopener" } : {})}>
          {m[2]}
        </a>,
      );
    }
    son = re.lastIndex;
  }
  if (son < metin.length) sonuc.push(metin.slice(son));
  return sonuc;
}

const hucreler = (satir: string) => satir.trim().replace(/^\||\|$/g, "").split("|").map((h) => h.trim());

export function Metin({ metin, ozel }: { metin: string; ozel?: Record<string, ReactNode> }) {
  const bloklar = metin.replace(/\r/g, "").split(/\n{2,}/);
  return (
    <>
      {bloklar.map((b, i) => {
        const satirlar = b.split("\n").filter((s) => s.trim());
        if (!satirlar.length) return null;
        const k = `b${i}`;
        if (satirlar[0].startsWith("### "))
          return (
            <Fragment key={k}>
              <h3>{satirIci(satirlar[0].slice(4), k)}</h3>
              {satirlar.length > 1 && <Metin metin={satirlar.slice(1).join("\n")} ozel={ozel} />}
            </Fragment>
          );
        if (satirlar[0].startsWith("## ")) {
          const geri = satirlar.slice(1);
          return (
            <div key={k}>
              <h2>{satirIci(satirlar[0].slice(3), k)}</h2>
              {geri.length > 0 && <Metin metin={geri.join("\n")} ozel={ozel} />}
            </div>
          );
        }
        const oz = satirlar.length === 1 ? satirlar[0].trim().match(/^\[\[([\w-]+)\]\]$/) : null;
        if (oz) return <Fragment key={k}>{ozel?.[oz[1]] ?? null}</Fragment>;
        const tabloBasi = satirlar.findIndex((s) => /^\|.*\|$/.test(s.trim()));
        if (tabloBasi >= 0 && satirlar.length - tabloBasi > 1 && satirlar.slice(tabloBasi).every((s) => /^\|.*\|$/.test(s.trim()))) {
          const [bas, ...govde] = satirlar.slice(tabloBasi).map(hucreler);
          return (
            <Fragment key={k}>
              {tabloBasi > 0 && <Metin metin={satirlar.slice(0, tabloBasi).join("\n")} ozel={ozel} />}
              <div className="tablo-kap makale-tablo">
                <table className="karsilastirma">
                  <thead><tr>{bas.map((h, j) => <th key={j} scope="col">{satirIci(h, `${k}h${j}`)}</th>)}</tr></thead>
                  <tbody>{govde.map((s, i2) => <tr key={i2}>{s.map((h, j) => (j ? <td key={j}>{satirIci(h, `${k}${i2}-${j}`)}</td> : <th key={j} scope="row">{satirIci(h, `${k}${i2}-${j}`)}</th>))}</tr>)}</tbody>
                </table>
              </div>
            </Fragment>
          );
        }
        // Paragrafın hemen altından başlayan liste
        const listeBasi = satirlar.findIndex((s) => /^(- |\d+[.)] )/.test(s));
        if (listeBasi > 0 && !/^(- |\d+[.)] )/.test(satirlar[0]) && satirlar.slice(listeBasi).every((s) => /^(- |\d+[.)] )/.test(s)))
          return <Fragment key={k}><Metin metin={satirlar.slice(0, listeBasi).join("\n")} ozel={ozel} /><Metin metin={satirlar.slice(listeBasi).join("\n")} ozel={ozel} /></Fragment>;
        if (satirlar.length === 1 && /^\*[^*].*[^*]\*$/.test(satirlar[0])) return <p key={k}><em>{satirIci(satirlar[0].slice(1, -1), k)}</em></p>;
        if (satirlar.every((s) => /^[-*] /.test(s))) return <ul key={k}>{satirlar.map((s, j) => <li key={j}>{satirIci(s.slice(2), `${k}${j}`)}</li>)}</ul>;
        if (satirlar.every((s) => /^\d+[.)] /.test(s))) return <ol key={k}>{satirlar.map((s, j) => <li key={j}>{satirIci(s.replace(/^\d+[.)] /, ""), `${k}${j}`)}</li>)}</ol>;
        return <p key={k}>{satirlar.map((s, j) => (j ? [<br key={`br${j}`} />, ...satirIci(s, `${k}${j}`)] : satirIci(s, `${k}${j}`)))}</p>;
      })}
    </>
  );
}

/** Arama motoru açıklaması için düz metin */
export function duzMetin(metin: string, uzunluk = 160) {
  const d = metin.replace(/[#*>\-]+ ?/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\s+/g, " ").trim();
  return d.length > uzunluk ? d.slice(0, uzunluk - 1).replace(/\s\S*$/, "") + "…" : d;
}
