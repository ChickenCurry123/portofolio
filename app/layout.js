import "./globals.css";
import localFont from "next/font/local";
import SmoothScroll from "@/components/SmoothScroll";
import { LanguageProvider } from "@/components/LanguageProvider";
import { PageTransitionProvider } from "@/components/PageTransition";
import { ProjectDetailProvider } from "@/components/ProjectDetail";

const neueMontreal = localFont({
  src: [
    {
      path: "./fonts/NeueMontreal-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/NeueMontreal-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/NeueMontreal-Bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-neue-montreal",
  display: "swap",
});

export const metadata = {
  title: "Raihan Ramadhan — Creative Developer",
  description: "Portfolio of Raihan Ramadhan",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${neueMontreal.variable} font-sans`}>
        {/* SmoothScroll harus di LUAR PageTransitionProvider:
            pengunci scroll di dalam transisi membutuhkan Lenis di atasnya. */}
        <SmoothScroll>
          <LanguageProvider>
            <PageTransitionProvider>
              <ProjectDetailProvider>{children}</ProjectDetailProvider>
            </PageTransitionProvider>
          </LanguageProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}