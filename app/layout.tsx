import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vasu Narang | React Native Developer",
  description: "Portfolio of Vasu Narang — React Native Developer with 4.9 years of experience building Android and iOS applications.",
  keywords: ["Vasu Narang", "React Native Developer", "Mobile App Developer", "TypeScript", "React Native Portfolio"],
  openGraph: { title: "Vasu Narang | React Native Developer", description: "Building thoughtful mobile experiences for Android and iOS.", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
