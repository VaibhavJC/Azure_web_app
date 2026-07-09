import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "Instagram Clone",
  description: "Instagram Dummy Application"
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
