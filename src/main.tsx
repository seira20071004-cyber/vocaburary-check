import { createRoot } from "react-dom/client";
import App from "./App";

// index.html にある id="root" の要素を探す。
const root = document.getElementById("root");

if (root) {
  //見つけた場所に App の画面を表示する。
  createRoot(root).render(<App />);
}
