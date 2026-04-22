import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import ClientDashboardLayout from "@/components/ClientDashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { Globe, AlertCircle, CheckCircle, Clock, ArrowRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Dashboard() {
  const { user } = useAuth();
  const { data: client, isLoading: clientLoading } = trpc.clients.me.useQuery();
  const { data: website, isLoading: websiteLoading } = trpc.websites.me.useQuery();
  const { data: tickets } = trpc.support.myTickets.useQuery();

  const openTickets = tickets?.filter(t => t.status === 'open' || t.status === 'in_progress').length || 0;

  if (clientLoading || websiteLoading) {
    return (
      <ClientDashboardLayout>
        <div className="space-y-6">
          <Skeleton className="h-8 w-64" />
          <div className="grid md:grid-cols-3 gap-6">
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
          </div>
        </div>
      </ClientDashboardLayout>
    );
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: any; icon: any; label: string }> = {
      published: { variant: "default", icon: CheckCircle, label: "Live" },
      draft: { variant: "outline", icon: AlertCircle, label: "Draft" },
    };
    const config = variants[status] || variants.draft;
    const Icon = config.icon;
    return (
      <Badge variant={config.variant} className="gap-1">
        <Icon className="h-3 w-3" />
        {config.label}
      </Badge>
    );
  };

  return (
    <ClientDashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name?.split(' ')[0] || 'there'}!</h1>
          <p className="text-muted-foreground">
            Here's what's happening with your website
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Website Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              {website ? (
                <div className="space-y-2">
                  {getStatusBadge(website.status)}
                  {website.status === 'published' && (
                    <div className="flex items-center gap-2 text-sm">
                      <Globe className="h-4 w-4 text-muted-foreground" />
                      <Link
                        href={`/view?subdomain=${client?.subdomain}`}
                        className="text-primary hover:underline"
                      >
                        {client?.subdomain}.1pageco.com
                      </Link>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No website yet</p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Current Plan
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                <p className="text-2xl font-bold">{client?.planType.toUpperCase()}</p>
                <p className="text-sm text-muted-foreground">
                  {client?.billingCycle === 'monthly' ? 'Monthly' : 'Annual'} billing
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Support Tickets
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                <p className="text-2xl font-bold">{openTickets}</p>
                <p className="text-sm text-muted-foreground">
                  {openTickets === 0 ? 'All resolved' : 'Open tickets'}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Website Status Card */}
        {website ? (
          <Card>
            <CardHeader>
              <CardTitle>Your Website</CardTitle>
              <CardDescription>
                {website.status === 'published' 
                  ? 'Your website is live and visible to customers'
                  : 'Complete your website setup'}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">{website.businessName}</p>
                  <p className="text-sm text-muted-foreground">{website.tagline}</p>
                </div>
                {getStatusBadge(website.status)}
              </div>
              <div className="flex gap-3">
                <Link href="/dashboard/website">
                  <Button>
                    Edit Website
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                {website.status === 'published' && (
                  <Link href={`/view?subdomain=${client?.subdomain}`}>
                    <Button variant="outline">
                      <Globe className="mr-2 h-4 w-4" />
                      View Live Site
                    </Button>
                  </Link>
                )}
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Complete Your Setup</CardTitle>
              <CardDescription>
                Finish setting up your website to go live
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/onboarding">
                <Button>
                  Continue Setup
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Need Help?</CardTitle>
              <CardDescription>
                Our support team is here to assist you
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/dashboard/support">
                <Button variant="outline" className="w-full">
                  Contact Support
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Upgrade Your Plan</CardTitle>
              <CardDescription>
                Get more features with the PLUS plan
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/dashboard/billing">
                <Button variant="outline" className="w-full">
                  View Plans
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </ClientDashboardLayout>
  );
}

