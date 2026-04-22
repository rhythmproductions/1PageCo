import { useState } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import ClientDashboardLayout from "@/components/ClientDashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Loader2, Save, Eye, Upload, Trash2, X } from "lucide-react";

/**
 * Website editor - allows clients to customize their website
 */
export default function WebsiteEditor() {
  const [, setLocation] = useLocation();
  const utils = trpc.useUtils();
  
  const { data: website, isLoading } = trpc.websites.me.useQuery();
  const { data: images = [], refetch: refetchImages } = trpc.images.list.useQuery(
    { websiteId: website?.id || 0 },
    { enabled: !!website?.id }
  );
  
  const uploadImage = trpc.uploads.uploadImage.useMutation();
  const createImage = trpc.images.create.useMutation();
  const deleteImage = trpc.images.delete.useMutation();
  
  const [formData, setFormData] = useState({
    businessName: "",
    tagline: "",
    businessDescription: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    facebookUrl: "",
    instagramUrl: "",
    twitterUrl: "",
    linkedinUrl: "",
    youtubeUrl: "",
    tiktokUrl: "",
    otherSocialMedia: [] as { platform: string; url: string }[],
    ctaText: "",
    ctaButtonText: "",
    primaryColor: "#0ea5e9",
    secondaryColor: "#0c4a6e",
    backgroundColor: "#ffffff",
    templateId: 1,
    valueStory: "",
  });
  
  // Update form when website data loads
  useState(() => {
    if (website) {
      setFormData({
        businessName: website.businessName || "",
        tagline: website.tagline || "",
        businessDescription: website.businessDescription || "",
        email: website.email || "",
        phone: website.phone || "",
        address: website.address || "",
        city: website.city || "",
        state: website.state || "",
        zip: website.zip || "",
        facebookUrl: website.facebookUrl || "",
        instagramUrl: website.instagramUrl || "",
        twitterUrl: website.twitterUrl || "",
        linkedinUrl: website.linkedinUrl || "",
        youtubeUrl: website.youtubeUrl || "",
        tiktokUrl: website.tiktokUrl || "",
        otherSocialMedia: (website.otherSocialMedia as { platform: string; url: string }[]) || [],
        ctaText: website.ctaText || "",
        ctaButtonText: website.ctaButtonText || "",
        primaryColor: website.primaryColor || "#0ea5e9",
        secondaryColor: website.secondaryColor || "#0c4a6e",
        backgroundColor: website.backgroundColor || "#ffffff",
        templateId: website.templateId || 1,
        valueStory: website.valueStory || "",
      });
    }
  });
  
  const updateWebsite = trpc.websites.update.useMutation({
    onSuccess: () => {
      toast.success("Website updated successfully!");
      utils.websites.me.invalidate();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to update website");
    },
  });
  
  const handleSave = () => {
    if (!website) return;
    
    updateWebsite.mutate({
      id: website.id,
      data: formData,
    });
  };
  
  const handlePreview = () => {
    if (!website) return;
    const websiteWithSubdomain = website as any;
    window.open(`/view?subdomain=${websiteWithSubdomain.subdomain}`, "_blank");
  };
  
  if (isLoading) {
    return (
      <ClientDashboardLayout>
        <div className="flex items-center justify-center h-64">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </ClientDashboardLayout>
    );
  }
  
  if (!website) {
    return (
      <ClientDashboardLayout>
        <Card>
          <CardContent className="p-6">
            <p>No website found. Please complete onboarding first.</p>
            <Button onClick={() => setLocation("/onboarding")} className="mt-4">
              Go to Onboarding
            </Button>
          </CardContent>
        </Card>
      </ClientDashboardLayout>
    );
  }
  
  return (
    <ClientDashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Edit Website</h1>
            <p className="text-muted-foreground">Customize your website content and design</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handlePreview}>
              <Eye className="mr-2 h-4 w-4" />
              Preview
            </Button>
            <Button onClick={handleSave} disabled={updateWebsite.isPending}>
              {updateWebsite.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Save Changes
                </>
              )}
            </Button>
          </div>
        </div>
        
        {/* Business Information */}
        <Card>
          <CardHeader>
            <CardTitle>Business Information</CardTitle>
            <CardDescription>Update your business details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="businessName">Business Name *</Label>
              <Input
                id="businessName"
                value={formData.businessName}
                onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                placeholder="Your Business Name"
              />
            </div>
            
            <div>
              <Label htmlFor="tagline">Tagline</Label>
              <Input
                id="tagline"
                value={formData.tagline}
                onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                placeholder="Your catchy tagline"
              />
            </div>
            
            <div>
              <Label htmlFor="businessDescription">Description</Label>
              <Textarea
                id="businessDescription"
                value={formData.businessDescription}
                onChange={(e) => setFormData({ ...formData, businessDescription: e.target.value })}
                placeholder="Describe your business..."
                rows={4}
              />
            </div>
            
            <div>
              <Label htmlFor="valueStory">Value Story</Label>
              <Textarea
                id="valueStory"
                value={formData.valueStory || ""}
                onChange={(e) => setFormData({ ...formData, valueStory: e.target.value })}
                placeholder="Tell your customers who you serve, what problems you solve, and what makes you different..."
                rows={6}
              />
              <p className="text-xs text-muted-foreground mt-1">
                This is your value proposition - explain who you help and why they should choose you.
              </p>
            </div>
          </CardContent>
        </Card>
        
        {/* Contact Information */}
        <Card>
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
            <CardDescription>How customers can reach you</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="contact@business.com"
                />
              </div>
              
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="(555) 123-4567"
                />
              </div>
            </div>
            
            <div>
              <Label htmlFor="address">Address</Label>
              <Input
                id="address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="123 Main Street"
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="San Francisco"
                />
              </div>
              
              <div>
                <Label htmlFor="state">State</Label>
                <Input
                  id="state"
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  placeholder="CA"
                />
              </div>
              
              <div>
                <Label htmlFor="zip">ZIP Code</Label>
                <Input
                  id="zip"
                  value={formData.zip}
                  onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                  placeholder="94102"
                />
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Social Media */}
        <Card>
          <CardHeader>
            <CardTitle>Social Media</CardTitle>
            <CardDescription>Link your social profiles</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="facebookUrl">Facebook URL</Label>
                <Input
                  id="facebookUrl"
                  value={formData.facebookUrl}
                  onChange={(e) => setFormData({ ...formData, facebookUrl: e.target.value })}
                  placeholder="https://facebook.com/yourpage"
                />
              </div>
              
              <div>
                <Label htmlFor="instagramUrl">Instagram URL</Label>
                <Input
                  id="instagramUrl"
                  value={formData.instagramUrl}
                  onChange={(e) => setFormData({ ...formData, instagramUrl: e.target.value })}
                  placeholder="https://instagram.com/yourprofile"
                />
              </div>
              
              <div>
                <Label htmlFor="twitterUrl">Twitter/X URL</Label>
                <Input
                  id="twitterUrl"
                  value={formData.twitterUrl}
                  onChange={(e) => setFormData({ ...formData, twitterUrl: e.target.value })}
                  placeholder="https://twitter.com/yourhandle"
                />
              </div>
              
              <div>
                <Label htmlFor="linkedinUrl">LinkedIn URL</Label>
                <Input
                  id="linkedinUrl"
                  value={formData.linkedinUrl}
                  onChange={(e) => setFormData({ ...formData, linkedinUrl: e.target.value })}
                  placeholder="https://linkedin.com/in/yourprofile"
                />
              </div>
              
              <div>
                <Label htmlFor="youtubeUrl">YouTube URL</Label>
                <Input
                  id="youtubeUrl"
                  value={formData.youtubeUrl}
                  onChange={(e) => setFormData({ ...formData, youtubeUrl: e.target.value })}
                  placeholder="https://youtube.com/@yourchannel"
                />
              </div>
              
              <div>
                <Label htmlFor="tiktokUrl">TikTok URL</Label>
                <Input
                  id="tiktokUrl"
                  value={formData.tiktokUrl}
                  onChange={(e) => setFormData({ ...formData, tiktokUrl: e.target.value })}
                  placeholder="https://tiktok.com/@yourhandle"
                />
              </div>
            </div>
            
            {/* Other Social Media Platforms */}
            <div className="pt-4 border-t">
              <div className="flex items-center justify-between mb-2">
                <Label>Other Platforms</Label>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setFormData({
                      ...formData,
                      otherSocialMedia: [...formData.otherSocialMedia, { platform: "", url: "" }]
                    });
                  }}
                >
                  + Add Platform
                </Button>
              </div>
              {formData.otherSocialMedia.map((social, index) => (
                <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-2">
                  <Input
                    placeholder="Platform name (e.g., Pinterest)"
                    value={social.platform}
                    onChange={(e) => {
                      const updated = [...formData.otherSocialMedia];
                      updated[index].platform = e.target.value;
                      setFormData({ ...formData, otherSocialMedia: updated });
                    }}
                  />
                  <div className="flex gap-2">
                    <Input
                      placeholder="https://..."
                      value={social.url}
                      onChange={(e) => {
                        const updated = [...formData.otherSocialMedia];
                        updated[index].url = e.target.value;
                        setFormData({ ...formData, otherSocialMedia: updated });
                      }}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        const updated = formData.otherSocialMedia.filter((_, i) => i !== index);
                        setFormData({ ...formData, otherSocialMedia: updated });
                      }}
                    >
                      ×
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        
        {/* Call to Action */}
        <Card>
          <CardHeader>
            <CardTitle>Call to Action</CardTitle>
            <CardDescription>Encourage visitors to take action</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="ctaText">CTA Text</Label>
              <Input
                id="ctaText"
                value={formData.ctaText}
                onChange={(e) => setFormData({ ...formData, ctaText: e.target.value })}
                placeholder="Ready to get started?"
              />
            </div>
            
            <div>
              <Label htmlFor="ctaButtonText">Button Text</Label>
              <Input
                id="ctaButtonText"
                value={formData.ctaButtonText}
                onChange={(e) => setFormData({ ...formData, ctaButtonText: e.target.value })}
                placeholder="Contact Us Today"
              />
            </div>
          </CardContent>
        </Card>
        
        {/* Logo Upload */}
        <Card>
          <CardHeader>
            <CardTitle>Business Logo</CardTitle>
            <CardDescription>Upload your business logo (optional)</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              {images.filter((img: any) => img.imageType === 'logo')[0] ? (
                <div className="relative border rounded-lg p-4 w-48 h-48 group">
                  <img
                    src={images.filter((img: any) => img.imageType === 'logo')[0].fileUrl}
                    alt="Business Logo"
                    className="w-full h-full object-contain"
                  />
                  <button
                    type="button"
                    onClick={async () => {
                      if (confirm("Delete logo?")) {
                        try {
                          await deleteImage.mutateAsync({ id: images.filter((img: any) => img.imageType === 'logo')[0].id });
                          toast.success("Logo deleted");
                          refetchImages();
                        } catch (error) {
                          toast.error("Failed to delete logo");
                        }
                      }
                    }}
                    className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <label htmlFor="logo-upload" className="border-2 border-dashed rounded-lg p-4 w-48 h-48 flex flex-col items-center justify-center hover:border-primary transition-colors cursor-pointer">
                  <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                  <p className="text-sm text-muted-foreground text-center">Upload Logo</p>
                  <Input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    id="logo-upload"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      
                      if (file.size > 5 * 1024 * 1024) {
                        toast.error("Logo must be less than 5MB");
                        return;
                      }
                      
                      if (!file.type.startsWith('image/')) {
                        toast.error("Please upload an image file");
                        return;
                      }
                      
                      try {
                        const reader = new FileReader();
                        reader.onload = async () => {
                          const base64 = reader.result as string;
                          const base64Data = base64.split(',')[1];
                          
                          toast.loading("Uploading logo...");
                          
                          const uploadResult = await uploadImage.mutateAsync({
                            fileData: base64Data,
                            fileName: file.name,
                            imageType: 'logo',
                          });
                          
                          await createImage.mutateAsync({
                            websiteId: website.id,
                            imageType: 'logo',
                            fileUrl: uploadResult.url,
                            fileName: file.name,
                            fileSize: file.size,
                            displayOrder: 0,
                          });
                          
                          toast.success("Logo uploaded successfully!");
                          refetchImages();
                        };
                        reader.readAsDataURL(file);
                      } catch (error) {
                        toast.error("Failed to upload logo");
                        console.error(error);
                      }
                    }}
                  />
                </label>
              )}
              <div className="text-sm text-muted-foreground">
                <p>Recommended: Square image (500x500px)</p>
                <p>Formats: PNG, JPG, SVG • Max size: 5MB</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Photo Gallery */}
        <Card>
          <CardHeader>
            <CardTitle>Photo Gallery</CardTitle>
            <CardDescription>Upload up to 6 photos to showcase your business</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {/* Existing images */}
              {images.filter((img: any) => img.imageType === 'gallery').map((image: any) => (
                <div key={image.id} className="relative border rounded-lg overflow-hidden aspect-square group">
                  <img
                    src={image.fileUrl}
                    alt={image.fileName}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={async () => {
                      if (confirm("Delete this image?")) {
                        try {
                          await deleteImage.mutateAsync({ id: image.id });
                          toast.success("Image deleted");
                          refetchImages();
                        } catch (error) {
                          toast.error("Failed to delete image");
                        }
                      }
                    }}
                    className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
              
              {/* Upload button (show only if less than 6 images) */}
              {images.filter((img: any) => img.imageType === 'gallery').length < 6 && (
                <label htmlFor="photo-upload" className="border-2 border-dashed rounded-lg p-4 flex flex-col items-center justify-center aspect-square hover:border-primary transition-colors cursor-pointer">
                <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground text-center">Upload Photo</p>
                <Input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  id="photo-upload"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    
                    // Validate file size (5MB max)
                    if (file.size > 5 * 1024 * 1024) {
                      toast.error("Image must be less than 5MB");
                      return;
                    }
                    
                    // Validate file type
                    if (!file.type.startsWith('image/')) {
                      toast.error("Please upload an image file");
                      return;
                    }
                    
                    try {
                      // Convert to base64
                      const reader = new FileReader();
                      reader.onload = async () => {
                        const base64 = reader.result as string;
                        const base64Data = base64.split(',')[1]; // Remove data:image/...;base64, prefix
                        
                        toast.loading("Uploading image...");
                        
                        // Upload image
                        const uploadResult = await uploadImage.mutateAsync({
                          fileData: base64Data,
                          fileName: file.name,
                          imageType: 'gallery',
                        });
                        
                        // Create image record
                        await createImage.mutateAsync({
                          websiteId: website.id,
                          imageType: 'gallery',
                          fileUrl: uploadResult.url,
                          fileName: file.name,
                          fileSize: file.size,
                          displayOrder: images.length,
                        });
                        
                        toast.success("Image uploaded successfully!");
                        refetchImages();
                      };
                      reader.readAsDataURL(file);
                    } catch (error) {
                      toast.error("Failed to upload image");
                      console.error(error);
                    }
                  }}
                />
              </label>
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              Supported formats: JPG, PNG, WebP • Max size: 5MB per image • Up to 6 images total
            </p>
          </CardContent>
        </Card>
        
        {/* Template Selection */}
        <Card>
          <CardHeader>
            <CardTitle>Website Template</CardTitle>
            <CardDescription>Choose a different design for your website</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div 
                className={`border-2 rounded-lg overflow-hidden cursor-pointer transition-all ${
                  formData.templateId === 1 ? 'border-primary ring-2 ring-primary' : 'border-gray-200 hover:border-primary'
                }`}
                onClick={() => setFormData({ ...formData, templateId: 1 })}
              >
                <div className="aspect-[3/4] bg-gray-100 overflow-hidden">
                  <img 
                    src="/template-professional.webp" 
                    alt="Professional template" 
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-3 bg-white">
                  <div className="font-semibold">Professional</div>
                  <div className="text-xs text-muted-foreground">Clean & modern</div>
                </div>
              </div>
              
              <div 
                className={`border-2 rounded-lg overflow-hidden cursor-pointer transition-all ${
                  formData.templateId === 2 ? 'border-primary ring-2 ring-primary' : 'border-gray-200 hover:border-primary'
                }`}
                onClick={() => setFormData({ ...formData, templateId: 2 })}
              >
                <div className="aspect-[3/4] bg-gray-100 overflow-hidden">
                  <img 
                    src="/template-bold.webp" 
                    alt="Bold template" 
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-3 bg-white">
                  <div className="font-semibold">Bold</div>
                  <div className="text-xs text-muted-foreground">Eye-catching</div>
                </div>
              </div>
              
              <div 
                className={`border-2 rounded-lg overflow-hidden cursor-pointer transition-all ${
                  formData.templateId === 3 ? 'border-primary ring-2 ring-primary' : 'border-gray-200 hover:border-primary'
                }`}
                onClick={() => setFormData({ ...formData, templateId: 3 })}
              >
                <div className="aspect-[3/4] bg-gray-100 overflow-hidden">
                  <img 
                    src="/template-classic.webp" 
                    alt="Classic template" 
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-3 bg-white">
                  <div className="font-semibold">Classic</div>
                  <div className="text-xs text-muted-foreground">Traditional</div>
                </div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              Click on a template to select it, then save your changes to apply the new design.
            </p>
          </CardContent>
        </Card>
        
        {/* Brand Colors */}
        <Card>
          <CardHeader>
            <CardTitle>Brand Colors</CardTitle>
            <CardDescription>Customize your website colors</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="primaryColor">Primary Color</Label>
                <div className="flex gap-2 mt-2">
                  <Input
                    id="primaryColor"
                    type="color"
                    value={formData.primaryColor}
                    onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
                    className="w-20 h-10 cursor-pointer"
                  />
                  <Input
                    value={formData.primaryColor}
                    onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
                    placeholder="#0ea5e9"
                    className="flex-1"
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Used for buttons, headings, and accents
                </p>
              </div>
              
              <div>
                <Label htmlFor="secondaryColor">Secondary Color</Label>
                <div className="flex gap-2 mt-2">
                  <Input
                    id="secondaryColor"
                    type="color"
                    value={formData.secondaryColor}
                    onChange={(e) => setFormData({ ...formData, secondaryColor: e.target.value })}
                    className="w-20 h-10 cursor-pointer"
                  />
                  <Input
                    value={formData.secondaryColor}
                    onChange={(e) => setFormData({ ...formData, secondaryColor: e.target.value })}
                    placeholder="#0c4a6e"
                    className="flex-1"
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Used for secondary elements and hover states
                </p>
              </div>
            </div>
            
            <div className="mt-4">
              <Label htmlFor="backgroundColor">Background Color</Label>
              <div className="flex gap-2 mt-2">
                <Input
                  id="backgroundColor"
                  type="color"
                  value={formData.backgroundColor}
                  onChange={(e) => setFormData({ ...formData, backgroundColor: e.target.value })}
                  className="w-20 h-10 cursor-pointer"
                />
                <Input
                  value={formData.backgroundColor}
                  onChange={(e) => setFormData({ ...formData, backgroundColor: e.target.value })}
                  placeholder="#ffffff"
                  className="flex-1"
                />
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Main background color for your website
              </p>
            </div>
          </CardContent>
        </Card>
        
        
        {/* Bottom Save Button */}
        <div className="flex justify-end">
          <Button onClick={handleSave} disabled={updateWebsite.isPending} size="lg">
            {updateWebsite.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </>
            )}
          </Button>
        </div>
      </div>
    </ClientDashboardLayout>
  );
}

