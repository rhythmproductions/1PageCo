import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Loader2, Eye, Users, MousePointerClick, TrendingUp } from "lucide-react";
import ClientDashboardLayout from "@/components/ClientDashboardLayout";

export default function Analytics() {
  const { data: website, isLoading } = trpc.websites.me.useQuery();
  const { data: analytics } = trpc.analytics.getByWebsiteId.useQuery(
    { websiteId: website?.id || 0 },
    { enabled: !!website }
  );

  if (isLoading) {
    return (
      <ClientDashboardLayout>
        <div className="flex items-center justify-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </ClientDashboardLayout>
    );
  }

  // Calculate totals
  const totalViews = analytics?.reduce((sum: number, record: any) => sum + record.pageViews, 0) || 0;
  const totalVisitors = analytics?.reduce((sum: number, record: any) => sum + record.uniqueVisitors, 0) || 0;
  const totalClicks = analytics?.reduce((sum: number, record: any) => sum + record.ctaClicks, 0) || 0;

  const conversionRate = totalVisitors > 0 ? ((totalClicks / totalVisitors) * 100).toFixed(1) : "0.0";

  return (
    <ClientDashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Analytics</h1>
          <p className="text-muted-foreground mt-2">
            Track your website's performance and visitor behavior
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Page Views</CardTitle>
              <Eye className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalViews.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">All time</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Unique Visitors</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalVisitors.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">All time</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">CTA Clicks</CardTitle>
              <MousePointerClick className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalClicks.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">Total conversions</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{conversionRate}%</div>
              <p className="text-xs text-muted-foreground">Visitors who clicked CTA</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Daily Analytics</CardTitle>
            <CardDescription>Your website's performance over time</CardDescription>
          </CardHeader>
          <CardContent>
            {analytics && analytics.length > 0 ? (
              <div className="space-y-4">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-2">Date</th>
                        <th className="text-right p-2">Page Views</th>
                        <th className="text-right p-2">Visitors</th>
                        <th className="text-right p-2">CTA Clicks</th>
                        <th className="text-right p-2">Conv. Rate</th>
                      </tr>
                    </thead>
                    <tbody>
                      {analytics.slice(0, 30).map((record: any) => {
                        const rate = record.uniqueVisitors > 0
                          ? ((record.ctaClicks / record.uniqueVisitors) * 100).toFixed(1)
                          : "0.0";
                        return (
                          <tr key={record.id} className="border-b">
                            <td className="p-2">
                              {new Date(record.date).toLocaleDateString()}
                            </td>
                            <td className="text-right p-2">{record.pageViews}</td>
                            <td className="text-right p-2">{record.uniqueVisitors}</td>
                            <td className="text-right p-2">{record.ctaClicks}</td>
                            <td className="text-right p-2">{rate}%</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">
                  No analytics data yet. Data will appear once your website starts receiving visitors.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {website?.googleAnalyticsId && (
          <Card>
            <CardHeader>
              <CardTitle>Google Analytics</CardTitle>
              <CardDescription>
                Your Google Analytics ID: {website.googleAnalyticsId}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                For detailed analytics, visit{" "}
                <a
                  href="https://analytics.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  Google Analytics
                </a>
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </ClientDashboardLayout>
  );
}

