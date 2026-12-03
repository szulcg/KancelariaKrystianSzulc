import {
  ADDRESS_LINES,
  EMAIL,
  EMAIL_HREF,
  FAX_DISPLAY,
  FIRM_NAME,
  HOURS,
  PHONE_DISPLAY,
  PHONE_HREF,
} from "../content";
import { usePageTitle } from "../usePageTitle";

const MAP_SRC =
  "https://maps.google.com/maps?width=720&height=600&hl=pl&q=o%C5%9Bwi%C4%99cimska%2013,%20mys%C5%82owice,%20poland&t=&z=16&ie=UTF8&iwloc=B&output=embed";

/**
 * Address, hours, phone, email, and an embedded map of the office.
 */
export function ContactPage(): React.JSX.Element {
  usePageTitle("Kontakt");

  return (
    <article className="contact">
      <div>
        <h1>Kontakt</h1>
        <p>
          <strong>{FIRM_NAME}</strong>
        </p>
        {ADDRESS_LINES.map((line) => (
          <p key={line}>{line}</p>
        ))}
        <p>
          <a href={PHONE_HREF}>{`tel. ${PHONE_DISPLAY}`}</a>
        </p>
        <p>{`fax ${FAX_DISPLAY}`}</p>
        <p>
          <a href={EMAIL_HREF}>{EMAIL}</a>
        </p>
        <p>{`Godziny pracy: ${HOURS}`}</p>
      </div>
      <iframe
        title="Mapa: Oświęcimska 13, Mysłowice"
        src={MAP_SRC}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </article>
  );
}
