import forms from '@tailwindcss/forms';
import containerQueries from '@tailwindcss/container-queries';

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,html}",
  ],
  theme: {
    extend: {
      colors: {
        "background": "#fdf9f3",
        "error": "#ba1a1a",
        "error-container": "#ffdad6",
        "inverse-on-surface": "#f4f0ea",
        "inverse-primary": "#ffb3af",
        "inverse-surface": "#31302c",
        "on-background": "#1c1c18",
        "on-error": "#ffffff",
        "on-error-container": "#93000a",
        "on-primary": "#ffffff",
        "on-primary-container": "#b50021",
        "on-primary-fixed": "#410006",
        "on-primary-fixed-variant": "#930019",
        "on-secondary": "#ffffff",
        "on-secondary-container": "#656464",
        "on-secondary-fixed": "#1b1c1c",
        "on-secondary-fixed-variant": "#474747",
        "on-surface": "#1c1c18",
        "on-surface-variant": "#4b463f",
        "on-tertiary": "#ffffff",
        "on-tertiary-container": "#7e16d6",
        "on-tertiary-fixed": "#2c0051",
        "on-tertiary-fixed-variant": "#6700b5",
        "outline": "#7c766e",
        "outline-variant": "#cdc5bc",
        "primary": "#bf0024",
        "primary-container": "#ffc1be",
        "primary-fixed": "#ffdad8",
        "primary-fixed-dim": "#ffb3af",
        "secondary": "#5f5e5e",
        "secondary-container": "#e4e2e1",
        "secondary-fixed": "#e4e2e1",
        "secondary-fixed-dim": "#c8c6c6",
        "surface": "#fdf9f3",
        "surface-bright": "#fdf9f3",
        "surface-container": "#f1ede7",
        "surface-container-high": "#ece8e2",
        "surface-container-highest": "#e6e2dc",
        "surface-container-low": "#f7f3ed",
        "surface-container-lowest": "#ffffff",
        "surface-dim": "#ddd9d4",
        "surface-tint": "#bf0024",
        "surface-variant": "#e6e2dc",
        "tertiary": "#8422dc",
        "tertiary-container": "#e3c4ff",
        "tertiary-fixed": "#efdbff",
        "tertiary-fixed-dim": "#dcb8ff"
      },
      borderRadius: {
        "DEFAULT": "0px",
        "sm": "0px",
        "md": "0px",
        "lg": "0px",
        "xl": "0px",
        "2xl": "0px",
        "3xl": "0px",
        "full": "0px"
      },
      fontFamily: {
        "headline": ["Newsreader", "serif"],
        "body": ["Newsreader", "serif"],
        "label": ["Space Grotesk", "sans-serif"]
      }
    },
  },
  plugins: [
    forms,
    containerQueries
  ],
}
