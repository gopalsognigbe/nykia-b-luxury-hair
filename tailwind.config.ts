import type { Config } from "tailwindcss";

const config: Config = {
  theme: {
    extend: {
      colors: {
        surface: "#fef8f3",
        "surface-dim": "#ded9d4",
        "surface-bright": "#fef8f3",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f8f3ee",
        "surface-container": "#f2ede8",
        "surface-container-high": "#ece7e2",
        "surface-container-highest": "#e6e2dd",
        "on-surface": "#1d1b19",
        "on-surface-variant": "#444748",
        "inverse-surface": "#32302d",
        "inverse-on-surface": "#f5f0eb",
        outline: "#747878",
        "outline-variant": "#c4c7c7",
        "surface-tint": "#5f5e5e",
        primary: "#000000",
        "on-primary": "#ffffff",
        "primary-container": "#1c1b1b",
        "on-primary-container": "#858383",
        "inverse-primary": "#c8c6c5",
        secondary: "#685d4c",
        "on-secondary": "#ffffff",
        "secondary-container": "#eeddc8",
        "on-secondary-container": "#6c6150",
        tertiary: "#735c00",
        "on-tertiary": "#ffffff",
        "tertiary-container": "#cca730",
        "on-tertiary-container": "#4f3e00",
        error: "#ba1a1a",
        "on-error": "#ffffff",
        "error-container": "#ffdad6",
        "on-error-container": "#93000a",
        "primary-fixed": "#e5e2e1",
        "primary-fixed-dim": "#c8c6c5",
        "on-primary-fixed": "#1c1b1b",
        "on-primary-fixed-variant": "#474746",
        "secondary-fixed": "#f0e0cb",
        "secondary-fixed-dim": "#d4c4b0",
        "on-secondary-fixed": "#221a0d",
        "on-secondary-fixed-variant": "#504536",
        "tertiary-fixed": "#ffe088",
        "tertiary-fixed-dim": "#e9c349",
        "on-tertiary-fixed": "#241a00",
        "on-tertiary-fixed-variant": "#574500",
        background: "#fef8f3",
        "on-background": "#1d1b19",
        "surface-variant": "#e6e2dd",
        "pure-white": "#FFFFFF",
        "soft-gold": "#F2E6C3",
        "deep-gold": "#B38F2D",
      },
      fontFamily: {
        headline: ["var(--font-headline)", "EB Garamond", "serif"],
        body: ["var(--font-body)", "Manrope", "sans-serif"],
      },
      fontSize: {
        "display-lg": [
          "64px",
          {
            lineHeight: "72px",
            letterSpacing: "-0.02em",
            fontWeight: "500",
          },
        ],
        "headline-lg": [
          "40px",
          {
            lineHeight: "48px",
            fontWeight: "500",
          },
        ],
        "headline-lg-mobile": [
          "32px",
          {
            lineHeight: "40px",
            fontWeight: "500",
          },
        ],
        "headline-md": [
          "32px",
          {
            lineHeight: "40px",
            fontWeight: "400",
          },
        ],
        "headline-sm": [
          "24px",
          {
            lineHeight: "32px",
            fontWeight: "400",
          },
        ],
        "body-lg": [
          "18px",
          {
            lineHeight: "28px",
            fontWeight: "400",
          },
        ],
        "body-md": [
          "16px",
          {
            lineHeight: "24px",
            fontWeight: "400",
          },
        ],
        "label-md": [
          "14px",
          {
            lineHeight: "20px",
            letterSpacing: "0.05em",
            fontWeight: "600",
          },
        ],
        caption: [
          "12px",
          {
            lineHeight: "16px",
            fontWeight: "400",
          },
        ],
      },
      borderRadius: {
        sm: "0.125rem",
        DEFAULT: "0.25rem",
        md: "0.375rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px",
      },
      spacing: {
        unit: "8px",
        gutter: "24px",
        "margin-desktop": "64px",
        "margin-mobile": "20px",
        "stack-lg": "48px",
        "stack-md": "24px",
        "stack-sm": "12px",
        "container-max": "1280px",
      },
      boxShadow: {
        ambient:
          "0 10px 40px -10px rgba(0,0,0,0.05), 0 4px 10px -5px rgba(212,175,55,0.05)",
        "ambient-hover":
          "0 20px 40px -10px rgba(0,0,0,0.08), 0 8px 16px -8px rgba(212,175,55,0.1)",
      },
    },
  },
};

export default config;
