import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect, lazy, Suspense } from "react";
import NavBar from "./components/NavBar";
import SiteFooter from "./components/SiteFooter";
import HomeView from "./views/HomeView";
import MuscleBrowseView from "./views/MuscleBrowseView";
import MuscleDetailView from "./views/MuscleDetailView";
import WhyGentleView from "./views/WhyGentleView";
import PracticeView from "./views/PracticeView";
import AboutView from "./views/AboutView";
import "./App.css";

// The 3D prototype pulls in three.js — lazy-load it so it never weighs down
// the main visualization's bundle.
const Figure3DView = lazy(() => import("./views/Figure3DView"));

/** Scroll to the top on navigation — settles, doesn't jump, per motion prefs. */
function ScrollReset() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      {/* Under HashRouter a native "#main" jump is read as the route "/main"
          (falls through to "*" and lands on Home), so move focus by hand. */}
      <a
        className="skip-link"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          const main = document.getElementById("main");
          main?.focus();
          main?.scrollIntoView();
        }}
      >
        Skip to content
      </a>
      <ScrollReset />
      <NavBar />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomeView />} />
          <Route path="/muscles" element={<MuscleBrowseView />} />
          <Route path="/muscles/:id" element={<MuscleDetailView />} />
          <Route path="/why" element={<WhyGentleView />} />
          <Route path="/practice" element={<PracticeView />} />
          <Route path="/about" element={<AboutView />} />
          <Route
            path="/figure-3d"
            element={
              <Suspense fallback={<div className="container" style={{ padding: "3rem 0" }}>Loading the 3D figure…</div>}>
                <Figure3DView />
              </Suspense>
            }
          />
          <Route path="*" element={<HomeView />} />
        </Routes>
      </main>
      <SiteFooter />
    </>
  );
}
