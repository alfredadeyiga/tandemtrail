import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import Sidebar from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import Footer from "@/components/layout/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Overview - Tandemtrail",
    template: "%s - Tandemtrail",
  },
  description:
    "A workspace management application for freelancers, agencies and small teams.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen lg:grid lg:grid-cols-[248px_minmax(0,1fr)]">
        <Sidebar />

        <main className="min-w-0 flex flex-col">
          <Header />

          {children}

          <Footer />
        </main>
      </body>
    </html>
  );
}
