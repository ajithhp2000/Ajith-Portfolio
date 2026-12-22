import { Box, Button, Chip, Container, Divider, Link, Typography } from "@mui/material";
import SectionHeading from "../layout/SectionHeading.jsx";

const capabilities = [
  {
    title: "Legacy UI modernization",
    text: "Modernized legacy JavaScript and jQuery interfaces into a React single-page application with reusable components.",
    tags: ["React", "TypeScript", "Material UI"],
  },
  {
    title: "Full-stack feature delivery",
    text: "Delivered application features connecting responsive React interfaces, C#/.NET REST APIs, and SQL Server data.",
    tags: ["C#", ".NET", "REST", "SQL Server"],
  },
  {
    title: "Data-rich interfaces",
    text: "Built responsive, searchable data tables and dashboards, with attention to cross-browser behavior and testing.",
    tags: ["Jest", "Testing Library", "Git", "CI/CD"],
  },
];

export default function ProjectsSection() {
  return (
    <Container component="section" maxWidth={false} disableGutters sx={{ py: { xs: 5, md: 7 } }}>
      <SectionHeading
        label="Projects and capabilities"
        title="Work across"
        highlight="the full stack."
      />

      <Box sx={{ display: "flex", alignItems: { xs: "flex-start", sm: "center" }, justifyContent: "space-between", gap: 2, mb: 3 }}>
        <Typography color="text.secondary" sx={{ maxWidth: 620, fontSize: 13, lineHeight: 1.8 }}>
          Representative work based on my experience. I’ll add detailed case studies as projects are ready to share.
        </Typography>
        <Button
          component={Link}
          href="mailto:ajithhp2000@gmail.com"
          variant="outlined"
          endIcon={<Box component="span" aria-hidden="true">↗</Box>}
          sx={{ display: { xs: "none", sm: "inline-flex" }, flexShrink: 0 }}
        >
          Discuss a project
        </Button>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
          gap: { xs: 1.5, md: 2 },
        }}
      >
        {capabilities.map((item) => (
          <Box
            key={item.title}
            sx={{
              minHeight: { xs: 235, md: 300 },
              p: { xs: 3, md: 3.5 },
              border: 1,
              borderColor: "divider",
              borderRadius: 3,
              bgcolor: "background.paper",
              boxShadow: (muiTheme) =>
                muiTheme.palette.mode === "dark"
                  ? "0 14px 36px rgba(0, 0, 0, .12)"
                  : "0 14px 36px rgba(37, 75, 120, .06)",
              transition: "background-color .2s ease, border-color .2s ease, box-shadow .2s ease, transform .2s ease",
              "&:hover": {
                bgcolor: "action.hover",
                borderColor: "primary.main",
                boxShadow: "0 20px 46px rgba(19, 105, 212, .14)",
                transform: { md: "translateY(-4px)" },
              },
            }}
          >
            <Typography variant="h5" sx={{ mt: 1, mb: 2, fontSize: 22, fontWeight: 650 }}>
              {item.title}
            </Typography>
            <Typography color="text.secondary" sx={{ minHeight: { md: 78 }, fontSize: 13, lineHeight: 1.75 }}>
              {item.text}
            </Typography>
            <Divider sx={{ my: 2.5 }} />
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
              {item.tags.map((tag) => (
                <Chip key={tag} label={tag} size="small" variant="outlined" />
              ))}
            </Box>
          </Box>
        ))}
      </Box>
    </Container>
  );
}
