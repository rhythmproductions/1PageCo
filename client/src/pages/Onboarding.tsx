import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight, Upload, Check } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { useLocation } from "wouter";
import { APP_LOGO } from "@/const";
import ImageUpload from "@/components/ImageUpload";

/**
 * Multi-step onboarding flow based on Making Websites Win framework
 * Guides clients through business questions and asset uploads
 */

type OnboardingStep = 
  | "business-basics"
  | "business-details"
  | "value-proposition"
  | "contact-info"
  | "logo-upload"
  | "photos-upload"
  | "template-selection"
  | "plan-selection"
  | "review"
  | "preview";

export default function Onboarding() {
  const { user, loading } = useAuth();
  const [, setLocation] = useLocation();
  const [currentStep, setCurrentStep] = useState<OnboardingStep>("business-basics");
  
  // Check if client already exists and redirect to dashboard
  const { data: existingClient } = trpc.clients.me.useQuery(undefined, {
    enabled: !!user,
  });
  
  useEffect(() => {
    if (existingClient) {
      toast.info("You already have a profile. Redirecting to dashboard...");
      setLocation("/dashboard");
    }
  }, [existingClient, setLocation]);
  const [formData, setFormData] = useState({
    // Business basics
    businessName: "",
    industry: "",
    subdomain: "",
    
    // Business details
    tagline: "",
    businessDescription: "",
    yearsInBusiness: "",
    
    // Value proposition
    mainService: "",
    targetCustomer: "",
    uniqueValue: "",
    whoYouServe: "",
    biggestChallenge: "",
    whatMakesYouDifferent: "",
    
    // Contact info
    email: "",
    phone: "",
    hasPhysicalLocation: true,
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "USA",
    
    // Social media
    facebookUrl: "",
    instagramUrl: "",
    
    // CTA
    ctaText: "",
    ctaButtonText: "",
    
    // Uploads
    logoUrl: "",
    photos: [] as File[],
    
    // Selections
    templateId: 1,
    planType: "basic" as "basic" | "plus",
    billingCycle: "monthly" as "monthly" | "annual",
    
    // Colors
    primaryColor: "#0ea5e9",
    secondaryColor: "#0c4a6e",
    
    // Discount code
    discountCode: "",
  });

  const createClient = trpc.clients.create.useMutation();
  const createWebsite = trpc.websites.create.useMutation();
  const saveOnboarding = trpc.onboarding.save.useMutation();

  const steps: OnboardingStep[] = [
    "business-basics",
    "business-details",
    "value-proposition",
    "contact-info",
    "logo-upload",
    "photos-upload",
    "template-selection",
    "plan-selection",
    "review",
    "preview",
  ];
  
  const [createdSubdomain, setCreatedSubdomain] = useState<string>("");

  const currentStepIndex = steps.indexOf(currentStep);
  const progress = ((currentStepIndex + 1) / steps.length) * 100;

  const handleNext = () => {
    const nextIndex = currentStepIndex + 1;
    if (nextIndex < steps.length) {
      setCurrentStep(steps[nextIndex]);
    }
  };

  const handleBack = () => {
    const prevIndex = currentStepIndex - 1;
    if (prevIndex >= 0) {
      setCurrentStep(steps[prevIndex]);
    }
  };

  const handleSubmit = async () => {
    try {
      // Create client profile
      const client = await createClient.mutateAsync({
        businessName: formData.businessName,
        subdomain: formData.subdomain,
        planType: formData.planType,
        billingCycle: formData.billingCycle,
      });

      // Create website with all the onboarding data
      await createWebsite.mutateAsync({
        templateId: formData.templateId || 1,
        businessName: formData.businessName,
        businessDescription: formData.businessDescription || "",
        industry: formData.industry || "",
        tagline: formData.tagline || "",
        email: formData.email || "",
        phone: formData.phone || "",
        address: formData.address || "",
        city: formData.city || "",
        state: formData.state || "",
        zip: formData.zip || "",
        country: formData.country || "USA",
        businessHours: "",
        facebookUrl: formData.facebookUrl || "",
        instagramUrl: formData.instagramUrl || "",
        twitterUrl: "",
        linkedinUrl: "",
        ctaText: formData.ctaText || "Get Started",
        ctaButtonText: formData.ctaButtonText || "Contact Us",
      });

      // Save onboarding responses
      await saveOnboarding.mutateAsync({
        responses: formData,
      });

      toast.success("Website created successfully!");
      setCreatedSubdomain(formData.subdomain);
      setCurrentStep("preview");
    } catch (error: any) {
      console.error("Onboarding error:", error);
      toast.error(error.message || "Failed to create website. Please try again.");
    }
  };

  const updateFormData = (updates: Partial<typeof formData>) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!user) {
    setLocation("/signup");
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container py-4">
          <img src={APP_LOGO} alt="1PageCo" className="h-10" />
        </div>
      </header>

      {/* Progress Bar */}
      <div className="border-b bg-white">
        <div className="container py-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">
              Step {currentStepIndex + 1} of {steps.length}
            </span>
            <span className="text-sm text-muted-foreground">
              {Math.round(progress)}% Complete
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-12">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>{getStepTitle(currentStep)}</CardTitle>
              <CardDescription>{getStepDescription(currentStep)}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {renderStepContent(currentStep, formData, updateFormData, setLocation)}

              {/* Navigation */}
              {currentStep !== "preview" && (
              <div className="flex justify-between pt-6 border-t">
                <Button
                  variant="outline"
                  onClick={handleBack}
                  disabled={currentStepIndex === 0}
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>

                {currentStep === "review" ? (
                  <Button
                    onClick={handleSubmit}
                    disabled={createClient.isPending}
                  >
                    {createClient.isPending ? "Creating..." : "Complete Setup"}
                    <Check className="ml-2 h-4 w-4" />
                  </Button>
                ) : (
                  <Button onClick={handleNext}>
                    Next
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                )}
              </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function getStepTitle(step: OnboardingStep): string {
  const titles: Record<OnboardingStep, string> = {
    "business-basics": "Let's Start with the Basics",
    "business-details": "Tell Us About Your Business",
    "value-proposition": "What Makes You Special?",
    "contact-info": "How Can Customers Reach You?",
    "logo-upload": "Upload Your Logo",
    "photos-upload": "Add Your Photos",
    "template-selection": "Choose Your Design",
    "plan-selection": "Select Your Plan",
    "review": "Review & Confirm",
    "preview": "Your Website is Live!",
  };
  return titles[step];
}

function getStepDescription(step: OnboardingStep): string {
  const descriptions: Record<OnboardingStep, string> = {
    "business-basics": "We need a few details to get started",
    "business-details": "Help us understand what you do",
    "value-proposition": "What do your customers love about you?",
    "contact-info": "Make it easy for customers to connect",
    "logo-upload": "Your logo helps customers recognize your brand",
    "photos-upload": "Show off your work, products, or team",
    "template-selection": "Pick a design that fits your style",
    "plan-selection": "Choose the features you need",
    "review": "Make sure everything looks good",
    "preview": "Here's a preview of your new website",
  };
  return descriptions[step];
}

function renderStepContent(
  step: OnboardingStep,
  formData: any,
  updateFormData: (updates: any) => void,
  setLocation?: (path: string) => void
) {
  switch (step) {
    case "business-basics":
      return (
        <div className="space-y-4">
          <div>
            <Label htmlFor="businessName">Business Name *</Label>
            <Input
              id="businessName"
              value={formData.businessName}
              onChange={(e) => updateFormData({ businessName: e.target.value })}
              placeholder="e.g., Smith's Plumbing"
            />
          </div>
          <div>
            <Label htmlFor="industry">Industry *</Label>
            <Select
              value={formData.industry}
              onValueChange={(value) => updateFormData({ industry: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select your industry" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="retail">Retail</SelectItem>
                <SelectItem value="food">Food & Beverage</SelectItem>
                <SelectItem value="professional">Professional Services</SelectItem>
                <SelectItem value="health">Health & Wellness</SelectItem>
                <SelectItem value="home">Home Services</SelectItem>
                <SelectItem value="beauty">Beauty & Personal Care</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="subdomain">Choose Your Website Address *</Label>
            <div className="flex items-center gap-2">
              <Input
                id="subdomain"
                value={formData.subdomain}
                onChange={(e) => updateFormData({ subdomain: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '') })}
                placeholder="yourbusiness"
              />
              <span className="text-muted-foreground whitespace-nowrap">.1pageco.com</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              This will be your website address. You can add a custom domain later.
            </p>
          </div>
        </div>
      );

    case "business-details":
      return (
        <div className="space-y-4">
          <div>
            <Label htmlFor="tagline">Tagline or Slogan</Label>
            <Input
              id="tagline"
              value={formData.tagline}
              onChange={(e) => updateFormData({ tagline: e.target.value })}
              placeholder="e.g., Quality Plumbing Services Since 1995"
            />
          </div>
          <div>
            <Label htmlFor="businessDescription">Business Description *</Label>
            <Textarea
              id="businessDescription"
              value={formData.businessDescription}
              onChange={(e) => updateFormData({ businessDescription: e.target.value })}
              placeholder="Describe what you do and who you serve..."
              rows={4}
            />
            <p className="text-xs text-muted-foreground mt-1">
              Tell customers what you do in 2-3 sentences
            </p>
          </div>
        </div>
      );

    case "value-proposition":
      return (
        <div className="space-y-4">
          <div>
            <Label htmlFor="whoYouServe">Who do you serve? *</Label>
            <Textarea
              id="whoYouServe"
              value={formData.whoYouServe}
              onChange={(e) => updateFormData({ whoYouServe: e.target.value })}
              placeholder="e.g., We serve busy professionals who need reliable plumbing services. Our typical clients are homeowners and small business owners. They value quality work and clear communication."
              rows={3}
            />
            <p className="text-xs text-muted-foreground mt-1">
              Write 2-3 sentences about your ideal customers. Type "I'm not sure" if you need to think about it.
            </p>
          </div>
          <div>
            <Label htmlFor="biggestChallenge">What's the biggest challenge they face that you solve? *</Label>
            <Textarea
              id="biggestChallenge"
              value={formData.biggestChallenge}
              onChange={(e) => updateFormData({ biggestChallenge: e.target.value })}
              placeholder="e.g., They struggle to find trustworthy plumbers who show up on time. Many have been burned by unreliable service providers. They need someone who respects their time and does quality work."
              rows={3}
            />
            <p className="text-xs text-muted-foreground mt-1">
              Write 2-3 sentences about the problem you solve. You can always update this later.
            </p>
          </div>
          <div>
            <Label htmlFor="whatMakesYouDifferent">What makes you different? (optional)</Label>
            <Textarea
              id="whatMakesYouDifferent"
              value={formData.whatMakesYouDifferent}
              onChange={(e) => updateFormData({ whatMakesYouDifferent: e.target.value })}
              placeholder="e.g., We offer 24/7 emergency service with guaranteed 2-hour response times. Our family has been serving this community for over 20 years. Every job comes with a lifetime warranty on workmanship."
              rows={3}
            />
            <p className="text-xs text-muted-foreground mt-1">
              Write 2-3 sentences about what sets you apart from competitors.
            </p>
          </div>
        </div>
      );

    case "contact-info":
      return (
        <div className="space-y-4">
          <div>
            <Label htmlFor="email">Email Address *</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => updateFormData({ email: e.target.value })}
              placeholder="contact@yourbusiness.com"
            />
          </div>
          <div>
            <Label htmlFor="phone">Phone Number *</Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => updateFormData({ phone: e.target.value })}
              placeholder="(555) 123-4567"
            />
          </div>
          
          <div className="border-t pt-4 mt-4">
            <div className="flex items-center space-x-2 mb-4">
              <input
                type="checkbox"
                id="hasPhysicalLocation"
                checked={formData.hasPhysicalLocation}
                onChange={(e) => updateFormData({ hasPhysicalLocation: e.target.checked })}
                className="h-4 w-4 rounded border-gray-300"
              />
              <Label htmlFor="hasPhysicalLocation" className="font-normal cursor-pointer">
                I have a physical location to display
              </Label>
            </div>
            
            {formData.hasPhysicalLocation && (
              <div className="space-y-4 pl-6">
                <div>
                  <Label htmlFor="address">Street Address (optional)</Label>
                  <Input
                    id="address"
                    value={formData.address}
                    onChange={(e) => updateFormData({ address: e.target.value })}
                    placeholder="123 Main Street"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Leave blank if you prefer to only show city/state
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city">City *</Label>
                    <Input
                      id="city"
                      value={formData.city}
                      onChange={(e) => updateFormData({ city: e.target.value })}
                      placeholder="San Francisco"
                    />
                  </div>
                  <div>
                    <Label htmlFor="state">State/Province *</Label>
                    <Input
                      id="state"
                      value={formData.state}
                      onChange={(e) => updateFormData({ state: e.target.value })}
                      placeholder="CA"
                    />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground italic">
                  💡 Multiple locations coming soon!
                </p>
              </div>
            )}
          </div>
        </div>
      );

    case "logo-upload":
      return (
        <div className="space-y-4">
          <ImageUpload
            label="Upload Your Logo"
            imageType="logo"
            currentImageUrl={formData.logoUrl}
            onUploadComplete={(url) => updateFormData({ logoUrl: url })}
            maxSizeMB={2}
          />
          <p className="text-sm text-muted-foreground">
            Your logo helps customers recognize your brand instantly
          </p>
        </div>
      );

    case "photos-upload":
      return (
        <div className="space-y-4">
          <div className="border-2 border-dashed rounded-lg p-8 text-center">
            <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <p className="mb-2">Upload up to 6 photos</p>
            <p className="text-sm text-muted-foreground mb-4">PNG or JPG, max 5MB each</p>
            <Input
              type="file"
              accept="image/png,image/jpeg"
              multiple
              onChange={(e) => {
                const files = Array.from(e.target.files || []);
                updateFormData({ photos: files });
              }}
            />
          </div>
          {formData.photos.length > 0 && (
            <p className="text-sm text-green-600">
              ✓ {formData.photos.length} photo(s) uploaded
            </p>
          )}
        </div>
      );

    case "template-selection":
      return (
        <div className="space-y-6">
          <div>
            <Label className="text-base mb-4 block">Choose Your Template</Label>
            <p className="text-sm text-muted-foreground mb-4">
              You can change your template anytime from your dashboard
            </p>
            <RadioGroup
              value={formData.templateId.toString()}
              onValueChange={(value) => updateFormData({ templateId: parseInt(value) })}
              className="grid grid-cols-1 md:grid-cols-3 gap-4"
            >
              <div className="border-2 rounded-lg overflow-hidden hover:border-primary transition-colors">
                <Label htmlFor="template-1" className="cursor-pointer">
                  <div className="aspect-[3/4] bg-gray-100 overflow-hidden">
                    <img 
                      src="/template-professional.webp" 
                      alt="Professional template preview" 
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-4 bg-white border-t">
                    <div className="flex items-center gap-2">
                      <RadioGroupItem value="1" id="template-1" />
                      <div>
                        <div className="font-semibold">Professional</div>
                        <div className="text-xs text-muted-foreground">Clean & modern</div>
                      </div>
                    </div>
                  </div>
                </Label>
              </div>
              
              <div className="border-2 rounded-lg overflow-hidden hover:border-primary transition-colors">
                <Label htmlFor="template-2" className="cursor-pointer">
                  <div className="aspect-[3/4] bg-gray-100 overflow-hidden">
                    <img 
                      src="/template-bold.webp" 
                      alt="Bold template preview" 
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-4 bg-white border-t">
                    <div className="flex items-center gap-2">
                      <RadioGroupItem value="2" id="template-2" />
                      <div>
                        <div className="font-semibold">Bold</div>
                        <div className="text-xs text-muted-foreground">Eye-catching</div>
                      </div>
                    </div>
                  </div>
                </Label>
              </div>
              
              <div className="border-2 rounded-lg overflow-hidden hover:border-primary transition-colors">
                <Label htmlFor="template-3" className="cursor-pointer">
                  <div className="aspect-[3/4] bg-gray-100 overflow-hidden">
                    <img 
                      src="/template-classic.webp" 
                      alt="Classic template preview" 
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-4 bg-white border-t">
                    <div className="flex items-center gap-2">
                      <RadioGroupItem value="3" id="template-3" />
                      <div>
                        <div className="font-semibold">Classic</div>
                        <div className="text-xs text-muted-foreground">Traditional</div>
                      </div>
                    </div>
                  </div>
                </Label>
              </div>
            </RadioGroup>
          </div>
          
          <div className="border-t pt-6">
            <Label className="text-base mb-4 block">Choose Your Brand Colors</Label>
            <p className="text-sm text-muted-foreground mb-4">
              Pick colors that match your brand. You can adjust these later.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="primaryColor">Primary Color</Label>
                <div className="flex gap-2 mt-2">
                  <Input
                    id="primaryColor"
                    type="color"
                    value={formData.primaryColor}
                    onChange={(e) => updateFormData({ primaryColor: e.target.value })}
                    className="w-20 h-10 cursor-pointer"
                  />
                  <Input
                    value={formData.primaryColor}
                    onChange={(e) => updateFormData({ primaryColor: e.target.value })}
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
                    onChange={(e) => updateFormData({ secondaryColor: e.target.value })}
                    className="w-20 h-10 cursor-pointer"
                  />
                  <Input
                    value={formData.secondaryColor}
                    onChange={(e) => updateFormData({ secondaryColor: e.target.value })}
                    placeholder="#0c4a6e"
                    className="flex-1"
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Used for secondary elements and hover states
                </p>
              </div>
            </div>
          </div>
        </div>
      );

    case "plan-selection":
      return (
        <div className="space-y-4">
          <RadioGroup
            value={formData.planType}
            onValueChange={(value: "basic" | "plus") => updateFormData({ planType: value })}
          >
            <div className="flex items-start space-x-2 border rounded-lg p-4">
              <RadioGroupItem value="basic" id="plan-basic" className="mt-1" />
              <Label htmlFor="plan-basic" className="flex-1 cursor-pointer">
                <div className="font-semibold">BASIC - $18.25/month</div>
                <div className="text-sm text-muted-foreground">
                  Perfect for getting started online
                </div>
              </Label>
            </div>
            <div className="flex items-start space-x-2 border-2 border-primary rounded-lg p-4">
              <RadioGroupItem value="plus" id="plan-plus" className="mt-1" />
              <Label htmlFor="plan-plus" className="flex-1 cursor-pointer">
                <div className="font-semibold">PLUS - $30.50/month (Recommended)</div>
                <div className="text-sm text-muted-foreground">
                  All features including contact form, map, and analytics
                </div>
              </Label>
            </div>
          </RadioGroup>

          <div className="pt-4">
            <Label>Billing Cycle</Label>
            <RadioGroup
              value={formData.billingCycle}
              onValueChange={(value: "monthly" | "annual") => updateFormData({ billingCycle: value })}
              className="mt-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="monthly" id="billing-monthly" />
                <Label htmlFor="billing-monthly" className="cursor-pointer">
                  Monthly
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="annual" id="billing-annual" />
                <Label htmlFor="billing-annual" className="cursor-pointer">
                  Annual (Save 2 months!)
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="pt-4 border-t">
            <Label htmlFor="discountCode">Discount Code (Optional)</Label>
            <Input
              id="discountCode"
              value={formData.discountCode}
              onChange={(e) => updateFormData({ discountCode: e.target.value.toUpperCase() })}
              placeholder="Enter code"
              className="mt-2"
            />
            {formData.discountCode === "TEST" && (
              <p className="text-sm text-green-600 mt-1">✓ 100% discount applied!</p>
            )}
          </div>
        </div>
      );

    case "review":
      return (
        <div className="space-y-4">
          <div className="bg-primary/10 border border-primary p-4 rounded-lg mb-4">
            <p className="text-sm font-medium text-center">
              🎉 Your website is being created! Click "Complete Setup" below to finish.
            </p>
          </div>
          <div className="bg-muted p-4 rounded-lg">
            <h4 className="font-semibold mb-2">Business Information</h4>
            <dl className="space-y-1 text-sm">
              <div><dt className="inline font-medium">Name:</dt> <dd className="inline">{formData.businessName}</dd></div>
              <div><dt className="inline font-medium">Website:</dt> <dd className="inline">{formData.subdomain}.1pageco.com</dd></div>
              <div><dt className="inline font-medium">Industry:</dt> <dd className="inline">{formData.industry}</dd></div>
            </dl>
          </div>
          <div className="bg-muted p-4 rounded-lg">
            <h4 className="font-semibold mb-2">Selected Plan</h4>
            <p className="text-sm">
              {formData.planType.toUpperCase()} - {formData.billingCycle === "monthly" ? "Monthly" : "Annual"} billing
            </p>
          </div>
        </div>
      );

    case "preview":
      return (
        <div className="space-y-4">
          <div className="bg-primary/10 border border-primary p-4 rounded-lg">
            <p className="text-sm font-medium text-center">
              ✅ Your website is live at <strong>{formData.subdomain}.1pageco.com</strong>
            </p>
          </div>
          
          <div className="border rounded-lg overflow-hidden" style={{ height: '600px' }}>
            <iframe 
              src={`/view?subdomain=${formData.subdomain}`}
              className="w-full h-full"
              title="Website Preview"
            />
          </div>
          
          <div className="flex justify-center pt-4">
            <Button 
              size="lg" 
              onClick={() => setLocation?.("/dashboard")}
              className="w-full md:w-auto"
            >
              Go to Dashboard
            </Button>
          </div>
        </div>
      );

    default:
      return null;
  }
}

