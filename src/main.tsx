import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { preloadPage, prefetchOtherPages, isGlobePage } from "./lazyPages";
import { loadGlobe } from "./lib/loadGlobe";
import "./index.css";

const mount = () => {
  createRoot(document.getElementById("root")!).render(<App />);
  prefetchOtherPages();
};

// On the globe page, fetch three.js alongside the page code rather than after it.
if (isGlobePage(window.location.pathname)) void loadGlobe();

// Keep the prerendered HTML on screen until this URL's page code is ready.
preloadPage(window.location.pathname).then(mount, mount);
