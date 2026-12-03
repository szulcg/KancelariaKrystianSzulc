import { GENERAL_SERVICES, PHARMA_POINTS } from "../content";
import { usePageTitle } from "../usePageTitle";

/**
 * Two service groups: general business counsel and pharmaceutical law.
 */
export function ServicesPage(): React.JSX.Element {
  usePageTitle("Zakres usług");

  return (
    <article>
      <h1>Zakres usług</h1>
      <section>
        <h2>Obsługa przedsiębiorstw</h2>
        <ul>
          {GENERAL_SERVICES.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Prawo farmaceutyczne i rynek aptekarski</h2>
        <p>
          Od 2004 roku kancelaria obsługuje Okręgową Izbę Aptekarską w
          Katowicach, a od 2008 roku Śląską Izbę Aptekarską. Reprezentowała
          izbę przed Urzędem Ochrony Konkurencji i Konsumentów oraz Ministrem
          Zdrowia przy konsultacjach ustawy o refundacji leków, a także w
          sprawach prawa prasowego oraz reklamy aptek i produktów leczniczych.
        </p>
        <ul>
          {PHARMA_POINTS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>
          Kancelaria prowadzi sprawy z Narodowym Funduszem Zdrowia związane z
          kontrolami oraz z potrąceniami bieżącej refundacji na podstawie
          protokołu kontroli, bez wyroku sądu. Zajmuje się także sprawami z
          Nadzorem Farmaceutycznym.
        </p>
        <p>
          W kancelarii powstają opinie prawne z zakresu prawa farmaceutycznego
          i ustawy o izbach aptekarskich. Krystian Szulc prowadzi szkolenia na
          zlecenie firm szkoleniowych oraz w ramach współpracy ze Śląskim
          Uniwersytetem Medycznym.
        </p>
      </section>
    </article>
  );
}
