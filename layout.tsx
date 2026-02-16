import "./globals.css";
import { Blobs } from "@/components/shell/blobs";

export const metadata = {
  title: "Norova.host",
  description: "All AI tools for businesses.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Blobs />
        {children}
      </body>
    </html>
  );
}
