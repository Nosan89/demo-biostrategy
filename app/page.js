"use client";

import Link from "next/link";

const DEMOS = [
  {
    title: "JF Studio",
    description: "Redesign webu masérského a regeneračního studia",
    href: "/jf-studio",
    status: "live",
  },
];

export default function HomePage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#08111f",
        color: "#e8e8e8",
        fontFamily: "system-ui, sans-serif",
        padding: "48px 24px",
      }}
    >
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div style={{ marginBottom: 48 }}>
          <p
            style={{
              color: "#d4a84b",
              fontSize: 13,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              marginBottom: 12,
            }}
          >
            BioStrategy
          </p>
          <h1
            style={{
              fontSize: "clamp(28px, 5vw, 48px)",
              fontWeight: 700,
              color: "#ffffff",
              margin: 0,
            }}
          >
            Demo Projekty
          </h1>
          <p style={{ color: "#7a8a9a", marginTop: 12, fontSize: 16 }}>
            Ukázky webů vytvořených pro klienty
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: 24,
          }}
        >
          {DEMOS.map((demo) => (
            <Link
              key={demo.href}
              href={demo.href}
              style={{ textDecoration: "none" }}
            >
              <div
                style={{
                  background: "#0f1e30",
                  border: "1px solid #1e3048",
                  borderRadius: 12,
                  padding: 28,
                  cursor: "pointer",
                  transition: "border-color 0.2s, transform 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#d4a84b";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "#1e3048";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: 12,
                  }}
                >
                  <h2
                    style={{
                      fontSize: 20,
                      fontWeight: 600,
                      color: "#ffffff",
                      margin: 0,
                    }}
                  >
                    {demo.title}
                  </h2>
                  {demo.status === "live" && (
                    <span
                      style={{
                        fontSize: 11,
                        background: "#0d3320",
                        color: "#4ade80",
                        border: "1px solid #166534",
                        borderRadius: 20,
                        padding: "2px 10px",
                        letterSpacing: "0.05em",
                      }}
                    >
                      live
                    </span>
                  )}
                </div>
                <p style={{ color: "#7a8a9a", fontSize: 14, margin: 0 }}>
                  {demo.description}
                </p>
                <div
                  style={{
                    marginTop: 20,
                    color: "#d4a84b",
                    fontSize: 13,
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  Zobrazit demo
                  <span style={{ fontSize: 16 }}>→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
