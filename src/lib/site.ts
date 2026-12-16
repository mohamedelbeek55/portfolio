import type { Metadata } from "next";
import { profile } from "@/data/profile";

/** Canonical site URL. Set NEXT_PUBLIC_SITE_URL once a custom domain exists. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-alpha-liard-14.vercel.app"
).replace(/\/+$/, "");

export const siteTitle = `${profile.name} — ${profile.title}`;
export const siteDescription = profile.valueStatement;

/**
 * Open Graph fields every page shares. A page that sets `openGraph` replaces the
 * layout's object instead of merging with it, so pages spread this in.
 * Images come from the opengraph-image files, so none are listed here.
 */
export const openGraphBase = {
  siteName: profile.name,
  locale: "en_US",
} satisfies Metadata["openGraph"];
