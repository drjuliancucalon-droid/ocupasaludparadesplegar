// Tailwind compilado en el build (antes se descargaba en cada visita de https://cdn.tailwindcss.com,
// y si ese servicio estaba bloqueado la app se veía sin estilos). 2026-11-14.
const COLORES = [
  "slate", "gray", "zinc", "neutral", "stone", "red", "orange", "amber", "yellow", "lime", "green",
  "emerald", "teal", "cyan", "sky", "blue", "indigo", "violet", "purple", "fuchsia", "pink", "rose",
];
const TONOS = ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900"];

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  // La app arma algunas clases con el color en una variable (bg-${color}-50, text-${c}-700,
  // border-${c}-200, hover:bg-${c}-100): el compilador no las ve en el código, así que se
  // generan todas las combinaciones posibles de color y tono.
  safelist: [
    {
      pattern: new RegExp(`^(bg|text|border)-(${COLORES.join("|")})-(${TONOS.join("|")})$`),
      variants: ["hover"],
    },
  ],
  theme: { extend: {} },
  plugins: [],
};
