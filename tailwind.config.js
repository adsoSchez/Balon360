/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./screens/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./navigation/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#FFD60A",      // Amarillo brillante (color principal)
        dark: "#0D1B2A",         // Azul oscuro profundo (fondo)
        secondary: "#1B263B",    // Azul medio (tarjetas)
        accent: "#415A77",       // Azul grisáceo (acentos)
        light: "#778DA9",        // Azul claro (texto secundario)
      },
      fontFamily: {
        'sans': ['System'],
      },
      boxShadow: {
        'xl': '0 20px 25px -5px rgba(255, 214, 10, 0.1)',
        '2xl': '0 25px 50px -12px rgba(255, 214, 10, 0.15)',
      },
    },
  },
  plugins: [],
};
