import { createRoot, type Root } from "react-dom/client";
import App from "@/App";

/** Titik masuk khusus pengujian asap (dibundel esbuild, dijalankan di jsdom). */
export function mount(container: HTMLElement): Root {
  const root = createRoot(container);
  root.render(<App />);
  return root;
}

export type { Root };
