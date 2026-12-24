import type { ReactNode } from "react";
import { createBrowserRouter, createPath, Navigate, useLocation, useParams } from "react-router";
import { ArrowLeft, Inbox } from "react-feather";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { SiteLayout } from "./layout";
import { Landing } from "./landing";
import { fresh, warm } from "./fresh";

function ToDashboard() {
  const { search } = useLocation();
  return <Navigate to={`/examples/dashboard${search}`} replace />;
}

/** /gallery was the Components page before v4; old links keep working. */
function FromGallery() {
  const { name } = useParams();
  const { search } = useLocation();
  return <Navigate to={`/components${name ? `/${name}` : ""}${search}`} replace />;
}

/** The 404: the empty-state look, but its title is the page's h1. The header above is the way on. */
function NotFound() {
  return (
    <main className="flex flex-col items-center justify-center gap-3 px-4 py-32 text-center">
      <Inbox size={40} style={{ strokeWidth: 1.5 }} className="text-ink-muted" />
      <h1 className="text-heading font-semibold text-ink">Nothing here</h1>
    </main>
  );
}

/** The phone app's error view: it has no site header, so it carries its own way back. */
function AppError() {
  return (
    <div className="grid justify-items-center gap-4 px-4 py-32">
      <EmptyState icon={Inbox} title="Something broke on this page" />
      <Button asChild>
        <a href={`/mobile${window.location.search}`}>
          <ArrowLeft />
          Back to Mobile
        </a>
      </Button>
    </div>
  );
}

const gallery = () => import("./gallery");
const collections = () => import("./collections");
const examples = () => import("./examples");
const exportPage = () => import("./export");
const mobile = () => import("./mobile-page");
const mobileApp = () => import("./mobile-app-page");
const mobileScreens = () => import("./mobile-screens-page");

/** A route in its own file. If the file is gone after a deploy, the reload goes to the page being opened. */
function page<T>(load: () => Promise<T>, render: (module: T) => ReactNode) {
  const target = () => {
    const to = router.state.navigation.location;
    return to ? new URL(createPath(to), window.location.href).href : window.location.href;
  };
  return async () => ({ element: render(await fresh(load, target)) });
}

export const router = createBrowserRouter([
  { path: "/mobile/app", hydrateFallbackElement: <></>, lazy: page(mobileApp, (m) => <m.MobileAppPage />), errorElement: <AppError /> },
  { path: "/mobile/app/:screen", hydrateFallbackElement: <></>, lazy: page(mobileApp, (m) => <m.MobileAppPage />), errorElement: <AppError /> },
  {
    element: <SiteLayout />,
    hydrateFallbackElement: <></>,
    errorElement: <EmptyState icon={Inbox} title="Something broke on this page" className="py-32" />,
    children: [
      { path: "/", element: <Landing /> },
      { path: "/components", lazy: page(gallery, (m) => <m.GalleryIndex />) },
      { path: "/components/:name", lazy: page(gallery, (m) => <m.GalleryItem />) },
      { path: "/mobile", lazy: page(mobile, (m) => <m.MobilePage />) },
      { path: "/mobile/screens", lazy: page(mobileScreens, (m) => <m.MobileScreensPage />) },
      { path: "/mobile/:name", lazy: page(gallery, (m) => <m.GalleryItem />) },
      { path: "/ai", lazy: page(collections, (m) => <m.CollectionIndex section="ai" />) },
      { path: "/ai/:name", lazy: page(collections, (m) => <m.CollectionItem section="ai" />) },
      { path: "/backgrounds", lazy: page(collections, (m) => <m.CollectionIndex section="backgrounds" />) },
      { path: "/backgrounds/:name", lazy: page(collections, (m) => <m.CollectionItem section="backgrounds" />) },
      { path: "/landing", lazy: page(() => import("./landing-ideas"), (m) => <m.LandingIdeasPage />) },
      { path: "/landing/:name", lazy: page(collections, (m) => <m.CollectionItem section="landing" />) },
      { path: "/gallery", element: <FromGallery /> },
      { path: "/gallery/:name", element: <FromGallery /> },
      { path: "/examples", element: <ToDashboard /> },
      { path: "/examples/:page", lazy: page(examples, (m) => <m.Examples />) },
      { path: "/encyclopedia", lazy: page(() => import("./encyclopedia"), (m) => <m.EncyclopediaPage />) },
      { path: "/harness", lazy: page(() => import("./harness"), (m) => <m.HarnessPage />) },
      { path: "/export", lazy: page(exportPage, (m) => <m.ExportPage />) },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

warm([gallery, collections, examples, mobile, exportPage, mobileScreens, mobileApp]);
