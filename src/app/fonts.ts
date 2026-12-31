import localFont from "next/font/local";

// Font berlisensi terbuka, di-self-host. Lihat ADR-0002 dan public/fonts/README.md.
export const serif = localFont({
  src: [
    { path: "../../public/fonts/Pagella-regular.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/Pagella-bold.woff2", weight: "700", style: "normal" },
    { path: "../../public/fonts/Pagella-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-serif",
  display: "swap",
  fallback: ["Palatino Linotype", "Palatino", "Georgia", "serif"],
  preload: false,
});

export const sans = localFont({
  src: [
    { path: "../../public/fonts/Inter-Regular.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/Inter-Medium.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/Inter-SemiBold.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-sans",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "sans-serif"],
  preload: false,
});

export const mono = localFont({
  src: [
    { path: "../../public/fonts/Inconsolata-400.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/Inconsolata-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-mono",
  display: "swap",
  fallback: ["Consolas", "ui-monospace", "Menlo", "monospace"],
  preload: false,
});
