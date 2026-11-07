import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";
import "./motion.css";

document.documentElement.classList.add("js");
createRoot(document.getElementById("root")).render(<App />);
