"use client";
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  // Modern configuration flags to accept native browser CSS variables 🚀
  cssVariables: {
    colorSchemeSelector: "class", // Automatically syncs with Tailwind's .dark system
    nativeColor: true, // Bypasses JS manipulation to resolve the 'Unsupported var' error
  },
  palette: {
    primary: {
      main: "var(--primary)",
    },
    background: {
      default: "var(--background)",
      paper: "var(--surface)",
    },
    text: {
      primary: "var(--text-primary)",
      secondary: "var(--text-secondary)",
    },
    divider: "var(--border)",
    success: { main: "var(--success)" },
    error: { main: "var(--error)" },
    warning: { main: "var(--warning)" },
  },
  colorSchemes: {
    light: {
      palette: {
        primaryHover: "var(--primary-hover)",
        accent: "var(--accent)",
        focus: "var(--focus)",
        focusRing: "var(--focus-ring)",
        surfaceSecondary: "var(--surface-secondary)",
        surfaceTertiary: "var(--surface-tertiary)",
        surfaceHover: "var(--surface-hover)",
        surfaceSelected: "var(--surface-selected)",
        surfaceSelectedHover: "var(--surface-selected-hover)",
        surfaceElevated: "var(--surface-elevated)",
        surfaceInput: "var(--surface-input)",
        messageSent: "var(--message-sent)",
        messageSentText: "var(--message-sent-text)",
        messageReceived: "var(--message-received)",
        messageReceivedText: "var(--message-received-text)",
        textMuted: "var(--text-muted)",
        textInverse: "var(--text-inverse)",
        borderSubtle: "var(--border-subtle)",
        online: "var(--online)",
        dateSeparatorBg: "var(--date-separator-bg)",
        dateSeparatorText: "var(--date-separator-text)",
        dateSeparatorBorder: "var(--date-separator-border)",
      },
    },
  },
});

export default theme;
