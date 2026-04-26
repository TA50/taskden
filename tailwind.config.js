/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    './src/renderer/index.html',
    './src/renderer/src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // VS Code Dark+ inspired colors
        "vsc-bg-deep": "var(--bg-deep)",
        "vsc-bg-panel": "var(--bg-panel)",
        "vsc-bg-hover": "var(--bg-hover)",
        "vsc-border": "var(--border-separator)",
        "vsc-accent": "var(--accent-blue)",
        "vsc-text": "var(--text-default)",
        "vsc-text-sec": "var(--text-secondary)",
        "vsc-error": "var(--error-red)",
        "vsc-warning": "var(--warning-yellow)",
        "vsc-success": "var(--success-green)",
        "vsc-info": "var(--info-blue)",

        // Theme variables mapped to Tailwind classes
        main: "var(--bg-main)",
        sidebar: "var(--bg-sidebar)",
        surface: "var(--bg-surface)",
        "surface-hover": "var(--bg-surface-hover)",
        "surface-active": "var(--bg-surface-active)",
        
        "border-default": "var(--border-default)",
        "border-muted": "var(--border-muted)",
        "border-subtle": "var(--border-subtle)",
        
        "text-primary": "var(--text-primary)",
        "text-secondary": "var(--text-secondary)",
        "text-muted": "var(--text-muted)",
        "text-tertiary": "var(--text-tertiary)",
        "text-quaternary": "var(--text-quaternary)",
        
        accent: "var(--accent-color)",
        "accent-hover": "var(--accent-hover)",
        warning: "var(--warning-color)",
        "warning-muted": "var(--warning-color-muted)",
        error: "var(--error-color)",
      },
      borderRadius: {
        DEFAULT: "0px",
        sm: "2px",
        md: "4px",
        lg: "6px",
        island: "var(--island-border-radius)",
        full: "9999px"
      },
      boxShadow: {
        island: "var(--island-shadow)",
      },
      spacing: {
        md: "16px",
        lg: "24px",
        sm: "8px",
        xs: "4px",
        xl: "32px",
        gutter: "12px",
        unit: "4px"
      },
      fontFamily: {
        "body-sm": ["Inter", "sans-serif"],
        "label-caps": ["Inter", "sans-serif"],
        "headline-lg": ["Space Grotesk", "sans-serif"],
        "code-md": ["'Fira Code'", "monospace"],
        "body-md": ["Inter", "sans-serif"],
        "headline-md": ["Space Grotesk", "sans-serif"],
        headline: ["Space Grotesk", "sans-serif"],
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
        label: ["Inter", "sans-serif"]
      },
      fontSize: {
        "body-sm": ["12px", {lineHeight: "16px", fontWeight: "400"}],
        "label-caps": ["10px", {lineHeight: "12px", letterSpacing: "0.05em", fontWeight: "700"}],
        "headline-lg": ["24px", {lineHeight: "32px", letterSpacing: "-0.02em", fontWeight: "700"}],
        "code-md": ["13px", {lineHeight: "18px", fontWeight: "400"}],
        "body-md": ["13px", {lineHeight: "20px", fontWeight: "400"}],
        "headline-md": ["16px", {lineHeight: "24px", fontWeight: "600"}]
      }
    }
  },
  plugins: [require("tailwindcss-animate")],
}
