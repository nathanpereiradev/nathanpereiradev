import type { MetadataRoute } from "next";
import { profile, ui } from "@/data";

/** As 4 rotas de `ui.routes`; sem `lastModified` dinâmico (compatível com `cacheComponents`). */
export default function sitemap(): MetadataRoute.Sitemap {
  return ui.routes.map((route) => {
    const isHome = route.href === "/";
    return {
      url: isHome ? profile.site : `${profile.site}${route.href}`,
      changeFrequency: "monthly",
      priority: isHome ? 1 : 0.8,
    };
  });
}
