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

/**
 * Shared chrome: burgundy header, route links, and the page outlet.
 * The menu button is for narrow screens; wide screens show the links in a row.
 */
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
        <nav
          id="nawigacja"
          className={menuOpen ? "nav nav-open" : "nav"}
          aria-label="Główne"
        >
          <ul className="frame nav-list">
            {ROUTES.map((route) => (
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
          <div className="top-actions">
            <a className="top-link" href={PHONE_HREF}>
              <PhoneIcon className="icon" />
              <span>{PHONE_DISPLAY}</span>
            </a>
            <a className="top-link" href={EMAIL_HREF}>
              <MailIcon className="icon" />
              <span>{EMAIL}</span>
            </a>
            <button
              type="button"
              className="menu-button"
              aria-expanded={menuOpen}
              aria-controls="nawigacja"
              onClick={() => setMenuOpen((open) => !open)}
            >
              Menu
            </button>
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
