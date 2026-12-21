export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const SITE_DESCRIPTION =
  "Portfolio of Shiva Jadaun, a B.Tech Electrical Engineering student at MNNIT Allahabad building AI and backend systems. Projects include CogniGuard, MicroSOC and AtomQuest.";
