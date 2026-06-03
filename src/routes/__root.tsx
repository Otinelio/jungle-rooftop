import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { AnimatePresence } from "framer-motion";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-night px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-8xl text-tiger">404</h1>
        <h2 className="mt-4 font-display text-2xl">Page introuvable</h2>
        <p className="mt-2 text-white/60">Cette page s'est perdue dans la jungle.</p>
        <Link to="/" className="mt-6 inline-flex bg-tiger text-night font-semibold px-6 py-3 rounded-full">Retour à l'accueil</Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-night px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-2xl">Une erreur est survenue</h1>
        <p className="mt-2 text-white/60">Réessayez ou retournez à l'accueil.</p>
        <div className="mt-6 flex justify-center gap-2">
          <button onClick={() => { router.invalidate(); reset(); }} className="bg-tiger text-night font-semibold px-5 py-2.5 rounded-full">Réessayer</button>
          <a href="/" className="border border-border px-5 py-2.5 rounded-full">Accueil</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "The Jungle Rooftop — Skybar & Lounge Lomé" },
      { name: "description", content: "Urban Tropical Escape — Perché au-dessus de Lomé. Cocktails, DJ live, gastronomie, cigares et vue panoramique au 4ème étage de Maison Mayaki, Adidogomé." },
      { name: "theme-color", content: "#1F4D3A" },
      { property: "og:title", content: "The Jungle Rooftop — Skybar & Lounge Lomé" },
      { property: "og:description", content: "Urban Tropical Escape — Perché au-dessus de Lomé." },
      { property: "og:type", content: "website" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@1,400;1,600&display=swap",
      },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const bare = pathname.startsWith("/table") || pathname.startsWith("/reception") || pathname.startsWith("/admin");

  return (
    <QueryClientProvider client={queryClient}>
      {!bare && <Navbar />}
      <AnimatePresence mode="wait">
        <main key={pathname} className={!bare ? "min-h-screen" : ""}>
          <Outlet />
        </main>
      </AnimatePresence>
      {!bare && <Footer />}
      {!bare && <CartDrawer />}
    </QueryClientProvider>
  );
}
