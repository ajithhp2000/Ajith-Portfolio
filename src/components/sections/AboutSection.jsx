import {
  Box,
  Button,
  Chip,
  Container,
  Divider,
  Link,
  Typography,
} from "@mui/material";
import { profile, skillGroups } from "../../data/portfolio.js";

const featuredSkills = [
  ...skillGroups[0].items.slice(0, 3),
  ...skillGroups[1].items.slice(0, 2),
  "SQL Server",
  "Material UI",
];

const architectureLayers = [
  { name: "Client", technology: "React + TypeScript" },
  { name: "Application", technology: ".NET REST APIs" },
  { name: "Data", technology: "SQL Server" },
];

function ArchitectureOverview() {
  return (
    <Box
      component="section"
      aria-label="Application architecture: React frontend, .NET API, and SQL Server database"
      sx={{
        width: "min(100%, 430px)",
        mx: "auto",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, pb: 1.5, borderBottom: 1, borderColor: "divider" }}>
        <Box
          aria-hidden="true"
          sx={{ display: "flex", gap: 0.5 }}
        >
          {["#38c3e8", "#7255d6", "#50d2a0"].map((color) => (
            <Box
              key={color}
              sx={{ width: 7, height: 7, borderRadius: "50%", bgcolor: color }}
            />
          ))}
        </Box>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ fontFamily: "ui-monospace, SFMono-Regular, monospace", fontSize: 10 }}
        >
          system.map
        </Typography>
        <Box sx={{ flexGrow: 1 }} />
      </Box>

      <Box sx={{ my: 3.5 }}>
        <Typography variant="overline" color="primary.main" sx={{ fontSize: 9 }}>
          Application architecture
        </Typography>
        <Typography
          component="h2"
          variant="h5"
          sx={{ mt: 0.75, fontWeight: 600, letterSpacing: "-.045em", lineHeight: 1.2 }}
        >
          One product,
          <br />
          clearly connected.
        </Typography>
      </Box>

      <Box sx={{ borderTop: 1, borderColor: "divider" }}>
        {architectureLayers.map((layer, index) => (
          <Box
            key={layer.name}
            sx={{
              display: "grid",
              gridTemplateColumns: "14px minmax(0, 1fr) 7px",
              minHeight: 66,
              alignItems: "center",
              columnGap: 1.5,
              borderBottom: index < architectureLayers.length - 1 ? 1 : 0,
              borderColor: "divider",
            }}
          >
            <Box
              aria-hidden="true"
              sx={{
                width: 8,
                height: 8,
                justifySelf: "center",
                borderRadius: "50%",
                bgcolor: "primary.main",
                boxShadow: (muiTheme) => `0 0 10px ${muiTheme.palette.primary.main}80`,
              }}
            />
            <Box>
              <Typography display="block" variant="overline" color="text.secondary" sx={{ fontSize: 9, lineHeight: 1.4 }}>
                {layer.name}
              </Typography>
              <Typography variant="body2" sx={{ fontSize: 13, fontWeight: 600 }}>
                {layer.technology}
              </Typography>
            </Box>
            <Box
              aria-hidden="true"
              sx={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                bgcolor: "success.main",
                boxShadow: (muiTheme) => `0 0 12px ${muiTheme.palette.success.main}80`,
              }}
            />
          </Box>
        ))}
      </Box>

      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 2.5 }}>
        <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: "success.main" }} />
        <Typography
          variant="overline"
          color="text.secondary"
          sx={{ fontSize: 8 }}
        >
          Built for clarity, reliability & growth
        </Typography>
      </Box>
    </Box>
  );
}

export default function AboutSection() {
  return (
    <Container component="section" aria-labelledby="about-title" maxWidth={false} disableGutters>
      <Box
        sx={{
          position: "relative",
          my: { xs: 2, md: 3 },
          py: { xs: 2, md: 3 },
          backgroundImage: (muiTheme) =>
            muiTheme.palette.mode === "dark"
              ? "radial-gradient(ellipse at 96% 12%, rgba(32, 99, 174, .2) 0%, transparent 40%), radial-gradient(ellipse at 6% 74%, rgba(114, 85, 214, .12) 0%, transparent 36%)"
              : "radial-gradient(ellipse at 96% 12%, rgba(75, 156, 245, .14) 0%, transparent 40%), radial-gradient(ellipse at 6% 74%, rgba(108, 91, 214, .08) 0%, transparent 36%)",
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1.06fr) minmax(340px, .94fr)" },
            alignItems: "center",
            columnGap: { xs: 4, md: 8 },
            rowGap: { xs: 4, md: 2 },
            minHeight: { md: "min(680px, calc(100vh - 120px))" },
          }}
        >
          <Box sx={{ maxWidth: 650 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Box sx={{ width: "26px", height: "1px", bgcolor: "primary.main" }} />
              <Typography variant="overline" color="primary.main" sx={{ fontSize: 10 }}>
                About
              </Typography>
            </Box>

            <Typography
              variant="overline"
              display="block"
              color="text.secondary"
              sx={{ mt: { xs: 3, md: 4 }, mb: 1.5, fontSize: 10 }}
            >
              {profile.title} <Box component="span" color="primary.main">·</Box> {profile.location}
            </Typography>

            <Typography
              component="h1"
              id="about-title"
              variant="h2"
              sx={{
                fontSize: {
                  xs: "clamp(2.5rem, 12vw, 3.75rem)",
                  sm: "clamp(3.75rem, 6vw, 4.25rem)",
                  md: "clamp(3.5rem, 5vw, 4.25rem)",
                },
                lineHeight: 1.02,
              }}
            >
              Hi, I’m
              <Box
                component="span"
                sx={{
                  display: "block",
                  backgroundImage: (muiTheme) =>
                    muiTheme.palette.mode === "dark"
                      ? "linear-gradient(105deg, #7bdfff 0%, #82a2ff 55%, #c0a3ff 100%)"
                      : "linear-gradient(105deg, #155bb8 0%, #3c51ae 55%, #6944b6 100%)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {profile.name}.
              </Box>
            </Typography>

            <Typography
              variant="h5"
              sx={{
                maxWidth: 570,
                mt: 2,
                fontSize: { xs: 19, md: 24 },
                fontWeight: 550,
                lineHeight: 1.45,
              }}
            >
              I build digital products from interface to data.
            </Typography>
            <Typography color="text.secondary" sx={{ maxWidth: 570, mt: 1.5, fontSize: 15, lineHeight: 1.85 }}>
              A full-stack developer with 3+ years of experience creating
              responsive web applications. I connect React and TypeScript
              interfaces with .NET APIs and SQL Server to deliver reliable,
              easy-to-use products.
            </Typography>

            <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 2.5, mt: 3 }}>
              <Button
                component={Link}
                href={`mailto:${profile.email}`}
                variant="contained"
                disableElevation
                endIcon={<Box component="span" aria-hidden="true">↗</Box>}
                sx={{ minHeight: 46, px: 2.25, textTransform: "none", fontSize: 12, fontWeight: 600 }}
              >
                Let’s work together
              </Button>
              <Link
                href={profile.linkedIn}
                target="_blank"
                rel="noreferrer"
                underline="hover"
                color="text.primary"
                sx={{ fontSize: 12, fontWeight: 600 }}
              >
                LinkedIn ↗
              </Link>
            </Box>

            <Box sx={{ mt: 4 }}>
              <Typography
                variant="overline"
                color="text.secondary"
                sx={{ fontSize: 9 }}
              >
                What I work with
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 1.25 }}>
                {featuredSkills.map((skill) => (
                  <Chip
                    key={skill}
                    label={skill}
                    size="small"
                    variant="outlined"
                    sx={{ borderColor: "divider", color: "text.secondary", fontSize: 10 }}
                  />
                ))}
              </Box>
            </Box>
          </Box>

          <Box
            sx={{
              position: "relative",
              display: "grid",
              minHeight: { xs: 420, sm: 470 },
              placeItems: "center",
              "&::before, &::after": {
                position: "absolute",
                zIndex: 0,
                content: '""',
                border: 1,
                borderColor: "primary.main",
                borderRadius: "50%",
                opacity: 0.14,
              },
              "&::before": {
                width: { xs: "min(300px, calc(100vw - 48px))", sm: 390 },
                height: { xs: "min(300px, calc(100vw - 48px))", sm: 390 },
              },
              "&::after": {
                width: { xs: "min(235px, calc(100vw - 110px))", sm: 305 },
                height: { xs: "min(235px, calc(100vw - 110px))", sm: 305 },
              },
            }}
          >
            <Box sx={{ position: "relative", width: "min(100%, 430px)", py: 2.5 }}>
              <Typography
                variant="overline"
                color="text.secondary"
                sx={{ position: "absolute", zIndex: 2, top: 0, right: 0, fontSize: 8 }}
              >
                Thoughtful by design
              </Typography>
              <ArchitectureOverview />
              <Typography
                variant="overline"
                color="primary.main"
                sx={{ position: "absolute", zIndex: 2, bottom: 0, left: 0, fontSize: 8 }}
              >
                Interface → API → data
              </Typography>
            </Box>
          </Box>
        </Box>

        <Divider sx={{ mt: { xs: 2, md: 3 } }} />
        <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, justifyContent: "space-between", gap: 1.5, pt: 2 }}>
          <Typography variant="overline" color="text.secondary" sx={{ fontSize: 10 }}>
            Building for the web, one layer at a time.
          </Typography>
          <Link
            href={`mailto:${profile.email}`}
            underline="none"
            color="text.secondary"
            sx={{ fontSize: 10, "&:hover": { color: "primary.main" } }}
          >
            {profile.email} ↗
          </Link>
        </Box>
      </Box>
    </Container>
  );
}
