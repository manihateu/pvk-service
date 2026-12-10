import Link from "next/link";
import type { ObjectType } from "../objects-data";
import { objectTypes } from "../objects-data";

const icons: Record<string, string> = {
  med: "M12 2v6m0 8v6M2 12h6m8 0h6M7 7l3 3m4 4 3 3m0-10-3 3m-4 4-3 3",
  museums: "M3 10h18M5 10V7l7-4 7 4v3M6 10v8m4-8v8m4-8v8m4-8v8M4 18h16M3 22h18",
  dc: "M4 5h16v6H4zm0 8h16v6H4zM8 8h.01M8 16h.01M12 8h4M12 16h4",
  pools: "M3 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2M3 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2M12 3v8",
  hybrid: "M12 3v6m0 0 4-4m-4 4L8 5M7 13a5 5 0 1 0 10 0",
  smoke: "M8 18c-2 0-3-1-3-3 0-3 3-3 3-6 0-2 1-4 4-4 4 0 5 3 5 6 0 2-1 3-3 3m-2 4h4m-2-4v4",
  aspiration: "M4 14h6l2-8 2 12 2-4h4M4 7h4m8 0h4",
  arenas: "M12 3 4 7v10l8 4 8-4V7l-8-4zm0 0v18M4 7l8 4 8-4M4 12l8 4 8-4",
  schools: "M4 19h16M6 17V9l6-4 6 4v8M9 17v-4h6v4M12 9h.01",
  temples: "M12 3 3 9h18L12 3zm-6 6v9m4-9v9m4-9v9m4-9v9m4-9v9M3 18h18v3H3z",
  heating: "M12 3v2m0 14v2M5.2 5.2l1.4 1.4m10.8 10.8 1.4 1.4M3 12h2m14 0h2M5.2 18.8l1.4-1.4M17.4 6.6l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
};

export function PromoPage({ item }: { item: ObjectType }) {
  const idx = objectTypes.findIndex((o) => o.slug === item.slug);
  const prev = objectTypes[(idx - 1 + objectTypes.length) % objectTypes.length];
  const next = objectTypes[(idx + 1) % objectTypes.length];
  const icon = icons[item.slug] || icons.dc;

  return (
    <div className="promo">
      <header className="hd">
        <div className="w">
          <Link className="logo" href="/">ПВК-СЕРВИС</Link>
          <nav className="nav">
            <Link href="/#systems">Все объекты</Link>
            <Link href="/#contact">Связь</Link>
          </nav>
          <a className="tel" href="tel:+79372753785">8 937 275-37-85</a>
        </div>
      </header>

      <main>
        <section className="p-hero">
          <div className="w">
            <div className="p-topline">
              <Link className="p-back" href="/#systems">← ТИПЫ ОБЪЕКТОВ</Link>
              <span className="p-num">/{item.slug} · {item.num}</span>
            </div>
            <div className="p-hero-grid">
              <div className="p-hero-copy">
                <div className="ey">[ {item.heroNote} ]</div>
                <h1 className="u p-h1">
                  <span className="p-h1-line">{item.heroTitle}</span>
                  <span className="p-h1-accent"><em>{item.heroAccent}</em></span>
                </h1>
                <p className="p-lead">{item.lead}</p>
                <div className="cta" style={{ marginTop: 28 }}>
                  <a className="bt y" href="/#contact">Обсудить объект</a>
                  <a className="bt k" href="tel:+79372753785">Позвонить</a>
                </div>
              </div>
              <div className="p-hero-mark" aria-hidden="true">
                <div className="p-mark-card">
                  <div className="p-mark-num">{item.num}</div>
                  <svg className="p-mark-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d={icon} />
                  </svg>
                  <div className="p-mark-label">{item.title}</div>
                </div>
                <div className="p-mark-note">
                  <span className="p-mark-note-k">Записываем в акт</span>
                  <span className="p-mark-note-v">{item.act}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="marquee p-marquee" aria-hidden="true">
          <div className="marquee-track">
            <span>{item.title} • ПРОЕКТ • МОНТАЖ • ПНР • АКТ СДАЧИ • {item.title} • ПРОЕКТ • МОНТАЖ • ПНР • АКТ СДАЧИ • </span>
            <span>{item.title} • ПРОЕКТ • МОНТАЖ • ПНР • АКТ СДАЧИ • {item.title} • ПРОЕКТ • МОНТАЖ • ПНР • АКТ СДАЧИ • </span>
          </div>
        </div>

        <section className="sec p-sec">
          <div className="w">
            <div className="p-split">
              <div>
                <div className="ey">[ что важно ]</div>
                <h2 className="u p-h2">Что держим<br /><em>под контролем</em></h2>
              </div>
              <div className="p-points">
                {item.points.map((p, i) => (
                  <div className="p-point" key={i}>
                    <span className="p-point-n">0{i + 1}</span>
                    <p>{p}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="sec p-sec p-sec-dark">
          <div className="w">
            <div className="ey">[ риски и решения ]</div>
            <h2 className="u p-h2">{item.risksTitle}</h2>
            <div className="p-risk-grid">
              {item.risks.map((r, i) => (
                <div className="p-risk" key={i}>
                  <div className="p-risk-top">
                    <span className="p-risk-n">/0{i + 1}</span>
                    <h3 className="u">{r.t}</h3>
                  </div>
                  <p>{r.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sec p-sec">
          <div className="w">
            <div className="p-split p-split-deliver">
              <div>
                <div className="ey">[ на сдаче ]</div>
                <h2 className="u p-h2">{item.deliverTitle}</h2>
                <p className="p-deliver-note">Работаем по договору: проект, монтаж, пусконаладка, обслуживание. На каждом этапе понятно, кто отвечает и что принимаем.</p>
              </div>
              <div className="p-deliver">
                {item.deliver.map((d, i) => (
                  <div className="p-deliver-item" key={i}>
                    <span className="p-deliver-mark">✓</span>
                    <span>{d}</span>
                  </div>
                ))}
                <a className="bt y p-deliver-cta" href="/#contact">Запросить расчёт</a>
              </div>
            </div>
          </div>
        </section>

        <section className="p-nav">
          <div className="w p-nav-inner">
            <Link className="p-nav-link" href={`/${prev.slug}/`}>
              <span className="p-nav-dir">← Предыдущий</span>
              <span className="p-nav-name">{prev.title}</span>
            </Link>
            <Link className="p-nav-link p-nav-link-next" href={`/${next.slug}/`}>
              <span className="p-nav-dir">Следующий →</span>
              <span className="p-nav-name">{next.title}</span>
            </Link>
          </div>
        </section>
      </main>

      <footer className="ft">
        <div>© 2007–2026 ООО «ПВК-СЕРВИС» · ОГРН 1147328000082 · ИНН 7328076589</div>
        <div>Ульяновск · <a href="tel:+79372753785" style={{color:"inherit"}}>8 (937) 275-37-85</a></div>
      </footer>
    </div>
  );
}
