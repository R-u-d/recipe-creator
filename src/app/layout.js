import "./globals.css";
import NavBar from "../components/NavBar";

export const metadata = {
  title: "Recipe Creator",
  description: "Search, save, and manage recipes",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <NavBar />
        {children}
      </body>
    </html>
  );
}
