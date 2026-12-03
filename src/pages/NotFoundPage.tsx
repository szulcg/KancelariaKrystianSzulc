import { Link } from "react-router-dom";
import { usePageTitle } from "../usePageTitle";

/** Shown when the address does not match a page. */
export function NotFoundPage(): React.JSX.Element {
  usePageTitle("Nie znaleziono strony");

  return (
    <section>
      <h1>Nie znaleziono strony</h1>
      <p>
        <Link to="/">Wróć na stronę główną</Link>
      </p>
    </section>
  );
}
