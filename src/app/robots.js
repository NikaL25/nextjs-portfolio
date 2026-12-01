export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://nextjs-portfolio-psi-lime.vercel.app/sitemap.xml",
  };
}
