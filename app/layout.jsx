import "./globals.css";

export const metadata = {
  title: "Agentic Hello",
  description: "Minimal greeting experience.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
