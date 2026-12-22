import { useEffect, useMemo, useState } from "react";
import { Box, Container, CssBaseline } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import AboutSection from "./components/sections/AboutSection.jsx";
import ContactSection from "./components/sections/ContactSection.jsx";
import ExperienceSection from "./components/sections/ExperienceSection.jsx";
import ProjectsSection from "./components/sections/ProjectsSection.jsx";
import SkillsSection from "./components/sections/SkillsSection.jsx";
import PortfolioNavigation, {
  portfolioSections,
} from "./components/layout/PortfolioNavigation.jsx";
import createAppTheme from "./theme/index.js";

const sections = {
  about: AboutSection,
  projects: ProjectsSection,
  experience: ExperienceSection,
  skills: SkillsSection,
  contact: ContactSection,
};

export default function Portfolio() {
  const [themeMode, setThemeMode] = useState(
    () => window.localStorage.getItem("portfolio-theme") || "dark",
  );
  const [activeSection, setActiveSection] = useState("about");

  const theme = useMemo(() => createAppTheme(themeMode), [themeMode]);
  const ActiveSection = sections[activeSection];
  const activeSectionLabel =
    portfolioSections.find((section) => section.id === activeSection)?.label ??
    "Portfolio";

  const handleSectionChange = (section) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    window.localStorage.setItem("portfolio-theme", themeMode);
  }, [themeMode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "minmax(0, 1fr)", lg: "260px minmax(0, 1fr)" },
          minHeight: "100vh",
          color: "text.primary",
        }}
      >
        <PortfolioNavigation
          activeSection={activeSection}
          onSectionChange={handleSectionChange}
          themeMode={themeMode}
          onThemeToggle={() =>
            setThemeMode((currentMode) =>
              currentMode === "dark" ? "light" : "dark",
            )
          }
        />
        <Box
          component="main"
          sx={{
            minWidth: 0,
            px: { xs: 2, sm: 3, md: 4, lg: 6 },
            pt: { xs: 3, md: 5 },
            pb: {
              xs: "calc(100px + env(safe-area-inset-bottom))",
              md: 6,
            },
          }}
        >
          <Container maxWidth="lg" disableGutters>
            <Box
              id="portfolio-panel"
              role="region"
              aria-label={`${activeSectionLabel} section`}
              tabIndex={-1}
              sx={{ outline: "none" }}
            >
              <ActiveSection />
            </Box>
          </Container>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
