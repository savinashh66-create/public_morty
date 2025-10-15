import {
  createRouter,
  createRootRoute,
  createRoute,
  RouterProvider,
  Outlet,
} from '@tanstack/react-router';
import CharacterDetailPage from '../Pages/CharacterDetailPage';
import CharacterListPage from '../Pages/CharacterListPage';




// Create a root route
const rootRoute = createRootRoute({
  component: () => <div><Outlet /></div>, // Outlet is needed for nested routes
});

// Define routes
const listRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: CharacterListPage,
});

const detailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/character/$id',
  component: CharacterDetailPage,
});

// Create router with route tree
const routeTree = rootRoute.addChildren([listRoute, detailRoute]);
export const router = createRouter({ routeTree });

// (optional) declare type to help with TS autocomplete
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}