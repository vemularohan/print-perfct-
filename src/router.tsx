import { QueryClient } from "@tanstack/react-query";
import { createRouter, type AnyRoute } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import { catalogRoutes } from "./catalogRoutes";
import { Route as RootRoute } from "./routes/__root";

const retiredCatalogRouteIds = new Set([
  "/business-cards",
  "/clothing-bags",
  "/drinkware",
  "/explore",
  "/labels-stickers",
  "/pens",
  "/photo-gifts",
  "/product/$slug",
  "/signs-posters",
  "/stamps",
  "/stationery",
]);

export const getRouter = () => {
  const queryClient = new QueryClient();
  const fileRoutes = routeTree.children;
  if (!fileRoutes) {
    throw new Error("TanStack Router generated route tree has no child routes.");
  }
  const activeRoutes = Object.values(fileRoutes).filter((route): route is AnyRoute => {
    if (typeof route !== "object" || route === null || !("options" in route)) {
      return false;
    }
    const options = route.options;
    return (
      typeof options === "object" &&
      options !== null &&
      "id" in options &&
      typeof options.id === "string" &&
      !retiredCatalogRouteIds.has(options.id)
    );
  });
  const activeRouteTree = RootRoute.addChildren([...activeRoutes, ...catalogRoutes]);

  const router = createRouter({
    routeTree: activeRouteTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });

  return router;
};
