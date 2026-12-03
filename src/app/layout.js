import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import Navbar from "@/components/shared/NavBar";
import { Toaster } from "@/components/ui/sonner";
// import Navbar from "@/components/home/shared/navBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "CivicCare - Community Action",
  description: "Social development and community events platform",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
        >
          <Navbar />

          <main>
            {children}
          </main>

          
        </ThemeProvider>

       <Toaster
        position="top-right"
        toastOptions={{
          classNames: {
            success:
              "bg-green-300 dark:bg-emerald-950 border-2 border-green-500 text-green-900 dark:text-emerald-100",
          },
        }}
      />
      </body>
    </html>
  );
}