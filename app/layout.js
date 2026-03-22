import "./globals.css";

export const metadata = {
  title: "BioStrategy Demos",
  description: "Demo hub pro ukázky webů klientům",
};

export default function RootLayout({ children }) {
  return (
    <html lang="cs">
      <body style={{ margin: 0, background: "#0C0F0E" }}>{children}</body>
    </html>
  );
}
