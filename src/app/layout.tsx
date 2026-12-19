import type { Metadata, Viewport } from "next";
import { Anek_Latin } from "next/font/google";
import { site } from "@/content/site";
import { resume } from "@/lib/resume";
import "./globals.css";

const anek = Anek_Latin({
  variable: "--font-anek",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const nameParts = resume.basics.name.split(" ");

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  authors: [{ name: resume.basics.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    title: site.title,
    description: site.description,
    firstName: nameParts.slice(0, -1).join(" "),
    lastName: nameParts.at(-1),
    locale: "en_IN",
  },
  twitter: { card: "summary", title: site.title, description: site.description },
};

export const viewport: Viewport = {
  themeColor: "#f4f5f2",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${anek.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
