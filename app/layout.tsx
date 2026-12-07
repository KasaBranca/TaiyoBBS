import Link from "next/link";
import Header from "../components/Header";
import "./globals.css";
import { Geist } from "next/font/google";

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <body className="bg-background"></body>
      <Header />
      {children}
    </div>
  );
}