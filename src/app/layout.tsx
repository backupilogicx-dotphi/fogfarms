import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { BookingProvider } from "@/components/BookingContext";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import BookingModal from "@/components/BookingModal";
import ClientEffects from "@/components/ClientEffects";

export const metadata: Metadata = {
  title: "Fog Farms Organic",
  description:
    "Fog Farms Organic is a serene eco-retreat in Sakur, Igatpuri, Nashik offering Farm Stay, Camping, Business Meetings, Celebrations, School Trips, and Organic Farming Experiences.",
  icons: {
    icon: "/assets/fog-img/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-US">
      <head>
        <link rel="stylesheet" href="/assets/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/assets/css/animate.css" />
        <link rel="stylesheet" href="/assets/css/all.min.css" />
        <link rel="stylesheet" href="/assets/css/flaticon.css" />
        <link rel="stylesheet" href="/assets/css/theme-default.css" />
        <link rel="stylesheet" href="/assets/css/meanmenu.min.css" />
        <link rel="stylesheet" href="/venobox/venobox.css" />
        <link rel="stylesheet" href="/assets/css/bootstrap-icons.css" />
        <link rel="stylesheet" href="/assets/css/magnific-popup.css" />
        <link rel="stylesheet" href="/assets/css/owl.carousel.min.css" />
        <link rel="stylesheet" href="/assets/css/style.css" />
        <link rel="stylesheet" href="/assets/css/odometer-theme-default.css" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/aos@2.3.4/dist/aos.css"
        />
        <link rel="stylesheet" href="/assets/css/responsive.css" />
        <link rel="stylesheet" href="/assets/css/swiper-bundle.css" />
      </head>
      <body>
        <BookingProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <BookingModal />
          <ClientEffects />
        </BookingProvider>
        <Script
          src="https://cdn.jsdelivr.net/npm/aos@2.3.4/dist/aos.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
