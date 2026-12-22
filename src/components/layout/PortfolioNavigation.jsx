import { Box, Button, ButtonBase, Typography } from "@mui/material";
import { profile } from "../../data/portfolio.js";

export const portfolioSections = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export default function PortfolioNavigation({
  activeSection,
  onSectionChange,
  themeMode,
  onThemeToggle,
}) {
  const isDark = themeMode === "dark";

  return (
    <Box
      component="aside"
      sx={{
        position: { xs: "fixed", lg: "sticky" },
        top: { lg: 0 },
        bottom: { xs: 0, lg: "auto" },
        left: { xs: 0, lg: "auto" },
        zIndex: { xs: 1200, lg: 1 },
        display: "flex",
        width: { xs: "100%", lg: 260 },
        height: { xs: "auto", lg: "100vh" },
        flexDirection: { xs: "row", lg: "column" },
        alignItems: { xs: "center", lg: "stretch" },
        justifyContent: { xs: "space-around", lg: "flex-start" },
        gap: { xs: 0.5, lg: 0 },
        px: { xs: 1, lg: 3 },
        py: { xs: 1, lg: 3 },
        pb: { xs: "calc(.5rem + env(safe-area-inset-bottom))", lg: 3 },
        borderTop: { xs: 1, lg: 0 },
        borderRight: { xs: 0, lg: 1 },
        borderColor: "divider",
        bgcolor: (muiTheme) =>
          muiTheme.palette.mode === "dark"
            ? "rgba(7, 17, 31, .94)"
            : "rgba(248, 250, 255, .96)",
        backdropFilter: "blur(18px)",
        boxShadow: {
          xs: "0 -12px 32px rgba(0, 0, 0, .14)",
          lg: "none",
        },
      }}
    >
      <Box sx={{ display: { xs: "none", lg: "block" } }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 4 }}>
          <Box
            aria-hidden="true"
            sx={{
              display: "grid",
              width: 42,
              height: 42,
              flexShrink: 0,
              placeItems: "center",
              borderRadius: 2.5,
              color: "#fff",
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "-.04em",
              backgroundImage: "linear-gradient(135deg, #2563eb 0%, #08a3c7 58%, #8a64e8 100%)",
              boxShadow: "0 6px 20px rgba(37, 99, 235, .28)",
            }}
          >
            AH
          </Box>
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, lineHeight: 1.2, letterSpacing: "-.03em" }}>
              {profile.name}
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ fontSize: 10 }}>
              {profile.title}
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            display: { xs: "none", lg: "flex" },
            alignItems: "center",
            gap: 1,
            px: 1.25,
            py: 1,
            mb: 4,
            border: 1,
            borderColor: "divider",
            borderRadius: 2,
            bgcolor: "background.paper",
          }}
        >
          <Box
            aria-hidden="true"
            sx={{
              width: 7,
              height: 7,
              flexShrink: 0,
              borderRadius: "50%",
              bgcolor: "success.main",
              boxShadow: (muiTheme) => `0 0 12px ${muiTheme.palette.success.main}80`,
            }}
          />
          <Typography variant="caption" color="text.secondary" sx={{ fontSize: 10 }}>
            Open to full-stack opportunities
          </Typography>
        </Box>
        <Typography variant="overline" color="text.secondary" sx={{ pl: 1.5, fontSize: 9 }}>
          Explore
        </Typography>
      </Box>

      <Box
        component="nav"
        aria-label="Portfolio sections"
        sx={{
          display: "flex",
          width: { xs: "100%", lg: "auto" },
          flexDirection: { xs: "row", lg: "column" },
          justifyContent: { xs: "space-between", lg: "flex-start" },
          gap: { xs: 0.25, lg: 0.75 },
          mt: { lg: 1 },
        }}
      >
        {portfolioSections.map((section) => {
          const isActive = activeSection === section.id;

          return (
            <ButtonBase
              key={section.id}
              type="button"
              onClick={() => onSectionChange(section.id)}
              aria-current={isActive ? "page" : undefined}
              sx={{
                position: "relative",
                display: "flex",
                minWidth: 0,
                minHeight: { xs: 48, lg: 46 },
                flex: { xs: "1 1 0", lg: "0 0 auto" },
                flexDirection: { xs: "column", lg: "row" },
                justifyContent: { xs: "center", lg: "flex-start" },
                gap: { xs: 0.25, lg: 1.5 },
                px: { xs: 0.25, lg: 1.5 },
                py: { xs: 0.5, lg: 1.25 },
                borderRadius: { xs: 1.5, lg: 2 },
                color: isActive ? "primary.main" : "text.secondary",
                bgcolor: isActive ? "action.selected" : "transparent",
                transition: "color .2s ease, background-color .2s ease",
                "&::before": isActive
                  ? {
                      position: "absolute",
                      left: { xs: "50%", lg: 0 },
                      top: { xs: 0, lg: "50%" },
                      width: { xs: 20, lg: 2 },
                      height: { xs: 2, lg: 20 },
                      borderRadius: 99,
                      content: '""',
                      backgroundImage: "linear-gradient(180deg, #38c3e8, #7255d6)",
                      transform: { xs: "translateX(-50%)", lg: "translateY(-50%)" },
                    }
                  : {},
                "&:hover": {
                  color: "primary.main",
                  bgcolor: "action.hover",
                },
              }}
            >
              <Typography
                component="span"
                sx={{
                  overflow: "hidden",
                  maxWidth: "100%",
                  color: "inherit",
                  fontSize: { xs: 9, sm: 10, lg: 13 },
                  fontWeight: isActive ? 650 : 500,
                  lineHeight: 1.2,
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {section.label}
              </Typography>
            </ButtonBase>
          );
        })}
      </Box>

      <Box sx={{ display: { xs: "none", lg: "block" }, flexGrow: 1 }} />
      <Box sx={{ display: { xs: "none", lg: "block" }, pt: 2 }}>
        <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 1.5, fontSize: 10 }}>
          {profile.location}
        </Typography>
        <ThemeToggleButton
          isDark={isDark}
          onToggle={onThemeToggle}
          mobile={false}
        />
      </Box>
      <Box sx={{ display: { xs: "block", lg: "none" } }}>
        <ThemeToggleButton
          isDark={isDark}
          onToggle={onThemeToggle}
          mobile
        />
      </Box>
    </Box>
  );
}

function ThemeToggleButton({ isDark, onToggle, mobile }) {
  return (
    <Button
      variant="outlined"
      color="primary"
      onClick={onToggle}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      aria-pressed={isDark}
      sx={{
        ...(mobile
          ? {
              position: "fixed",
              right: 2,
              bottom: "calc(76px + env(safe-area-inset-bottom))",
              zIndex: 1201,
              width: 44,
              minWidth: 44,
              height: 44,
              p: 0,
              borderRadius: "50%",
              boxShadow: "0 8px 24px rgba(0, 0, 0, .2)",
            }
          : {
              width: "100%",
              justifyContent: "flex-start",
              borderColor: "divider",
              bgcolor: "background.paper",
              "&:hover": { borderColor: "primary.main", bgcolor: "action.hover" },
            }),
      }}
    >
      <Box component="span" aria-hidden="true">
        {isDark ? "☀" : "☾"}
      </Box>
      {!mobile && (
        <Box component="span" sx={{ ml: 1 }}>
          {isDark ? "Light mode" : "Dark mode"}
        </Box>
      )}
    </Button>
  );
}
