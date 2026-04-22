import { useState } from "react";
import AdminDashboardLayout from "@/components/AdminDashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { trpc } from "@/lib/trpc";
import { Loader2, Search, Edit2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";

export default function AdminSubscriptions() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [editingClient, setEditingClient] = useState<any>(null);
  const [editForm, setEditForm] = useState<any>({
    planType: "",
    billingCycle: "",
    status: "",
  });
  
  const { data: clients, isLoading } = trpc.admin.getAllClients.useQuery();
  const utils = trpc.useUtils();
  
  const updateClient = trpc.admin.updateClient.useMutation({
    onSuccess: () => {
      toast.success("Subscription updated successfully!");
      setEditingClient(null);
      utils.admin.getAllClients.invalidate();
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to update subscription");
    },
  });
  
  const filteredClients = clients?.filter((client: any) => {
    const matchesSearch = !searchQuery || 
      client.businessName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.subdomain?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || client.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  }) || [];
  
  const handleEdit = (client: any) => {
    setEditingClient(client);
    setEditForm({
      planType: client.planType,
      billingCycle: client.billingCycle,
      status: client.status,
    });
  };
  
  const handleSave = () => {
    if (!editingClient) return;
    
    updateClient.mutate({
      id: editingClient.id,
      data: editForm,
    });
  };
  
  if (isLoading) {
    return (
      <AdminDashboardLayout>
        <div className="flex items-center justify-center h-64">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </AdminDashboardLayout>
    );
  }
  
  return (
    <AdminDashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Subscription Management</h1>
          <p className="text-muted-foreground">Manage client subscriptions and billing</p>
        </div>
        
        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle>Search & Filter</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by business name or subdomain..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                  <SelectItem value="suspended">Suspended</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
        
        {/* Subscription List */}
        <Card>
          <CardHeader>
            <CardTitle>Subscriptions ({filteredClients.length})</CardTitle>
            <CardDescription>All client subscriptions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-2">Business</th>
                    <th className="text-left p-2">Plan</th>
                    <th className="text-left p-2">Billing</th>
                    <th className="text-left p-2">Status</th>
                    <th className="text-left p-2">Monthly Cost</th>
                    <th className="text-left p-2">Next Billing</th>
                    <th className="text-right p-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredClients.map((client: any) => {
                    const monthlyCost = client.planType === "plus" ? 30.50 : 18.25;
                    const nextBilling = new Date();
                    nextBilling.setMonth(nextBilling.getMonth() + 1);
                    
                    return (
                      <tr key={client.id} className="border-b hover:bg-muted/50">
                        <td className="p-2 font-medium">{client.businessName || "N/A"}</td>
                        <td className="p-2">
                          <Badge variant={client.planType === "plus" ? "default" : "secondary"}>
                            {client.planType?.toUpperCase()}
                          </Badge>
                        </td>
                        <td className="p-2">
                          <span className="text-sm">
                            {client.billingCycle === "monthly" ? "Monthly" : "Annual"}
                          </span>
                        </td>
                        <td className="p-2">
                          <Badge 
                            variant={
                              client.status === "active" ? "default" : 
                              client.status === "cancelled" ? "destructive" : 
                              "secondary"
                            }
                          >
                            {client.status}
                          </Badge>
                        </td>
                        <td className="p-2 font-semibold">${monthlyCost.toFixed(2)}</td>
                        <td className="p-2 text-sm text-muted-foreground">
                          {client.status === "active" ? nextBilling.toLocaleDateString() : "—"}
                        </td>
                        <td className="p-2">
                          <div className="flex items-center justify-end">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEdit(client)}
                            >
                              <Edit2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Edit Dialog */}
      <Dialog open={!!editingClient} onOpenChange={(open) => !open && setEditingClient(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Subscription</DialogTitle>
            <DialogDescription>
              Update subscription details for {editingClient?.businessName}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="planType">Plan Type</Label>
              <Select value={editForm.planType} onValueChange={(value) => setEditForm({ ...editForm, planType: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="basic">BASIC ($18.25/month)</SelectItem>
                  <SelectItem value="plus">PLUS ($30.50/month)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="billingCycle">Billing Cycle</Label>
              <Select value={editForm.billingCycle} onValueChange={(value) => setEditForm({ ...editForm, billingCycle: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="annual">Annual</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="status">Status</Label>
              <Select value={editForm.status} onValueChange={(value) => setEditForm({ ...editForm, status: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                  <SelectItem value="suspended">Suspended</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingClient(null)}>
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={updateClient.isPending}>
              {updateClient.isPending && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminDashboardLayout>
  );
}

