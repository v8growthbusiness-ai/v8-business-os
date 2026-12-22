import "./globals.css";
import { Poppins } from "next/font/google";
const font = Poppins({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-poppins" });
export const metadata = { title: "V8 Business OS" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR" className={font.variable}><body>{children}</body></html>;
}
