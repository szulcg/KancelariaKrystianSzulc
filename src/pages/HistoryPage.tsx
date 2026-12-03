import courtUrl from "../img/court1.png";
import { HISTORY } from "../content";
import { usePageTitle } from "../usePageTitle";

/**
 * Career timeline taken from the previous Historia page.
 */
export function HistoryPage(): React.JSX.Element {
  usePageTitle("Historia");

  return (
    <article>
      <h1>Historia</h1>
      {/* <img
        className="aside-photo"
        src={courtUrl}
        alt="Gmach sądu"
      /> */}
      <ol className="timeline">
        {HISTORY.map((event) => (
          <li key={event.year}>
            <p className="year">{event.year}</p>
            <p>{event.text}</p>
          </li>
        ))}
      </ol>
      <p>
        Krystian Szulc prowadzi szkolenia dla farmaceutów oraz publikuje w
        sprawach prawa farmaceutycznego i rynku aptek, w tym we współpracy ze
        Śląskim Uniwersytetem Medycznym w ramach kursów specjalizacyjnych.
      </p>
    </article>
  );
}
