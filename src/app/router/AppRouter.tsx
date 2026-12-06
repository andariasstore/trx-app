import { BrowserRouter, Route, Routes } from "react-router-dom";
import AppShell from "../../components/layout/AppShell";
import HeaderStandalone from "../../components/layout/HeaderStandalone";
import StandaloneLayout from "../../components/layout/StandaloneLayout";
import RoutePlaceholder from "./RoutePlaceholder";

type StandaloneRouteProps = {
  title: string;
};

function StandaloneRoute({ title }: StandaloneRouteProps) {
  return (
    <StandaloneLayout header={<HeaderStandalone title={title} backHref="/" />}>
      <RoutePlaceholder title={title} />
    </StandaloneLayout>
  );
}

function NotFoundRoute() {
  return <StandaloneRoute title="Page not found" />;
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<RoutePlaceholder title="Home" />} />
          <Route path="catalog" element={<RoutePlaceholder title="Catalog" />} />
          <Route path="profile" element={<RoutePlaceholder title="Profile" />} />
          <Route path="livechat" element={<RoutePlaceholder title="Livechat" />} />
        </Route>

        <Route
          path="product/:productId"
          element={<StandaloneRoute title="Product Detail" />}
        />
        <Route
          path="shopping-bag"
          element={<StandaloneRoute title="Shopping Bag" />}
        />
        <Route path="checkout" element={<StandaloneRoute title="Checkout" />} />
        <Route
          path="order-confirmed"
          element={<StandaloneRoute title="Order Confirmed" />}
        />
        <Route path="my-orders" element={<StandaloneRoute title="My Orders" />} />
        <Route path="sign-in" element={<StandaloneRoute title="Sign In" />} />
        <Route path="splash" element={<StandaloneRoute title="Splash" />} />
        <Route
          path="notifications"
          element={<StandaloneRoute title="Notifications" />}
        />
        <Route
          path="customer-service"
          element={<StandaloneRoute title="Customer Service" />}
        />
        <Route path="about-us" element={<StandaloneRoute title="About Us" />} />
        <Route
          path="legal-policies"
          element={<StandaloneRoute title="Legal Policies" />}
        />
        <Route path="*" element={<NotFoundRoute />} />
      </Routes>
    </BrowserRouter>
  );
}
