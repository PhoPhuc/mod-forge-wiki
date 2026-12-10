import React from "react";
import ReactDOM from "react-dom/client";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/wiki.css";
import App from "./App";
import { MotionRoot } from "./motion";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <MotionRoot><App /></MotionRoot>
  </React.StrictMode>
);

// A rebuilt site invalidates old chunk names; reload once instead of leaving a blank page.
window.addEventListener("vite:preloadError", (e) => {
  e.preventDefault();
  if (!sessionStorage.getItem("chunk-reload")) { sessionStorage.setItem("chunk-reload", "1"); window.location.reload(); }
});
window.addEventListener("load", () => setTimeout(() => sessionStorage.removeItem("chunk-reload"), 4000));
