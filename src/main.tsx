import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "@vibe/core/tokens";
import "./index.css";
import { App } from "./App";
import { BoardDataProvider } from "./context/BoardDataContext";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <BoardDataProvider>
        <App />
      </BoardDataProvider>
    </BrowserRouter>
  </StrictMode>
);
