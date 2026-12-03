import { BrowserRouter, Route, Routes } from "react-router-dom";
import { toRouterBasename } from "./basename";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { Layout } from "./components/Layout";
import { ContactPage } from "./pages/ContactPage";
import { HistoryPage } from "./pages/HistoryPage";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { OfficePage } from "./pages/OfficePage";
import { ServicesPage } from "./pages/ServicesPage";

/**
 * One React tree. Each former hidden section is a route under the same layout.
 */
export function App(): React.JSX.Element {
  const basename = toRouterBasename(import.meta.env.BASE_URL);

  return (
    <BrowserRouter basename={basename}>
      <ErrorBoundary>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="kancelaria" element={<OfficePage />} />
            <Route path="historia" element={<HistoryPage />} />
            <Route path="uslugi" element={<ServicesPage />} />
            <Route path="kontakt" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </ErrorBoundary>
    </BrowserRouter>
  );
}
