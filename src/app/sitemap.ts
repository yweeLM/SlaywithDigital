import type { MetadataRoute } from "next";
import { config } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
    const paths = ["", "/executive-coaching", "/team-workshops", "/digital-growth-7cs", "/about"];
    return paths.map((p) => ({
        url: `${config.siteUrl}${p}`,
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: p === "" ? 1 : 0.8,
    }));
}
