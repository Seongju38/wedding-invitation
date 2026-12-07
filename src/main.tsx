import { StrictMode } from "react";

import { createRoot } from "react-dom/client";

import App from "./App";

import "./styles/global.css";
import "./styles/envelope.css";
import "./styles/sections.css";
import "./styles/gallery.css";
import "./styles/modal.css";
import "./styles/map.css";
import "./styles/navigation.css";
import "./styles/share.css";
import "./styles/animations.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
