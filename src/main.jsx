import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import App from "./App";
import "./index.css";
import { ThemeProvider } from "./context/ThemeContext";

// Enable StrictMode only in development to catch potential issues
// Disable in production to reduce main-thread work overhead
const isDevelopment = import.meta.env.VITE_APP_MODE === "development";

ReactDOM.createRoot(document.getElementById("root")).render(
  isDevelopment ? (
    <React.StrictMode>
      <HelmetProvider>
        <BrowserRouter>
          <ThemeProvider>
            <App />
          </ThemeProvider>
        </BrowserRouter>
      </HelmetProvider>
    </React.StrictMode>
  ) : (
    <HelmetProvider>
      <BrowserRouter>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </BrowserRouter>
    </HelmetProvider>
  )
);
