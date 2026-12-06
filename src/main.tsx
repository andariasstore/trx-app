import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./app/App";
import "./styles/reset.css";
import "./styles/tokens.css";
import "./styles/global.css";
import "./styles/app-shell.css";
import "./styles/standalone-layout.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
