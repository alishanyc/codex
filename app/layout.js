import "./globals.css";

export const metadata = {
  title: "AI Reps",
  description: "10-minute AI training for busy working parents.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
