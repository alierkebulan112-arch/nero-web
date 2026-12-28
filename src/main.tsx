import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { firstLanguage, languages, loadPage } from "./content";
import "./index.css";

/* Tells search engines that every language has its own address. */
for (const code of ["x-default", ...languages.map((item) => item.code)]) {
  const link = document.createElement("link");
  link.rel = "alternate";
  link.hreflang = code;
  link.href = `${window.location.origin}/${code === "x-default" || code === "en" ? "" : `?lang=${code}`}`;
  document.head.append(link);
}

/* The chosen language is loaded before the first paint, so the page never flashes in English first. */
loadPage(firstLanguage()).then((page) => {
  ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
      <App first={page} />
    </React.StrictMode>,
  );
});
