import React, { useEffect } from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { BrowserRouter } from "react-router-dom";

import { auth } from "./services/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { useAuthStore } from "./stores/authStore";

const Root = () => {
  const setAuth = useAuthStore((state) => state);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setAuth.user = user;
      }
    });

    return () => unsubscribe();
  }, []);

  return <App />;
};

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Root />
  </BrowserRouter>
);