import { Box, Button, Container, Link, Typography } from "@mui/material";
import SectionHeading from "../layout/SectionHeading.jsx";
import { profile } from "../../data/portfolio.js";

export default function ContactSection() {
  return (
    <Container component="section" maxWidth={false} disableGutters sx={{ py: { xs: 7, md: 10 } }}>
      <SectionHeading
        label="Contact"
        title="Let’s make something"
        highlight="work."
      />

      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          px: { xs: 3, md: 5 },
          py: { xs: 6, md: 8 },
          border: 1,
          borderColor: "divider",
          borderRadius: 3,
          bgcolor: "background.paper",
          boxShadow: (theme) =>
            theme.palette.mode === "dark"
              ? "0 22px 64px rgba(0, 0, 0, .18)"
              : "0 22px 64px rgba(37, 75, 120, .08)",
          backgroundImage: (theme) =>
            `radial-gradient(ellipse at 90% 20%, ${theme.palette.primary.main}24, transparent 42%), radial-gradient(ellipse at 0% 100%, ${theme.palette.secondary.main}12, transparent 38%)`,
        }}
      >
        <Typography variant="overline" color="primary.main">
          Have a project in mind?
        </Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 560, mb: 4, lineHeight: 1.8 }}>
          I’m available for full-stack development roles and projects involving React, .NET, REST APIs, and SQL Server.
        </Typography>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>
          <Button
            component={Link}
            href={`mailto:${profile.email}`}
            variant="contained"
            disableElevation
            endIcon={<Box component="span" aria-hidden="true">↗</Box>}
          >
            {profile.email}
          </Button>
          <Button
            component={Link}
            href={profile.linkedIn}
            target="_blank"
            rel="noreferrer"
            variant="outlined"
            endIcon={<Box component="span" aria-hidden="true">↗</Box>}
          >
            LinkedIn
          </Button>
          <Button
            component={Link}
            href={`tel:${profile.phone.replace(/\s/g, "")}`}
            variant="text"
          >
            {profile.phone}
          </Button>
        </Box>
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          gap: 1,
          mt: 3,
          color: "text.secondary",
          fontSize: 11,
        }}
      >
        <span>{profile.location}</span>
        <span>Open to full-stack opportunities</span>
      </Box>
    </Container>
  );
}
