import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Toaster } from "@/components/ui/sonner";
import { About } from "@/pages/About";
import { FindLawyers } from "@/pages/FindLawyers";
import { Home } from "@/pages/Home";
import { LawyerProfile } from "@/pages/LawyerProfile";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";

const queryClient = new QueryClient();

// Root layout
const rootRoute = createRootRoute({
  component: () => (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
      <Toaster />
    </div>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home,
});

const findLawyersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/find-lawyers",
  component: FindLawyers,
  validateSearch: (search: Record<string, unknown>) => ({
    q: (search.q as string) || "",
    location: (search.location as string) || "",
  }),
});

const lawyerProfileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/lawyer/$id",
  component: LawyerProfile,
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: About,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  findLawyersRoute,
  lawyerProfileRoute,
  aboutRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}
