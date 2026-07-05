import { AdminLayout } from "@/components/layout/AdminLayout";
import { Layout } from "@/components/layout/Layout";
import { Toaster } from "@/components/ui/sonner";
import { useAuthStore } from "@/store/authStore";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { Suspense, lazy } from "react";
import { BrahmaniChatbot } from "./components/BrahmaniChatbot";

// Lazy-load all pages
const HomePage = lazy(() => import("@/pages/HomePage"));
const ProductsPage = lazy(() => import("@/pages/ProductsPage"));
const ProductDetailPage = lazy(() => import("@/pages/ProductDetailPage"));
const BulkOrderPage = lazy(() => import("@/pages/BulkOrderPage"));
const AboutPage = lazy(() => import("@/pages/AboutPage"));
const TermsPage = lazy(() => import("@/pages/TermsPage"));
const CartPage = lazy(() => import("@/pages/CartPage"));
const CheckoutPage = lazy(() => import("@/pages/CheckoutPage"));
const OrderConfirmationPage = lazy(
  () => import("@/pages/OrderConfirmationPage"),
);
const AccountPage = lazy(() => import("@/pages/AccountPage"));
const ProfileCompletionPage = lazy(
  () => import("@/pages/ProfileCompletionPage"),
);
const OrdersPage = lazy(() => import("@/pages/OrdersPage"));
const OrderTrackingPage = lazy(() => import("@/pages/OrderTrackingPage"));
const AdminLoginPage = lazy(() => import("@/pages/admin/AdminLoginPage"));
const AdminDashboardPage = lazy(
  () => import("@/pages/admin/AdminDashboardPage"),
);
const AdminProductsPage = lazy(() => import("@/pages/admin/AdminProductsPage"));
const AdminProductFormPage = lazy(
  () => import("@/pages/admin/AdminProductFormPage"),
);
const AdminOrdersPage = lazy(() => import("@/pages/admin/AdminOrdersPage"));
const AdminOrderDetailPage = lazy(
  () => import("@/pages/admin/AdminOrderDetailPage"),
);
const AdminReferralsPage = lazy(
  () => import("@/pages/admin/AdminReferralsPage"),
);
const AdminEmployeesPage = lazy(
  () => import("@/pages/admin/AdminEmployeesPage"),
);
const AdminInquiriesPage = lazy(
  () => import("@/pages/admin/AdminInquiriesPage"),
);
const AdminLiveSupportPage = lazy(
  () => import("@/pages/admin/AdminLiveSupportPage"),
);
const AdminUserManagementPage = lazy(
  () => import("@/pages/admin/AdminUserManagementPage"),
);
const AdminThemeManagerPage = lazy(
  () => import("@/pages/admin/AdminThemeManagerPage"),
);
const PackingSlipPage = lazy(() => import("@/pages/admin/PackingSlipPage"));
// New account sub-pages
const InvoicePage = lazy(() => import("@/pages/InvoicePage"));
const TaxFilingsPage = lazy(() => import("@/pages/TaxFilingsPage"));
const COAVerifyPage = lazy(() => import("@/pages/COAVerifyPage"));
const SamplesPage = lazy(() => import("@/pages/SamplesPage"));
const TensionPredictorPage = lazy(() => import("@/pages/TensionPredictorPage"));

const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[50vh]">
    <Loader2 className="h-8 w-8 animate-spin text-primary" />
  </div>
);

// ─── Admin guard helper ───────────────────────────────────────────────────────
function requireAdmin() {
  const { isAdminLoggedIn, adminToken } = useAuthStore.getState();
  if (!isAdminLoggedIn || !adminToken) {
    throw redirect({ to: "/admin/login" });
  }
}

// Check if logged-in user profile is complete (name + phone)
function requireProfileComplete(redirectPath: string) {
  const { user } = useAuthStore.getState();
  // Only redirect to profile-complete if logged in AND profile genuinely incomplete
  if (user && !user.name && !user.phone) {
    const dest = `/profile-complete?redirect=${encodeURIComponent(redirectPath)}`;
    throw redirect({ to: dest as "/" });
  }
}

// ─── Root route ───────────────────────────────────────────────────────────────
const rootRoute = createRootRoute({
  component: () => (
    <>
      <Outlet />
      <Toaster richColors position="top-right" />
    </>
  ),
});

// ─── Public routes (with Layout) ─────────────────────────────────────────────
const publicLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "public-layout",
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </Layout>
  ),
});

const homeRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/",
  component: () => <HomePage />,
});

const productsRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/products",
  component: () => <ProductsPage />,
});

const productDetailRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/products/$productId",
  component: () => <ProductDetailPage />,
});

const bulkOrderRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/bulk-order",
  component: () => <BulkOrderPage />,
});

const aboutRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/about",
  component: () => <AboutPage />,
});

const termsRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/terms",
  component: () => <TermsPage />,
});

const cartRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/cart",
  component: () => <CartPage />,
});

const checkoutRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/checkout",
  component: () => <CheckoutPage />,
});

const orderConfirmationRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/order-confirmation/$orderId",
  component: () => <OrderConfirmationPage />,
});

const profileCompleteRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/profile-complete",
  beforeLoad: () => {
    const { user } = useAuthStore.getState();
    if (user?.name && user.phone) {
      throw redirect({ to: "/" });
    }
  },
  component: () => <ProfileCompletionPage />,
});

const accountRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/account",
  beforeLoad: () => requireProfileComplete("/account"),
  component: () => <AccountPage />,
});

const ordersRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/account/orders",
  component: () => <OrdersPage />,
});

const orderTrackingRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/account/orders/$orderId",
  component: () => <OrderTrackingPage />,
});

// New account sub-routes
const invoiceRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/account/invoice/$orderId",
  component: () => <InvoicePage />,
});

const taxFilingsRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/account/tax-filings",
  component: () => <TaxFilingsPage />,
});

const coaVerifyRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/account/coa-verify",
  component: () => <COAVerifyPage />,
});

const samplesRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/account/samples",
  component: () => <SamplesPage />,
});

const tensionPredictorRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/tools/tension-predictor",
  component: () => <TensionPredictorPage />,
});

const loginRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/login",
  beforeLoad: () => {
    throw redirect({ to: "/" });
  },
  component: () => <PageLoader />,
});

// ─── Admin login (no layout) ──────────────────────────────────────────────────
const adminLoginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/login",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AdminLoginPage />
    </Suspense>
  ),
});

// ─── Admin routes (with AdminLayout) ─────────────────────────────────────────
const adminLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "admin-layout",
  beforeLoad: requireAdmin,
  component: () => (
    <AdminLayout>
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </AdminLayout>
  ),
});

const adminDashboardRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin",
  component: () => <AdminDashboardPage />,
});

const adminProductsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/products",
  component: () => <AdminProductsPage />,
});

const adminProductNewRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/products/new",
  component: () => <AdminProductFormPage />,
});

const adminProductEditRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/products/$productId/edit",
  component: () => <AdminProductFormPage />,
});

const adminOrdersRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/orders",
  component: () => <AdminOrdersPage />,
});

const adminOrderDetailRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/orders/$orderId",
  component: () => <AdminOrderDetailPage />,
});

const adminReferralsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/referrals",
  component: () => <AdminReferralsPage />,
});

const adminEmployeesRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/employees",
  component: () => <AdminEmployeesPage />,
});

const adminInquiriesRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/inquiries",
  component: () => <AdminInquiriesPage />,
});

const adminLiveSupportRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/live-support",
  component: () => <AdminLiveSupportPage />,
});

const adminUsersRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/users",
  component: () => <AdminUserManagementPage />,
});

const adminSettingsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/settings",
  component: () => <AdminThemeManagerPage />,
});

const adminPackingSlipRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/orders/$orderId/packing-slip",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <PackingSlipPage />
    </Suspense>
  ),
});

// ─── Router ───────────────────────────────────────────────────────────────────
const routeTree = rootRoute.addChildren([
  publicLayoutRoute.addChildren([
    homeRoute,
    productsRoute,
    productDetailRoute,
    bulkOrderRoute,
    aboutRoute,
    termsRoute,
    cartRoute,
    checkoutRoute,
    orderConfirmationRoute,
    profileCompleteRoute,
    accountRoute,
    ordersRoute,
    orderTrackingRoute,
    invoiceRoute,
    taxFilingsRoute,
    coaVerifyRoute,
    samplesRoute,
    tensionPredictorRoute,
    loginRoute,
  ]),
  adminLoginRoute,
  adminLayoutRoute.addChildren([
    adminDashboardRoute,
    adminProductsRoute,
    adminProductNewRoute,
    adminProductEditRoute,
    adminOrdersRoute,
    adminOrderDetailRoute,
    adminReferralsRoute,
    adminEmployeesRoute,
    adminInquiriesRoute,
    adminLiveSupportRoute,
    adminUsersRoute,
    adminSettingsRoute,
    adminPackingSlipRoute,
  ]),
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <>
      <RouterProvider router={router} />
      <BrahmaniChatbot />
    </>
  );
}
