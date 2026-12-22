import { createTheme } from "@mui/material/styles";

export default function createAppTheme(mode) {
  const isDark = mode === "dark";
  const background = isDark ? "#07111f" : "#f4f8ff";
  const primary = isDark ? "#68b7ff" : "#125cca";

  return createTheme({
    palette: {
      mode,
      primary: {
        main: primary,
        light: isDark ? "#a7e7ff" : "#3986e8",
        dark: isDark ? "#2685d4" : "#0b438f",
        contrastText: "#ffffff",
      },
      secondary: { main: isDark ? "#a78bfa" : "#7255d6" },
      success: { main: isDark ? "#50d2a0" : "#16845e" },
      background: isDark
        ? { default: background, paper: "#0d1b2c" }
        : { default: background, paper: "#ffffff" },
      text: isDark
        ? { primary: "#f4f7fb", secondary: "#a4afbf" }
        : { primary: "#172033", secondary: "#5c687b" },
      divider: isDark ? "rgba(174, 207, 240, 0.14)" : "#dce6f3",
    },
    shape: { borderRadius: 12 },
    typography: {
      fontFamily: '"Inter", sans-serif',
      h2: {
        fontFamily: '"Space Grotesk", "Inter", sans-serif',
        fontWeight: 650,
        letterSpacing: "-.055em",
      },
      h1: {
        fontFamily: '"Space Grotesk", "Inter", sans-serif',
        fontWeight: 650,
        letterSpacing: "-.055em",
      },
      overline: {
        fontFamily: '"Inter", sans-serif',
        fontWeight: 600,
        letterSpacing: ".02em",
        textTransform: "none",
      },
      button: { textTransform: "none", fontWeight: 600 },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: background,
            backgroundImage: isDark
              ? "radial-gradient(ellipse at 14% 0%, rgba(32, 99, 174, .24) 0%, transparent 42%), radial-gradient(ellipse at 92% 18%, rgba(30, 117, 168, .17) 0%, transparent 38%), linear-gradient(155deg, #07111f 0%, #08172a 55%, #07111f 100%)"
              : "radial-gradient(ellipse at 12% 0%, rgba(75, 156, 245, .12) 0%, transparent 40%), radial-gradient(ellipse at 94% 16%, rgba(108, 91, 214, .08) 0%, transparent 36%), #f4f8ff",
            backgroundAttachment: "fixed",
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: { minHeight: 42, borderRadius: 999, textTransform: "none" },
          containedPrimary: {
            color: "#ffffff",
            backgroundColor: "#1768f2",
            backgroundImage: "linear-gradient(110deg, #1768f2 0%, #12b8d2 100%)",
            boxShadow: "0 8px 24px rgba(23, 104, 242, .3)",
            transition: "background-image .2s ease, box-shadow .2s ease, transform .2s ease",
            "&:hover": {
              backgroundColor: "#2578ff",
              backgroundImage: "linear-gradient(110deg, #2578ff 0%, #20c9df 100%)",
              boxShadow: "0 10px 28px rgba(23, 104, 242, .4)",
              transform: "translateY(-1px)",
            },
          },
        },
      },
      MuiTab: {
        styleOverrides: {
          root: {
            "&.Mui-selected": { color: primary },
          },
        },
      },
      MuiTabs: {
        styleOverrides: {
          indicator: {
            backgroundImage: "linear-gradient(90deg, #2563eb 0%, #38c3e8 100%)",
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          outlined: { backgroundImage: "none" },
        },
      },
    },
  });
}
