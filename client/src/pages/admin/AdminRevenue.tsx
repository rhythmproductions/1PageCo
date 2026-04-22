import AdminDashboardLayout from "@/components/AdminDashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Loader2, DollarSign, TrendingUp, Users, CreditCard } from "lucide-react";

export default function AdminRevenue() {
  const { data: stats, isLoading } = trpc.admin.getStats.useQuery();
  const { data: clients } = trpc.admin.getAllClients.useQuery();
  
  if (isLoading) {
    return (
      <AdminDashboardLayout>
        <div className="flex items-center justify-center h-64">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </AdminDashboardLayout>
    );
  }
  
  const basicClients = clients?.filter((c: any) => c.planType === "basic") || [];
  const plusClients = clients?.filter((c: any) => c.planType === "plus") || [];
  
  const basicMRR = basicClients.length * 18.25;
  const plusMRR = plusClients.length * 30.50;
  const totalMRR = basicMRR + plusMRR;
  const annualRevenue = totalMRR * 12;
  
  return (
    <AdminDashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Revenue Reports</h1>
          <p className="text-muted-foreground">Track platform revenue and growth</p>
        </div>
        
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Monthly Recurring Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${totalMRR.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">
                Total MRR from all subscriptions
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Annual Run Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${annualRevenue.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">
                Projected annual revenue
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Subscribers</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.totalClients || 0}</div>
              <p className="text-xs text-muted-foreground">
                Total paying customers
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Revenue Per User</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ${stats?.totalClients ? (totalMRR / stats.totalClients).toFixed(2) : "0.00"}
              </div>
              <p className="text-xs text-muted-foreground">
                ARPU per month
              </p>
            </CardContent>
          </Card>
        </div>
        
        {/* Revenue Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Revenue by Plan</CardTitle>
              <CardDescription>Monthly recurring revenue breakdown</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <div className="font-semibold">BASIC Plan</div>
                    <div className="text-sm text-muted-foreground">
                      {basicClients.length} subscribers @ $18.25/month
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold">${basicMRR.toFixed(2)}</div>
                    <div className="text-sm text-muted-foreground">
                      {totalMRR > 0 ? ((basicMRR / totalMRR) * 100).toFixed(1) : 0}% of MRR
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <div className="font-semibold">PLUS Plan</div>
                    <div className="text-sm text-muted-foreground">
                      {plusClients.length} subscribers @ $30.50/month
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold">${plusMRR.toFixed(2)}</div>
                    <div className="text-sm text-muted-foreground">
                      {totalMRR > 0 ? ((plusMRR / totalMRR) * 100).toFixed(1) : 0}% of MRR
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-primary/10 border border-primary rounded-lg">
                  <div>
                    <div className="font-semibold">Total MRR</div>
                    <div className="text-sm text-muted-foreground">
                      All plans combined
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">${totalMRR.toFixed(2)}</div>
                    <div className="text-sm text-muted-foreground">
                      per month
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Billing Cycle Distribution</CardTitle>
              <CardDescription>Monthly vs Annual subscribers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {(() => {
                  const monthlyCount = clients?.filter((c: any) => c.billingCycle === "monthly").length || 0;
                  const annualCount = clients?.filter((c: any) => c.billingCycle === "annual").length || 0;
                  const total = monthlyCount + annualCount;
                  
                  return (
                    <>
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <div className="font-semibold">Monthly Billing</div>
                          <div className="text-sm text-muted-foreground">
                            {monthlyCount} subscribers
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold">{total > 0 ? ((monthlyCount / total) * 100).toFixed(1) : 0}%</div>
                          <div className="text-sm text-muted-foreground">
                            of total
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <div className="font-semibold">Annual Billing</div>
                          <div className="text-sm text-muted-foreground">
                            {annualCount} subscribers
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold">{total > 0 ? ((annualCount / total) * 100).toFixed(1) : 0}%</div>
                          <div className="text-sm text-muted-foreground">
                            of total
                          </div>
                        </div>
                      </div>
                    </>
                  );
                })()}
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Growth Metrics */}
        <Card>
          <CardHeader>
            <CardTitle>Growth Projections</CardTitle>
            <CardDescription>Revenue forecasts based on current growth</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 border rounded-lg">
                <div className="text-sm text-muted-foreground mb-1">3-Month Projection</div>
                <div className="text-2xl font-bold">${(totalMRR * 3).toFixed(2)}</div>
                <div className="text-xs text-muted-foreground mt-1">
                  Based on current MRR
                </div>
              </div>
              
              <div className="p-4 border rounded-lg">
                <div className="text-sm text-muted-foreground mb-1">6-Month Projection</div>
                <div className="text-2xl font-bold">${(totalMRR * 6).toFixed(2)}</div>
                <div className="text-xs text-muted-foreground mt-1">
                  Based on current MRR
                </div>
              </div>
              
              <div className="p-4 border rounded-lg">
                <div className="text-sm text-muted-foreground mb-1">12-Month Projection</div>
                <div className="text-2xl font-bold">${annualRevenue.toFixed(2)}</div>
                <div className="text-xs text-muted-foreground mt-1">
                  Annual run rate
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminDashboardLayout>
  );
}

