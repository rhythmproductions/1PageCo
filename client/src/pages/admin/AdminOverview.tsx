import AdminDashboardLayout from "@/components/AdminDashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Users, Globe, DollarSign, TrendingUp, Clock, CheckCircle } from "lucide-react";
import { Loader2 } from "lucide-react";

export default function AdminOverview() {
  const { data: stats, isLoading } = trpc.admin.getStats.useQuery();
  
  if (isLoading) {
    return (
      <AdminDashboardLayout>
        <div className="flex items-center justify-center h-64">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </AdminDashboardLayout>
    );
  }

  const statCards = [
    {
      title: "Total Clients",
      value: stats?.totalClients || 0,
      icon: Users,
      description: "Active client accounts",
      color: "text-blue-600",
    },
    {
      title: "Active Websites",
      value: stats?.activeWebsites || 0,
      icon: Globe,
      description: "Published websites",
      color: "text-green-600",
    },
    {
      title: "Monthly Revenue",
      value: `$${stats?.monthlyRevenue || 0}`,
      icon: DollarSign,
      description: "Recurring revenue (MRR)",
      color: "text-emerald-600",
    },
    {
      title: "Pending Approvals",
      value: stats?.pendingApprovals || 0,
      icon: Clock,
      description: "Websites awaiting review",
      color: "text-orange-600",
    },
  ];

  return (
    <AdminDashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">Overview of your 1PageCo platform</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.title}>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </CardTitle>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {stat.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Signups</CardTitle>
              <CardDescription>Latest client registrations</CardDescription>
            </CardHeader>
            <CardContent>
              {stats?.recentClients && stats.recentClients.length > 0 ? (
                <div className="space-y-4">
                  {stats.recentClients.map((client: any) => (
                    <div key={client.id} className="flex items-center justify-between border-b pb-3 last:border-0">
                      <div>
                        <p className="font-medium">{client.businessName}</p>
                        <p className="text-sm text-muted-foreground">{client.email}</p>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {new Date(client.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No recent signups</p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Revenue Breakdown</CardTitle>
              <CardDescription>Subscription distribution</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">BASIC Plan</p>
                    <p className="text-sm text-muted-foreground">
                      {stats?.basicPlanCount || 0} subscribers
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">${((stats?.basicPlanCount || 0) * 18.25).toFixed(2)}</p>
                    <p className="text-xs text-muted-foreground">per month</p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-3 border-t">
                  <div>
                    <p className="font-medium">PLUS Plan</p>
                    <p className="text-sm text-muted-foreground">
                      {stats?.plusPlanCount || 0} subscribers
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">${((stats?.plusPlanCount || 0) * 30.50).toFixed(2)}</p>
                    <p className="text-xs text-muted-foreground">per month</p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-3 border-t font-semibold">
                  <p>Total MRR</p>
                  <p className="text-lg">${stats?.monthlyRevenue || 0}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common administrative tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <a href="/admin/clients" className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <Users className="h-5 w-5 mb-2 text-primary" />
                <p className="font-medium">Manage Clients</p>
                <p className="text-sm text-muted-foreground">View and edit client accounts</p>
              </a>
              <a href="/admin/websites" className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <Globe className="h-5 w-5 mb-2 text-primary" />
                <p className="font-medium">Review Websites</p>
                <p className="text-sm text-muted-foreground">Approve pending websites</p>
              </a>
              <a href="/admin/support" className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <CheckCircle className="h-5 w-5 mb-2 text-primary" />
                <p className="font-medium">Support Tickets</p>
                <p className="text-sm text-muted-foreground">Respond to client requests</p>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminDashboardLayout>
  );
}

