// Eski sitenin Google'da kayıtlı adresleri yeni sayfalara kalıcı olarak yönlenir
const oldPages = {
  "/project": "/tr/projects",
  "/project/1": "/tr/projects/val-holding",
  "/project/2": "/tr/projects/cosmetic-med",
  "/project/3": "/tr/projects",
  "/project/4": "/tr/projects/quiz-app",
  "/about-us": "/tr/about",
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  redirects: () => Object.entries(oldPages).map(([source, destination]) => ({ source, destination, permanent: true })),
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
