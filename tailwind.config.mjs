/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "-apple-system", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        paper: {
          DEFAULT: "#FAF9F6",
          subtle: "#F2F0EA",
          border: "#E2DFD7",
        },
        ink: {
          DEFAULT: "#171918",
          muted: "#525854",
          faint: "#7A817C",
        },
        charcoal: {
          DEFAULT: "#111312",
          subtle: "#181B19",
          border: "#262B28",
        },
        forest: {
          DEFAULT: "#1B634B",
          hover: "#144D3A",
          light: "#E6F0EC",
          darkText: "#56C29C",
          darkBg: "#152821",
        },
      },
    },
  },
  plugins: [],
};
