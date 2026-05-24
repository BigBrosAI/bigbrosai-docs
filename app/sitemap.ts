import fs from "fs";
import path from "path";
import type { MetadataRoute } from "next";

const baseUrl = process.env.SITE_URL || "https://docs.bigbrosai.com";
const baseDir = "app";

const excludeFolders = ["api", "_components", "_lib"];
const excludeRoutes = ["/_not-found"];

function getAllRoutes(dir: string, parentPath = ""): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  let routes: string[] = [];

  for (const entry of entries) {
    if (excludeFolders.includes(entry.name)) continue;
    if (entry.name.startsWith("_")) continue;

    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      const routePath = `${parentPath}/${entry.name}`;
      const hasPage = fs.existsSync(path.join(fullPath, "page.tsx"));

      if (hasPage && !excludeRoutes.includes(routePath)) {
        routes.push(routePath);
      }

      routes = routes.concat(getAllRoutes(fullPath, routePath));
    }
  }

  return routes;
}

function getRouteLastModified(route: string, appPath: string): Date {
  const pagePath = path.join(appPath, route, "page.tsx");

  try {
    return fs.statSync(pagePath).mtime;
  } catch {
    return new Date();
  }
}

function getRoutePriority(route: string): number {
  if (route === "") return 1.0;
  if (route === "/docs" || route === "/docs/getting-started") return 0.9;
  if (route.startsWith("/docs")) return 0.7;
  return 0.6;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const appPath = path.join(process.cwd(), baseDir);
  const routes = Array.from(new Set(["", ...getAllRoutes(appPath)]));

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: getRouteLastModified(route, appPath),
    changeFrequency: route === "" || route === "/docs" ? "weekly" : "monthly",
    priority: getRoutePriority(route),
  }));
}
