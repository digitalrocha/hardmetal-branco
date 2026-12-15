import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const root = document.getElementById("root")!;
root.classList.add("white-variant");
createRoot(root).render(<App />);

const revealApp = () => {
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add("app-ready")));
};

if ("fonts" in document) {
  document.fonts.ready.then(revealApp);
} else {
  revealApp();
}
