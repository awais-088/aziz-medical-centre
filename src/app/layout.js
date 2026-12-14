import "./globals.css";

export const metadata = {
  title: "Aziz Medical and Diagnostic Centre | Lahore",
  description:
    "Aziz Medical and Diagnostic Centre, Baghbanpura, Lahore. Explore our medical team, diagnostic services and appointment requests.",
  keywords: [
    "Aziz Medical Centre",
    "Diagnostic Centre Lahore",
    "Ultrasound Lahore",
    "Baghbanpura Medical Centre",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
