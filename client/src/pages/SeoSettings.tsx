import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { Loader2, Save } from "lucide-react";
import ClientDashboardLayout from "@/components/ClientDashboardLayout";

export default function SeoSettings() {
  const { data: website, isLoading } = trpc.websites.me.useQuery();
  const updateMutation = trpc.websites.update.useMutation();
  const utils = trpc.useUtils();

  const [formData, setFormData] = useState({
    metaTitle: "",
    metaDescription: "",
    customTrackingCode: "",
  });

  useEffect(() => {
    if (website) {
      setFormData({
        metaTitle: website.metaTitle || "",
        metaDescription: website.metaDescription || "",
        customTrackingCode: website.customTrackingCode || "",
      });
    }
  }, [website]);

  const handleSave = async () => {
    if (!website) return;

    try {
      await updateMutation.mutateAsync({
        id: website.id,
        data: formData,
      });

      utils.websites.me.invalidate();
      toast.success("SEO settings saved successfully!");
    } catch (error) {
      console.error("Save error:", error);
      toast.error("Failed to save settings");
    }
  };

  if (isLoading) {
    return (
      <ClientDashboardLayout>
        <div className="flex items-center justify-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </ClientDashboardLayout>
    );
  }

  return (
    <ClientDashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">SEO & Tracking</h1>
          <p className="text-muted-foreground mt-2">
            Optimize your website for search engines and add tracking codes
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>SEO Settings</CardTitle>
            <CardDescription>
              Help search engines understand your website better
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="seoTitle">Meta Title</Label>
              <Input
                id="metaTitle"
                value={formData.metaTitle}
                onChange={(e) => setFormData({ ...formData, metaTitle: e.target.value })}
                placeholder="Your Business Name | What You Do"
                maxLength={60}
              />
              <p className="text-xs text-muted-foreground mt-1">
                {formData.metaTitle.length}/60 characters (appears in search results)
              </p>
            </div>

            <div>
              <Label htmlFor="seoDescription">Meta Description</Label>
              <Textarea
                id="metaDescription"
                value={formData.metaDescription}
                onChange={(e) => setFormData({ ...formData, metaDescription: e.target.value })}
                placeholder="Describe your business in a compelling way that makes people want to click"
                maxLength={160}
                rows={3}
              />
              <p className="text-xs text-muted-foreground mt-1">
                {formData.metaDescription.length}/160 characters (appears in search results)
              </p>
            </div>


          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Custom Tracking Code</CardTitle>
            <CardDescription>
              Add Facebook Pixel, Google Analytics, or other tracking scripts
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="customTrackingCode">Tracking Code</Label>
              <Textarea
                id="customTrackingCode"
                value={formData.customTrackingCode}
                onChange={(e) => setFormData({ ...formData, customTrackingCode: e.target.value })}
                placeholder="<script>
  // Your tracking code here
  // Facebook Pixel, Google Analytics, etc.
</script>"
                rows={10}
                className="font-mono text-sm"
              />
              <p className="text-xs text-muted-foreground mt-1">
                This code will be added to the &lt;head&gt; section of your website
              </p>
            </div>

            <div className="bg-muted p-4 rounded-lg">
              <h4 className="font-medium mb-2">Common Tracking Codes:</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• <strong>Facebook Pixel:</strong> Track conversions and build audiences</li>
                <li>• <strong>Google Analytics:</strong> Track website traffic and behavior</li>
                <li>• <strong>Google Tag Manager:</strong> Manage all your tracking codes in one place</li>
                <li>• <strong>Hotjar:</strong> See how visitors use your website</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button
            onClick={handleSave}
            disabled={updateMutation.isPending}
            size="lg"
          >
            {updateMutation.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Save Settings
              </>
            )}
          </Button>
        </div>
      </div>
    </ClientDashboardLayout>
  );
}

