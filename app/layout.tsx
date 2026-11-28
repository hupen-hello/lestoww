import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { DirectoryProvider } from "./components/directory-context";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Top iOS Developer Companies November 2026 | Lestow",
  description:
    "Compare featured iOS developer companies by rating, budget, hourly rate, team size, and client reviews.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <DirectoryProvider>{children}</DirectoryProvider>
      </body>
    </html>
  );
}
