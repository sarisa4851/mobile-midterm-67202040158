import "./globals.css";
import { Mitr } from "next/font/google";
const mitr = Mitr({ subsets: ["thai", "latin"], weight: ["300", "400", "600"] });
export const metadata = { title: "STVC New Year Treats Mobile" };
export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body className={`${mitr.className} overflow-x-hidden bg-frost text-ink`}>{children}</body>
    </html>
  );
}
