import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { ThemeProvider } from "@mui/material/styles";
import { ReactNode } from "react";

import UpdateAuthToRedux from "@/components/auth/UpdateAuthToRedux";
import { NextAuthProvider } from "@/components/NextAuthProvider";
import Toast from "@/components/Toast";
import TopNav from "@/components/TopNav";
import StoreProvider from "@/StoreProvider";
import theme from "@/theme";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Connect",
  description: "Real-time chat application",
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AppRouterCacheProvider>
          <ThemeProvider theme={theme}>
            <StoreProvider>
              <NextAuthProvider>
                <UpdateAuthToRedux />
                <Toast />
                <TopNav />
                <div className="bg-background">{children}</div>
              </NextAuthProvider>
            </StoreProvider>
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
