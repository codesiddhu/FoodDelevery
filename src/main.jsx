import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import UsecontextData from "./components/useContext/UsecontextData.jsx";

import { Provider } from "react-redux";
import { store } from "./redux/store"; // ✅ IMPORT STORE

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <UsecontextData>
        <App />
      </UsecontextData>
    </Provider>
  </StrictMode>
);