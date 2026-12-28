import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import styles from "./layout.module.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rich Product Grid",
  description:
    "A product listing page with configurable content blocks between rows",
};

/** Holds the page heading, so it stays put while the content below loads or fails. */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={geistSans.variable}>
      <body>
        <main className={styles.main}>
          <h1>Products</h1>
          {children}
        </main>
      </body>
    </html>
  );
}
