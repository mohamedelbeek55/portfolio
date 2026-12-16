/** Canonical site URL. Set NEXT_PUBLIC_SITE_URL once a custom domain exists. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-alpha-liard-14.vercel.app"
).replace(/\/+$/, "");
