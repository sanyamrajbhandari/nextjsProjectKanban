import type { Metadata } from "next";
import {Outfit} from "next/font/google";
import "./globals.css";


const outfit = Outfit({
  variable: "--font-outfit",
  subsets:["latin"]
})

export const metadata: Metadata = {
  title: "Kanflow - Kanban Board",
  description: "A drag and drop kanban board built with Next.JS and dnd-kit",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} h-full antialiased`}
    >
      <body className="h-full bg-slate-50 gont-sans text-slate-800">
        {children}
        
        </body>
    </html>
  );
}
