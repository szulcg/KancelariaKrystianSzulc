import { Link } from "react-router-dom";
import newsData from "../news.json";
import { PharmaCrossIcon } from "../components/Icons/PharmaCross";
import { InstitutionIcon } from "../components/Icons/Institution";
import { BriefcaseIcon } from "../components/Icons/Briefcase";

import { MailIcon, PhoneIcon } from "../components/Icons";
import {
  EMAIL_HREF,
  MAXIM_INTERVAL_MS,
  PHONE_DISPLAY,
  PHONE_HREF,
  PROOF_POINTS,
} from "../content";
import { usePageTitle } from "../usePageTitle";
import { useRotatingMaxim } from "../useRotatingMaxim";

interface NewsItem {
  date: string;
  title: string;
  summary: string;
  body?: string;
}

const newsItems: NewsItem[] = newsData.items;

function getProofIcon(title: string, index: number): React.JSX.Element {
  const normalized = title.toLowerCase();
  if (normalized.includes("izba") || normalized.includes("samorząd")) {
    return <InstitutionIcon className="proof-icon" />;
  }
  if (normalized.includes("farmaceutyczne") || normalized.includes("aptek")) {
    return <PharmaCrossIcon className="proof-icon" />;
  }
  if (index === 0) return <BriefcaseIcon className="proof-icon" />;
  if (index === 1) return <PharmaCrossIcon className="proof-icon" />;
  return <InstitutionIcon className="proof-icon" />;
}

export function HomePage(): React.JSX.Element {
  usePageTitle("");
  const maxim = useRotatingMaxim(MAXIM_INTERVAL_MS);

  return (
    <main className="home-container">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Mysłowice</p>
          <h1>Obsługa przedsiębiorstw i prawo farmaceutyczne</h1>
          <p className="lead">
            Kancelaria radcy prawnego Krystiana Szulca. Reprezentacja przed
            sądami i organami administracji, ze szczególną praktyką w sprawach
            aptek.
          </p>
          <div className="actions">
            <a className="button" href={PHONE_HREF}>
              <PhoneIcon className="icon" />
              <span>{`Zadzwoń: ${PHONE_DISPLAY}`}</span>
            </a>
            <a className="button button-quiet" href={EMAIL_HREF}>
              <MailIcon className="icon" />
              <span>Napisz</span>
            </a>
          </div>
          {maxim !== "" ? <p className="maxim">{maxim}</p> : null}
        </div>
      </section>

      <section className="proof" aria-label="Zakres praktyki">
        {PROOF_POINTS.map((point, index) => (
          <article key={point.title} className="proof-card">
            <div className="proof-header">
              <span className="proof-icon-wrapper">
                {getProofIcon(point.title, index)}
              </span>
              <h2>{point.title}</h2>
            </div>
            <p>{point.text}</p>
          </article>
        ))}
      </section>

      {newsItems.length > 0 ? (
        <section className="news-section" aria-label="Aktualności">
          <h2>Aktualności i komunikaty</h2>
          <div className="news-list">
            {newsItems.slice(0, 3).map((item, index) => (
              <article key={`${item.date}-${index}`} className="news-item">
                <time className="news-date">{item.date}</time>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                {item.body ? (
                  <details className="news-details">
                    <summary>Czytaj pełną analizę</summary>
                    <div className="news-body">
                      {item.body.split("\n\n").map((paragraph, pIndex) => (
                        <p key={pIndex}>{paragraph}</p>
                      ))}
                    </div>
                  </details>
                ) : null}
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <nav className="more" aria-label="Dodatkowe odnośniki">
        <Link to="/uslugi">Zakres usług</Link>
        <span aria-hidden="true"> · </span>
        <Link to="/kontakt">Kontakt i dojazd</Link>
      </nav>
    </main>
  );
}
