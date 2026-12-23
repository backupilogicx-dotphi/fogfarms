import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/index.php", destination: "/", permanent: true },
      { source: "/about.php", destination: "/about", permanent: true },
      { source: "/farm-stay.php", destination: "/farm-stay", permanent: true },
      { source: "/camping.php", destination: "/camping", permanent: true },
      { source: "/business.php", destination: "/business", permanent: true },
      { source: "/celebration.php", destination: "/celebration", permanent: true },
      { source: "/social-gathering.php", destination: "/social-gathering", permanent: true },
      { source: "/birthday-party.php", destination: "/birthday-party", permanent: true },
      { source: "/family-party.php", destination: "/family-party", permanent: true },
      { source: "/kitty-party.php", destination: "/kitty-party", permanent: true },
      { source: "/school-trip.php", destination: "/school-trip", permanent: true },
      { source: "/contact.php", destination: "/contact", permanent: true },
      { source: "/education-traing.php", destination: "/education-traing", permanent: true },
      { source: "/corporate-program.php", destination: "/corporate-program", permanent: true },
      { source: "/activities.php", destination: "/activities", permanent: true },
      { source: "/gallery.php", destination: "/gallery", permanent: true },
      {
        source: "/places-to-visit-in-Igatpuri.php",
        destination: "/places-to-visit-in-igatpuri",
        permanent: true,
      },
      {
        source: "/places-to-visit-in-nashik.php",
        destination: "/places-to-visit-in-nashik",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
