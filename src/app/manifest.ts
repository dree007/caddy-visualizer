import type { MetadataRoute } from "next";

import { DEFAULT_DESIGN, THEME_COLORS } from "@/design";
import { getI18n } from "@/i18n/server";
import type { Messages } from "@/i18n";

/**
 * Web app manifest. `display: "standalone"` is what keeps the installed
 * instance free of browser chrome — without it, iOS and Android open the
 * home-screen shortcut in the browser and the app looks like a web page.
 * The colours follow the default design so the launch screen matches the paper.
 */
export function appManifest(t: Messages): MetadataRoute.Manifest {
  const colors = THEME_COLORS[DEFAULT_DESIGN];
  return {
    id: "/",
    name: t.app.name,
    short_name: t.app.shortName,
    description: t.app.description,
    start_url: "/dashboard",
    scope: "/",
    display: "standalone",
    background_color: colors.light,
    theme_color: colors.light,
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const { t } = await getI18n();
  return appManifest(t);
}
