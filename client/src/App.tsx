import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Onboarding from "./pages/Onboarding";
import Dashboard from "./pages/Dashboard";
import AuthRedirect from "./pages/AuthRedirect";
import ViewWebsite from "./pages/ViewWebsite";
import TemplatePreview from "./pages/TemplatePreview";
import WebsiteEditor from "./pages/WebsiteEditor";
import SeoSettings from "./pages/SeoSettings";
import Analytics from "./pages/Analytics";
import Billing from "./pages/Billing";
import Settings from "./pages/Settings";
import AdminOverview from "./pages/admin/AdminOverview";
import AdminClients from "./pages/admin/AdminClients";
import AdminRevenue from "./pages/admin/AdminRevenue";
import AdminWebsiteEditor from "./pages/admin/AdminWebsiteEditor";
import AdminSubscriptions from "./pages/admin/AdminSubscriptions";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/signup"} component={Signup} />
      <Route path={"/onboarding"} component={Onboarding} />
       <Route path={"/auth-redirect"} component={AuthRedirect} />
      <Route path={"/dashboard"} component={Dashboard} />
      <Route path={"/view"} component={ViewWebsite} />
      <Route path={"/templates"} component={TemplatePreview} />
      <Route path="/dashboard/website" component={WebsiteEditor} />
      <Route path="/dashboard/editor" component={WebsiteEditor} />
      <Route path="/dashboard/seo" component={SeoSettings} />
      <Route path="/dashboard/analytics" component={Analytics} />
      <Route path="/dashboard/billing" component={Billing} />
      <Route path="/dashboard/settings" component={Settings} />
      <Route path={"/admin"} component={AdminOverview} />
      <Route path={"/admin/clients"} component={AdminClients} />
      <Route path={"/admin/clients/:id/edit"} component={AdminWebsiteEditor} />
      <Route path={"/admin/revenue"} component={AdminRevenue} />
      <Route path={"/admin/subscriptions"} component={AdminSubscriptions} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;

