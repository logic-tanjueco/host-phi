import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

const sitemap = (): MetadataRoute.Sitemap => [{ url: siteUrl }];

export default sitemap;
