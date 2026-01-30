import React from "react";
import ReactDOM from "react-dom/client";
import AppProvider from "./AppProvider";
import { AppStyles } from "./AppStyles";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AppStyles />
    <AppProvider />
  </React.StrictMode>
);
