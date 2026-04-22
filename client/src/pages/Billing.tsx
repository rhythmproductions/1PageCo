import { useState } from "react";
import ClientDashboardLayout from "@/components/ClientDashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Loader2, CreditCard, Calendar, DollarSign, AlertCircle, CheckCircle2, XCircle } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function Billing() {
  const [showUpgradeDialog, setShowUpgradeDialog] = useState(false);
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  
  const { data: client, isLoading: clientLoading } = trpc.clients.me.useQuery();
  const { data: payments, isLoading: paymentsLoading } = trpc.payments.myPayments.useQuery();
  const utils = trpc.useUtils();
  
  const upgradePlan = trpc.clients.update.useMutation({
    onSuccess: () => {
      toast.success("Plan upgraded successfully!");
      utils.clients.me.invalidate();
      setShowUpgradeDialog(false);
    },
    onError: (error) => {
      toast.error(error.message || "Failed to upgrade plan");
    },
  });
  
  const cancelSubscription = trpc.clients.update.useMutation({
    onSuccess: () => {
      toast.success("Subscription cancelled. You can continue using your website until the end of the billing period.");
      utils.clients.me.invalidate();
      setShowCancelDialog(false);
    },
    onError: (error) => {
      toast.error(error.message || "Failed to cancel subscription");
    },
  });
  
  const handleUpgrade = () => {
    if (!client) return;
    upgradePlan.mutate({
      id: client.id,
      data: { planType: "plus" },
    });
  };
  
  const handleCancel = () => {
    if (!client) return;
    cancelSubscription.mutate({
      id: client.id,
      data: { status: "cancelled" },
    });
  };
  
  if (clientLoading || paymentsLoading) {
    return (
      <ClientDashboardLayout>
        <div className="flex items-center justify-center h-64">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </ClientDashboardLayout>
    );
  }
  
  if (!client) {
    return (
      <ClientDashboardLayout>
        <Card>
          <CardContent className="p-6">
            <p>No client profile found.</p>
          </CardContent>
        </Card>
      </ClientDashboardLayout>
    );
  }
  
  const planPrice = client.planType === "basic" ? 18.25 : 30.50;
  const billingCycleText = client.billingCycle === "monthly" ? "month" : "year";
  
  return (
    <ClientDashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Billing & Subscription</h1>
          <p className="text-muted-foreground">Manage your plan and payment history</p>
        </div>
        
        {/* Current Plan */}
        <Card>
          <CardHeader>
            <CardTitle>Current Plan</CardTitle>
            <CardDescription>Your active subscription details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold uppercase">{client.planType}</h3>
                <p className="text-sm text-muted-foreground capitalize">{client.billingCycle} billing</p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold">${planPrice}</p>
                <p className="text-sm text-muted-foreground">per {billingCycleText}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2 text-sm">
              {client.status === "active" && (
                <>
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  <span className="text-green-600 font-medium">Active</span>
                </>
              )}
              {client.status === "cancelled" && (
                <>
                  <XCircle className="h-4 w-4 text-orange-600" />
                  <span className="text-orange-600 font-medium">Cancelled (active until end of period)</span>
                </>
              )}
              {client.status === "suspended" && (
                <>
                  <AlertCircle className="h-4 w-4 text-red-600" />
                  <span className="text-red-600 font-medium">Suspended</span>
                </>
              )}
            </div>
            
            <div className="pt-4 border-t space-y-2">
              {client.planType === "basic" && client.status === "active" && (
                <Button onClick={() => setShowUpgradeDialog(true)} className="w-full">
                  Upgrade to PLUS
                </Button>
              )}
              {client.status === "active" && (
                <Button 
                  variant="outline" 
                  onClick={() => setShowCancelDialog(true)}
                  className="w-full text-red-600 hover:text-red-700"
                >
                  Cancel Subscription
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
        
        {/* Plan Features Comparison */}
        {client.planType === "basic" && (
          <Card>
            <CardHeader>
              <CardTitle>Upgrade to PLUS</CardTitle>
              <CardDescription>Get more features for your website</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">BASIC (Current)</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5" />
                      <span>Custom domain setup</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5" />
                      <span>Business hours</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5" />
                      <span>Social media links</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5" />
                      <span>Up to 3 photos</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5" />
                      <span>Basic SEO</span>
                    </li>
                  </ul>
                </div>
                
                <div className="border-l pl-6">
                  <h4 className="font-semibold mb-3 text-primary">PLUS (Upgrade)</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary mt-0.5" />
                      <span className="font-medium">Everything in BASIC, plus:</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary mt-0.5" />
                      <span>Contact form</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary mt-0.5" />
                      <span>Google Maps integration</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary mt-0.5" />
                      <span>Review widget</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary mt-0.5" />
                      <span>Instagram feed widget</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary mt-0.5" />
                      <span>Google Analytics</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary mt-0.5" />
                      <span>Up to 6 photos</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary mt-0.5" />
                      <span>SEO meta tags</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
        
        {/* Payment History */}
        <Card>
          <CardHeader>
            <CardTitle>Payment History</CardTitle>
            <CardDescription>Your recent transactions</CardDescription>
          </CardHeader>
          <CardContent>
            {!payments || payments.length === 0 ? (
              <p className="text-sm text-muted-foreground">No payment history yet.</p>
            ) : (
              <div className="space-y-3">
                {payments.map((payment: any) => (
                  <div
                    key={payment.id}
                    className="flex items-center justify-between p-4 border rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-muted rounded-full">
                        {payment.status === "succeeded" ? (
                          <CheckCircle2 className="h-5 w-5 text-green-600" />
                        ) : payment.status === "failed" ? (
                          <XCircle className="h-5 w-5 text-red-600" />
                        ) : (
                          <AlertCircle className="h-5 w-5 text-orange-600" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium">${payment.amount.toFixed(2)}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(payment.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium capitalize">{payment.status}</p>
                      {payment.invoiceUrl && (
                        <a
                          href={payment.invoiceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-primary hover:underline"
                        >
                          View Invoice
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      
      {/* Upgrade Dialog */}
      <Dialog open={showUpgradeDialog} onOpenChange={setShowUpgradeDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Upgrade to PLUS Plan</DialogTitle>
            <DialogDescription>
              You'll be charged $30.50/month starting from your next billing cycle.
              All PLUS features will be activated immediately.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowUpgradeDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleUpgrade} disabled={upgradePlan.isPending}>
              {upgradePlan.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Upgrading...
                </>
              ) : (
                "Confirm Upgrade"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* Cancel Dialog */}
      <Dialog open={showCancelDialog} onOpenChange={setShowCancelDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Cancel Subscription</DialogTitle>
            <DialogDescription>
              Are you sure you want to cancel your subscription? You'll continue to have access
              until the end of your current billing period.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCancelDialog(false)}>
              Keep Subscription
            </Button>
            <Button 
              variant="destructive" 
              onClick={handleCancel} 
              disabled={cancelSubscription.isPending}
            >
              {cancelSubscription.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Cancelling...
                </>
              ) : (
                "Confirm Cancellation"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </ClientDashboardLayout>
  );
}

