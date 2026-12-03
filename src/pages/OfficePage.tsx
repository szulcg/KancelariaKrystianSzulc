import portraitUrl from "../img/kryst.png";
import { usePageTitle } from "../usePageTitle";

/**
 * Short description of the practice and the portrait.
 */
export function OfficePage(): React.JSX.Element {
  usePageTitle("O kancelarii");

  return (
    <article className="split">
      <div>
        <h1>O kancelarii</h1>
        <h2>Prawie 30 lat doświadczenia zawodowego</h2>
        <p>
          Kancelaria powstała w 1992 roku w Katowicach i zajmuje się głównie
          obsługą podmiotów gospodarczych.
        </p>
        <p>
          Świadczy usługi w zakresie obsługi prawnej przedsiębiorstw w pełnym
          zakresie, w tym reprezentacji przed sądami i organami administracji
          państwowej.
        </p>
        <p>
          Dokonuje przekształceń własnościowych oraz asystuje w rozpoczęciu i
          zakończeniu działalności gospodarczej.
        </p>
        <p>Kancelaria posiada polisę generalną PZU zgodnie z ustawą o radcach prawnych.</p>
        <h2>Ponad 15 lat ekspertyzy w prawie farmaceutycznym</h2>
        <p>
          W 2004 roku kancelaria rozpoczęła współpracę z Okręgową Izbą
          Aptekarską w Katowicach (od 2008 roku ze Śląską Izbą Aptekarską) i od
          tego czasu specjalizuje się w sprawach aptek, obrotu lekami i
          wyrobami medycznymi, reklamy aptek i leków, zatrudniania farmaceutów
          oraz sporów z Narodowym Funduszem Zdrowia.
        </p>
      </div>
      <img
        className="portrait"
        src={portraitUrl}
        alt="Krystian Szulc, radca prawny"
      />
    </article>
  );
}
