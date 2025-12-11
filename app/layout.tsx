import "./globals.css";
import type { Metadata } from "next";
import localFont from "next/font/local";
import SmoothScrolling from "@/components/smooth-scroll";
import PreviewBanner from "@/components/preview-banner";
import HeaderWrapper from "@/components/header-wrapper";
import CopyrightBar from "@/components/copyright-bar";
import { draftMode } from "next/headers";

const avenir = localFont({
  src: "../fonts/AvenirLTStd-Roman.otf",
  variable: "--font-avenir", // optional, for using as a CSS variable
  display: "swap",
});

export const metadata: Metadata = {
  title: "HQLA",
  description: "HQLA",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { isEnabled } = await draftMode();

  return (
    <html lang="en" className={avenir.variable}>
      <body className="antialiased">
        <SmoothScrolling>
          <PreviewBanner isPreview={isEnabled} />
          <HeaderWrapper />
          {children}
          <CopyrightBar />
        </SmoothScrolling>
      </body>
    </html>
  );
}
