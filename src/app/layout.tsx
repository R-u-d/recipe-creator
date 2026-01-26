import "./globals.css";
import NavBar from "../components/NavBar";

import type { ReactNode } from "react";

export const metadata = {
  title: "Recipe Creator",
  description: "Search, save, and manage recipes",
};

interface RootLayoutProps {
children: ReactNode;
}

export default function RootLayout({ children } : RootLayoutProps) {
  return (
    <html lang="en">
      <body>
        <NavBar />
        {children}
      </body>
    </html>
  );
}
