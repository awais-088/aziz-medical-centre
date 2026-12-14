import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://aziz-medical-centre.vercel.app"),

  title: {
    default: "Aziz Medical and Diagnostic Centre | Lahore",
    template: "%s | Aziz Medical and Diagnostic Centre",
  },

  description:
    "Visit Aziz Medical and Diagnostic Centre in Baghbanpura, Lahore for ultrasound, Doppler, TVS and other listed diagnostic and healthcare services. Contact our clinic for appointments.",

  applicationName: "Aziz Medical and Diagnostic Centre",

  keywords: [
    "Aziz Medical and Diagnostic Centre",
    "Medical Centre Baghbanpura",
    "Diagnostic Centre Lahore",
    "Ultrasound Baghbanpura",
    "Ultrasound Lahore",
    "Colour Doppler Lahore",
    "Power Doppler Lahore",
    "TVS Lahore",
    "ECG Lahore",
    "Medical services Lahore",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Aziz Medical and Diagnostic Centre | Lahore",
    description:
      "Healthcare and diagnostic services in Baghbanpura, Lahore. Explore our doctors and services or request an appointment through WhatsApp.",
    url: "https://aziz-medical-centre.vercel.app",
    siteName: "Aziz Medical and Diagnostic Centre",
    locale: "en_PK",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Aziz Medical and Diagnostic Centre",
    description: "Healthcare and diagnostic services in Baghbanpura, Lahore.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
