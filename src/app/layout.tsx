import type { Metadata } from "next";
import "./tokens.css";

export const metadata: Metadata = {
  title: "JapanUnlocked — Japan travel, run on real numbers",
  description:
    "24 interactive tools for planning a Japan trip, built on data that's actually kept current.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
