import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Storefront, { AccountRoute, CheckoutRoute, OrdersRoute, ProductRoute, WishlistRoute } from "./pages/Home";
import { StoreProvider } from "./lib/store";

function Router() {
  return (
    <Switch>
      <Route path="/" component={() => <Storefront view="home" />} />
      <Route path="/shop" component={() => <Storefront view="shop" />} />
      <Route path="/category/:category" component={({ params }) => <Storefront view="category" category={params.category as "Women" | "Men" | "Objects"} />} />
      <Route path="/product/:slug" component={ProductRoute} />
      <Route path="/account" component={AccountRoute} />
      <Route path="/wishlist" component={WishlistRoute} />
      <Route path="/orders" component={OrdersRoute} />
      <Route path="/checkout" component={CheckoutRoute} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <StoreProvider>
            <Toaster position="top-center" />
            <Router />
          </StoreProvider>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
