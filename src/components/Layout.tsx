import { useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import {
  EMAIL,
  EMAIL_HREF,
  FACEBOOK_HREF,
  FIRM_NAME,
  LINKEDIN_HREF,
  PHONE_DISPLAY,
  PHONE_HREF,
  ROUTES,
} from "../content";
import { MailIcon, PhoneIcon } from "./Icons";

export function Layout(): React.JSX.Element {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const pathName = location.pathname;

  return (
    <div className="site">
      <a className="skip" href="#tresc">
        Przejdź do treści
      </a>
      <header className="topbar">
        {/* Cienki pasek kontaktowy na samej górze */}
        <div className="utility-bar">
          <div className="frame utility-inner">
            <span className="utility-note">
              Mysłowice · Obsługa prawna od 1992 r.
            </span>
            <div className="top-actions">
              <a className="top-link" href={PHONE_HREF}>
                <PhoneIcon className="icon" />
                <span>{PHONE_DISPLAY}</span>
              </a>
              <a className="top-link" href={EMAIL_HREF}>
                <MailIcon className="icon" />
                <span>{EMAIL}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Główny pasek nawigacji z nazwą kancelarii */}
        <nav
          id="nawigacja"
          className={menuOpen ? "nav nav-open" : "nav"}
          aria-label="Główne"
        >
          <div className="frame nav-inner">
            <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
              <span className="brand-mark" aria-hidden="true">
                KS
              </span>
              <span className="brand-text">
                <strong>Krystian Szulc</strong>
                <small>Kancelaria Radcy Prawnego</small>
              </span>
            </Link>

            <button
              type="button"
              className="menu-button"
              aria-expanded={menuOpen}
              aria-controls="nawigacja"
              onClick={() => setMenuOpen((open) => !open)}
            >
              Menu
            </button>

            <ul className="nav-list">
              {ROUTES.filter((route) => route.to !== "/").map((route) => (
                <li key={route.to}>
                  <NavLink
                    to={route.to}
                    end={route.end}
                    onClick={() => setMenuOpen(false)}
                  >
                    {route.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </header>

      <main id="tresc" className="frame page" key={pathName}>
        <Outlet />
      </main>

      <footer className="footer">
        <div className="frame footer-inner">
          <p>{FIRM_NAME}</p>
          <p>
            <a href={FACEBOOK_HREF}>Facebook</a>
            <span aria-hidden="true"> · </span>
            <a href={LINKEDIN_HREF}>LinkedIn</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
