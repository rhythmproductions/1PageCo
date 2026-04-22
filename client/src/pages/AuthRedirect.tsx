import { useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Loader2 } from "lucide-react";

/**
 * Handles post-authentication routing
 * - New users → Onboarding
 * - Existing clients with websites → Dashboard
 * - Existing clients without websites → Onboarding
 */
export default function AuthRedirect() {
  const [, setLocation] = useLocation();
  const { user, loading: authLoading } = useAuth();
  const { data: client, isLoading: clientLoading } = trpc.clients.me.useQuery(undefined, {
    enabled: !!user,
  });

  useEffect(() => {
    if (authLoading || clientLoading) return;

    if (!user) {
      // Not logged in, redirect to home
      setLocation("/");
      return;
    }

    if (!client) {
      // New user, needs to complete onboarding
      setLocation("/onboarding");
      return;
    }

    // Existing client, go to dashboard
    setLocation("/dashboard");
  }, [user, client, authLoading, clientLoading, setLocation]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" />
        <p className="text-muted-foreground">Setting up your account...</p>
      </div>
    </div>
  );
}

