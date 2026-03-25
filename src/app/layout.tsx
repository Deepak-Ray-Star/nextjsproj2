import type { Metadata } from "next";
import "./globals.css";




export const metadata: Metadata = {
  title: "next js proj2",
  description: "this is conceptual pro on nextjs part 2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      
    >
      <body> {children} </body>
    </html>
  );
}
