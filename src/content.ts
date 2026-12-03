/**
 * Firm facts used by every page. Text follows the previous site, with
 * grammatical corrections only.
 */

/** How often the home page advances to the next legal maxim. */
export const MAXIM_INTERVAL_MS = 7000;

export const FIRM_NAME = "Kancelaria Radcy Prawnego Krystian Szulc";

export const ADDRESS_LINES: readonly string[] = [
  "Oświęcimska 13",
  "41-400 Mysłowice",
];

export const PHONE_DISPLAY = "32 223 93 68";
export const PHONE_HREF = "tel:+48322239368";
export const FAX_DISPLAY = "32 222 26 08";
export const EMAIL = "kancelaria@krystianszulc.pl";
export const EMAIL_HREF = "mailto:kancelaria@krystianszulc.pl";
export const HOURS = "poniedziałek–piątek, 9:00–17:00";

export const FACEBOOK_HREF = "https://www.facebook.com/PrawoFarmaceutyczne";
export const LINKEDIN_HREF = "https://www.linkedin.com/company/prawo-farmaceutyczne/";

export const MAXIMS: readonly string[] = [
  "Ei incumbit probatio, qui dicit, non qui negat",
  "Pacta sunt servanda",
  "Hominum causa omne ius constitutum sit",
  "Ignorantia iuris nocet, ignorantia facti non nocet",
  "Impossibilium nulla obligatio est",
  "Iustitia est constans et perpetua voluntas ius suum cuique tribuendi",
  "Lex retro non agit",
  "Scire leges non hoc est verba earum tenere, sed vim ac potestatem",
  "Vim vi repellere licet",
];

export interface SiteRoute {
  readonly to: string;
  readonly label: string;
  readonly end: boolean;
}

export const ROUTES: readonly SiteRoute[] = [
  { to: "/", label: "Strona główna", end: true },
  { to: "/kancelaria", label: "O kancelarii", end: false },
  { to: "/historia", label: "Historia", end: false },
  { to: "/uslugi", label: "Zakres usług", end: false },
  { to: "/kontakt", label: "Kontakt", end: false },
];

export interface ProofPoint {
  readonly title: string;
  readonly text: string;
}

export const PROOF_POINTS: readonly ProofPoint[] = [
  {
    title: "Od 1992 roku",
    text: "Kancelaria powstała w Katowicach i obsługuje podmioty gospodarcze.",
  },
  {
    title: "Prawo farmaceutyczne",
    text: "Od 2004 roku specjalizacja w sprawach aptek, leków i wyrobów medycznych.",
  },
  {
    title: "Śląska Izba Aptekarska",
    text: "Wieloletnia obsługa izby, wcześniej Okręgowej Izby Aptekarskiej w Katowicach.",
  },
];

export const GENERAL_SERVICES: readonly string[] = [
  "Obsługa prawna przedsiębiorstw w pełnym zakresie, w tym reprezentacja przed sądami i organami administracji.",
  "Doradztwo w bieżącej działalności przedsiębiorstw.",
  "Prowadzenie spraw przed sądami powszechnymi i administracyjnymi.",
  "Przekształcenia własnościowe oraz pomoc w rozpoczęciu i zakończeniu działalności.",
  "Opinie prawne, projekty umów i pism wewnętrznych spółek.",
];

export const PHARMA_POINTS: readonly string[] = [
  "Sprawy z zakresu prawa farmaceutycznego.",
  "Apteki oraz detaliczny obrót lekami, środkami spożywczymi specjalnego przeznaczenia żywieniowego i wyrobami medycznymi.",
  "Reklama aptek i produktów leczniczych.",
  "Prawo pracy, w szczególności zatrudnianie farmaceutów.",
  "Spory z Narodowym Funduszem Zdrowia: kontrole aptek i zwrot refundacji.",
  "Sprawy z Nadzorem Farmaceutycznym.",
  "Szkolenia i publikacje z zakresu prawa farmaceutycznego.",
];

export interface HistoryEvent {
  readonly year: string;
  readonly text: string;
}

export const HISTORY: readonly HistoryEvent[] = [
  {
    year: "1982",
    text: "Ukończenie studiów na Uniwersytecie Śląskim.",
  },
  {
    year: "1985–1988",
    text: "Aplikacja radcowska.",
  },
  {
    year: "1988–1992",
    text: "Praca przy obsłudze prawnej przedsiębiorstw.",
  },
  {
    year: "1992",
    text: "Założenie własnej kancelarii radcy prawnego w Katowicach. Od początku działalność obejmowała obsługę podmiotów gospodarczych, w tym reprezentację przed sądami i organami administracji.",
  },
  {
    year: "1995",
    text: "Staż w Berlinie w kancelarii Hengeller Muller. Zapoznanie się z niemieckim systemem prawa cywilnego i gospodarczego.",
  },
  {
    year: "2004",
    text: "Początek współpracy z Okręgową Izbą Aptekarską w Katowicach, od 2008 roku ze Śląską Izbą Aptekarską. Od tego czasu kancelaria specjalizuje się w prawie farmaceutycznym i rynku aptek.",
  },
  {
    year: "2016–2017",
    text: "Udział w opracowaniu projektu zmian prawa farmaceutycznego i wprowadzenia tzw. „apteki dla aptekarza”.",
  },
];
