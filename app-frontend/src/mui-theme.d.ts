import "@mui/material/styles";

declare module "@mui/material/styles" {
  // 1. Extend the core theme options block to recognize nativeColor
  interface ThemeOptions {
    cssVariables?:
      | {
          colorSchemeSelector?: "class" | "data" | "media" | string;
          nativeColor?: boolean;
        }
      | boolean;
  }

  // 2. Map your custom flat properties safely
  interface Palette {
    primaryHover: string;
    accent: string;
    focus: string;
    focusRing: string;
    surfaceSecondary: string;
    surfaceTertiary: string;
    surfaceHover: string;
    surfaceSelected: string;
    surfaceSelectedHover: string;
    surfaceElevated: string;
    surfaceInput: string;
    messageSent: string;
    messageSentText: string;
    messageReceived: string;
    messageReceivedText: string;
    textMuted: string;
    textInverse: string;
    borderSubtle: string;
    online: string;
    dateSeparatorBg: string;
    dateSeparatorText: string;
    dateSeparatorBorder: string;
  }

  interface PaletteOptions extends Partial<Palette> {}
  interface ThemeVars extends Palette {}
}
