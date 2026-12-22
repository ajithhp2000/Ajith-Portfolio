import { Box, Container, Divider, Typography } from "@mui/material";
import SectionHeading from "../layout/SectionHeading.jsx";
import { skillGroups } from "../../data/portfolio.js";

export default function SkillsSection() {
  return (
    <Container component="section" maxWidth={false} disableGutters sx={{ py: { xs: 5, md: 7 } }}>
      <SectionHeading
        label="Technical skills"
        title="Tools across the"
        highlight="full stack."
      />

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))" },
          gap: { xs: 1.5, md: 2 },
        }}
      >
        {skillGroups.map((group) => (
          <Box
            key={group.title}
            sx={{
              minHeight: 205,
              p: { xs: 2.5, md: 3.5 },
              border: 1,
              borderColor: "divider",
              borderRadius: 3,
              bgcolor: "background.paper",
              boxShadow: (muiTheme) =>
                muiTheme.palette.mode === "dark"
                  ? "0 14px 36px rgba(0, 0, 0, .1)"
                  : "0 14px 36px rgba(37, 75, 120, .05)",
            }}
          >
            <Typography variant="h5" sx={{ mb: 2.5, fontWeight: 650 }}>
              {group.title}
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              {group.items.map((item) => (
                <Box
                  key={item}
                  component="span"
                  sx={{
                    px: 1.25,
                    py: 0.75,
                    border: 1,
                    borderColor: "divider",
                    borderRadius: 1.5,
                    color: "text.secondary",
                    fontSize: 11,
                  }}
                >
                  {item}
                </Box>
              ))}
            </Box>
          </Box>
        ))}
      </Box>
      <Divider sx={{ mt: 5 }} />
    </Container>
  );
}
