import { useEffect, useState } from "react";

export default function Portfolio() {
  const [theme, setTheme] = useState(
    () => window.localStorage.getItem("portfolio-theme") || "dark",
  );

  useEffect(() => {
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  return (
    <div className="app-shell" data-theme={theme}>
      <header className="site-header">
        <a className="site-title" href="/" aria-label="Ajith Portfolio home">
          Ajith H P
        </a>
        <button
          className="theme-toggle"
          type="button"
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          aria-pressed={theme === "dark"}
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          <span aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span>
          {theme === "dark" ? "Light mode" : "Dark mode"}
        </button>
      </header>
      <main className="empty-workspace">
      </main>
    </div>
  );
}
