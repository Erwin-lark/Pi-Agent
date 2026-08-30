import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { initializeLanguageBridge } from "./i18n";
import "./dev-reload-hook";
import "./styles.css";

initializeLanguageBridge();

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
