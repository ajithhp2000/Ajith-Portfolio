import { Box, Chip, Container, Paper, Stack, Typography } from "@mui/material";
import SectionHeading from "../layout/SectionHeading.jsx";
import { certifications, education, experience } from "../../data/portfolio.js";

export default function ExperienceSection() {
  return (
    <Container component="section" maxWidth={false} disableGutters sx={{ py: { xs: 5, md: 7 } }}>
      <SectionHeading
        label="Experience"
        title="Growing through"
        highlight="hands-on work."
      />

      <Stack spacing={{ xs: 1.5, md: 2 }}>
        {experience.map((item) => (
          <Paper
            component="article"
            variant="outlined"
            key={`${item.role}-${item.period}`}
            sx={{
              position: "relative",
              overflow: "hidden",
              p: { xs: 2.5, md: 3.5 },
              borderRadius: 3,
              bgcolor: "background.paper",
              boxShadow: (muiTheme) =>
                muiTheme.palette.mode === "dark"
                  ? "0 14px 36px rgba(0, 0, 0, .12)"
                  : "0 14px 36px rgba(37, 75, 120, .06)",
              "&::before": {
                position: "absolute",
                inset: "0 auto 0 0",
                width: 3,
                content: '""',
                backgroundImage: "linear-gradient(180deg, #38c3e8, #7255d6)",
              },
            }}
          >
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "220px minmax(0, 1fr)" },
                gap: { xs: 2.5, md: 5 },
              }}
            >
              <Box>
                <Chip
                  label={item.period}
                  size="small"
                  variant="outlined"
                  sx={{ mb: 1.5, borderColor: "divider", fontSize: 10 }}
                />
                <Typography variant="body2" color="text.secondary" sx={{ fontSize: 11 }}>
                  {item.location}
                </Typography>
              </Box>
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 650, fontSize: { xs: 22, md: 25 } }}>
                  {item.role}
                </Typography>
                {item.context && (
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, fontSize: 12 }}>
                    {item.context}
                  </Typography>
                )}
                <Typography color="primary.main" sx={{ mt: 0.5, mb: 2.5, fontSize: 13, fontWeight: 600 }}>
                  {item.company}
                </Typography>
                <Stack component="ul" spacing={1} sx={{ m: 0, pl: 2.5, color: "text.secondary" }}>
                  {item.highlights.map((highlight) => (
                    <Typography component="li" variant="body2" key={highlight} sx={{ fontSize: 13, lineHeight: 1.75 }}>
                      {highlight}
                    </Typography>
                  ))}
                </Stack>
              </Box>
            </Box>
          </Paper>
        ))}
      </Stack>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: { xs: 4, md: 8 },
          mt: { xs: 5, md: 7 },
          pt: 4,
          borderTop: 1,
          borderColor: "divider",
        }}
      >
        <Paper variant="outlined" sx={{ p: { xs: 2.5, md: 3 }, borderRadius: 3, bgcolor: "background.paper" }}>
          <Typography variant="overline" color="primary.main">
            Education
          </Typography>
          <Typography variant="h6" sx={{ mt: 1.5, fontSize: 16, fontWeight: 650 }}>
            {education.institution}
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 0.75, fontSize: 13 }}>
            {education.qualification}
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 0.5, fontSize: 12 }}>
            {education.period} · {education.result}
          </Typography>
        </Paper>
        <Paper variant="outlined" sx={{ p: { xs: 2.5, md: 3 }, borderRadius: 3, bgcolor: "background.paper" }}>
          <Typography variant="overline" color="primary.main">
            Certifications
          </Typography>
          <Stack spacing={1.5} sx={{ mt: 1.5 }}>
            {certifications.map((certification) => (
              <Typography key={certification} color="text.secondary" sx={{ fontSize: 13 }}>
                {certification}
              </Typography>
            ))}
          </Stack>
        </Paper>
      </Box>
    </Container>
  );
}
