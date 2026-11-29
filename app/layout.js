// app/layout.jsx
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import "@relayprotocol/relay-kit-ui/styles.css";

import Navigation from "../components/Navigation";
import ClientOnly from "../components/ClientOnly";
import AppKitProvider from "../providers/AppKitProvider";
import Footer from "../components/Footer";
import { headers } from "next/headers";

const playfair = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata = {
  title: "Sikaffy Capital Management",
  description: "Decentralized Finance Platform",
};

export default async function RootLayout({ children }) {
  const headersList = await headers();
  const cookies = headersList.get("cookie");

  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body
        className="antialiased"
        suppressHydrationWarning={true}
      >
        <AppKitProvider cookies={cookies}>
          <ClientOnly
            fallback={
              <nav className="bg-white dark:bg-gray-900 shadow-sm relative">
                <div className="w-full">
                  <div className="flex justify-end h-16">
                    <div className="flex items-center">
                      {/* Skeleton Menu Button */}
                      <div className="w-6 h-4 bg-gray-200 dark:bg-gray-700 rounded mr-11 mt-8 hidden md:block"></div>
                      <div className="w-5 h-4 bg-gray-200 dark:bg-gray-700 rounded mr-6 mt-6 md:hidden"></div>
                    </div>
                  </div>
                </div>
              </nav>
            }
          >
            <Navigation />
          </ClientOnly>

          <main className="min-h-screen">{children}</main>
          <Footer />
        </AppKitProvider>
      </body>
    </html>
  );
}
