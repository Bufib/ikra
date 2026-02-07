/**
 * Theme colors for the app in light and dark mode.
 * Access via Colors[colorScheme].propertyName
 */

import { Platform } from "react-native";

export const Colors = {
  light: {
    // ── Base ──────────────────────────────
    text: "#1A1D23",
    background: "#F5F6FA",
    tint: "#2563EB",
    icon: "#7C8494",
    tabIconDefault: "#7C8494",
    tabIconSelected: "#2563EB",

    // ── Screen ────────────────────────────
    screenBackground: "#F0F1F6",

    // ── Header ────────────────────────────
    headerBackground: "#1E293B",
    headerText: "#FFFFFF",
    headerSubtext: "rgba(255,255,255,0.6)",
    headerDecoration: "rgba(255,255,255,0.04)",

    // ── Accent ────────────────────────────
    accent: "#2563EB",
    accentSoft: "rgba(37,99,235,0.08)",
    accentText: "#2563EB",

    // ── Surface / Cards ───────────────────
    surface: "#FFFFFF",
    surfaceElevated: "#FAFBFD",
    border: "rgba(0,0,0,0.07)",
    cardShadow: "rgba(30,41,59,0.08)",

    // ── Text Hierarchy ────────────────────
    textPrimary: "#1A1D23",
    textSecondary: "#5A6070",
    textTertiary: "#8E95A5",

    // ── Roadmap Path ──────────────────────
    pathLine: "rgba(37,99,235,0.15)",
    pathLineDashed: "rgba(37,99,235,0.1)",
    milestoneBorder: "#2563EB",
    milestoneBackground: "#FFFFFF",
    waypointFill: "#2563EB",
    waypointBorder: "#FFFFFF",
    waypointRing: "rgba(37,99,235,0.12)",

    // ── Badges / Pills ────────────────────
    badgeBackground: "rgba(37,99,235,0.08)",
    badgeText: "#2563EB",

    // ── Misc ──────────────────────────────
    divider: "rgba(0,0,0,0.05)",
    chevron: "#8E95A5",
    statPillBackground: "rgba(255,255,255,0.1)",
    statPillBorder: "rgba(255,255,255,0.12)",
    flagAccent: "#F59E0B",
  },

  dark: {
    // ── Base ──────────────────────────────
    text: "#E4E7ED",
    background: "#0F1117",
    tint: "#60A5FA",
    icon: "#6B7385",
    tabIconDefault: "#6B7385",
    tabIconSelected: "#60A5FA",

    // ── Screen ────────────────────────────
    screenBackground: "#0C0E14",

    // ── Header ────────────────────────────
    headerBackground: "#141820",
    headerText: "#F0F2F8",
    headerSubtext: "rgba(240,242,248,0.5)",
    headerDecoration: "rgba(240,242,248,0.03)",

    // ── Accent ────────────────────────────
    accent: "#60A5FA",
    accentSoft: "rgba(96,165,250,0.08)",
    accentText: "#60A5FA",

    // ── Surface / Cards ───────────────────
    surface: "#1A1E28",
    surfaceElevated: "#1E2330",
    border: "rgba(255,255,255,0.06)",
    cardShadow: "rgba(0,0,0,0.4)",

    // ── Text Hierarchy ────────────────────
    textPrimary: "#E4E7ED",
    textSecondary: "#8A90A0",
    textTertiary: "#5C6270",

    // ── Roadmap Path ──────────────────────
    pathLine: "rgba(96,165,250,0.18)",
    pathLineDashed: "rgba(96,165,250,0.1)",
    milestoneBorder: "#60A5FA",
    milestoneBackground: "#1A1E28",
    waypointFill: "#60A5FA",
    waypointBorder: "#1A1E28",
    waypointRing: "rgba(96,165,250,0.1)",

    // ── Badges / Pills ────────────────────
    badgeBackground: "rgba(96,165,250,0.1)",
    badgeText: "#60A5FA",

    // ── Misc ──────────────────────────────
    divider: "rgba(255,255,255,0.05)",
    chevron: "#5C6270",
    statPillBackground: "rgba(255,255,255,0.06)",
    statPillBorder: "rgba(255,255,255,0.08)",
    flagAccent: "#FBBF24",
  },
};

// ─── Level accent colors for per-group visual distinction ───
export const LevelAccents = [
  { bg: "#EFF6FF", text: "#2563EB", darkBg: "rgba(37,99,235,0.12)", darkText: "#60A5FA" },
  { bg: "#F0FDF4", text: "#16A34A", darkBg: "rgba(22,163,74,0.12)", darkText: "#4ADE80" },
  { bg: "#FFFBEB", text: "#D97706", darkBg: "rgba(217,119,6,0.12)", darkText: "#FBBF24" },
  { bg: "#FEF2F2", text: "#DC2626", darkBg: "rgba(220,38,38,0.12)", darkText: "#F87171" },
  { bg: "#F5F3FF", text: "#7C3AED", darkBg: "rgba(124,58,237,0.12)", darkText: "#A78BFA" },
  { bg: "#FFF1F2", text: "#E11D48", darkBg: "rgba(225,29,72,0.12)", darkText: "#FB7185" },
  { bg: "#ECFEFF", text: "#0891B2", darkBg: "rgba(8,145,178,0.12)", darkText: "#22D3EE" },
  { bg: "#FEF9C3", text: "#A16207", darkBg: "rgba(161,98,7,0.12)", darkText: "#FACC15" },
];

export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});