import type { Metadata } from "next";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";

export const metadata: Metadata = {
  title: "Surya T Shaji — Creative Developer & AI Enthusiast",
  description:
    "Portfolio of Surya T Shaji, a creative developer building thoughtful, motion-rich products at the edge of design and AI.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-body antialiased">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
