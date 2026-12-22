import "./globals.css";
import { IBM_Plex_Sans_Thai_Looped } from "next/font/google";
import TabBar from "@/components/layout/TabBar";

const thai = IBM_Plex_Sans_Thai_Looped({
  weight: ["400", "500", "600", "700"],
  subsets: ["thai", "latin"],
  variable: "--font-thai",
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="th" className={thai.variable}>
      <body className="pb-28.5">
        {children}
        <TabBar />
      </body>
    </html>
  );
}
