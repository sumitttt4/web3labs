import "./globals.css";
import { ThemeProvider } from "./ThemeProvider";

export const metadata = {
  title: "Trusted Brand In Crypto | Web3labs",
  description: "Web3labs is pushing the boundaries of Web3 architecture.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="data-theme" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
