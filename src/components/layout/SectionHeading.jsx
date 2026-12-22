import { Box, Typography } from "@mui/material";

export default function SectionHeading({ label, title, highlight }) {
  return (
    <Box sx={{ mb: { xs: 4, md: 5 } }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
        <Box sx={{ width: "26px", height: "1px", bgcolor: "primary.main" }} />
        <Typography variant="overline" color="primary.main" sx={{ fontSize: 10 }}>
          {label}
        </Typography>
      </Box>
      <Typography
        component="h1"
        variant="h2"
        sx={{ maxWidth: 820, fontSize: { xs: 36, sm: 48, md: 56 }, lineHeight: 1.12 }}
      >
        {title}{" "}
        {highlight && (
          <Box
            component="span"
            sx={{
              backgroundImage: (muiTheme) =>
                muiTheme.palette.mode === "dark"
                  ? "linear-gradient(105deg, #7bdfff 0%, #82a2ff 55%, #c0a3ff 100%)"
                  : "linear-gradient(105deg, #155bb8 0%, #3c51ae 55%, #6944b6 100%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {highlight}
          </Box>
        )}
      </Typography>
    </Box>
  );
}
