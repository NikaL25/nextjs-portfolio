export default function sitemap() {
  const baseUrl = "https://nextjs-portfolio-psi-lime.vercel.app";
  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
