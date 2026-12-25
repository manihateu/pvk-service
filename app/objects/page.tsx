import type { Metadata } from "next";
import Link from "next/link";
import { galleryPhotos } from "../objects-gallery";

export const metadata: Metadata = {
  title: "Сданные объекты — ПВК-Сервис",
  description: "Фотографии сданных объектов вентиляции: жилые дома, коммерция, школы, склады, медицинские учреждения.",
};

export default function ObjectsPage() {
  return (
    <>
      <header className="hd">
        <div className="w">
          <Link className="logo" href="/">ПВК-СЕРВИС</Link>
          <nav className="nav">
            <Link href="/#build">Как работаем</Link>
            <Link href="/#systems">Объекты</Link>
            <Link href="/objects">Фото</Link>
            <Link href="/#contact">Связь</Link>
          </nav>
          <a className="tel" href="tel:+79372753785">8 (937) 275-37-85</a>
        </div>
      </header>
      <main style={{ paddingTop: 54 }}>
        <section className="sec objects-page" style={{ paddingTop: 56 }}>
          <div className="w">
            <div className="objects-head">
              <div>
                <div className="ey">[ портфолио ]</div>
                <h2 className="u">Сданные <em>объекты</em></h2>
                <p className="objects-lead">Фото с объектов, где мы спроектировали, смонтировали и сдали вентиляцию. Раздел дополняется по мере сдачи.</p>
              </div>
              <Link className="bt k" href="/#contact" style={{ alignSelf: "flex-start" }}>Обсудить объект</Link>
            </div>
            <div className="og og-full">
              {galleryPhotos.map((p, i) => (
                <figure key={i} className={p.wide ? "wide" : ""}>
                  <div className="ph ph-photo">
                    <img src={p.src} alt={p.alt} loading="lazy" />
                  </div>
                  <figcaption><span>{p.title}</span><span>{p.tag}</span></figcaption>
                </figure>
              ))}
            </div>
            <div className="og-actions">
              <Link className="bt k" href="/">← На главную</Link>
            </div>
          </div>
        </section>
      </main>
      <footer className="ft"><div className="w"><div>ООО «ПВК-СЕРВИС» · ОГРН 1147328000082 · ИНН 7328076589</div><div>Политика конфиденциальности</div></div></footer>
      <div className="mbar"><a href="tel:+79372753785">Позвонить</a><Link href="/">На главную</Link></div>
    </>
  );
}
