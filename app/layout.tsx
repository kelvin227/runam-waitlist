import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "RunAm is coming soon | Join the waitlist",
  description:
    "Post a campus errand or earn by running one. Join the RunAm waitlist, starting at the University of Lagos.",
  icons: { icon: "/runam-app-icon.png" },
};

export const viewport: Viewport = { themeColor: "#162033" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
