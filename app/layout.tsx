import type React from "react";
import { Poppins, Sora } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const sora = Sora({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata = {
  title: "Chatty - Modern Chat App",
  description: "Connect with friends in real-time",
  generator: "v0.app",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="default">
      <body className={`${sora.className}`}>
        {children}
        <Toaster position="bottom-right" richColors duration={3000} />
      </body>
    </html>
  );
}
