import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { APP_LOGO, getLoginUrl } from "@/const";
import { ArrowLeft } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useEffect } from "react";

export default function Signup() {
  const [, setLocation] = useLocation();
  
  // Get plan from URL query params
  const urlParams = new URLSearchParams(window.location.search);
  const selectedPlan = urlParams.get('plan') || '';

  useEffect(() => {
    // If user is already logged in, they'll be redirected by the auth flow
    // Otherwise, show the signup page
  }, []);

  const handleSignup = () => {
    // Redirect to Manus OAuth login
    // After login, user will be redirected to onboarding
    window.location.href = getLoginUrl();
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b bg-white/50 backdrop-blur-sm">
        <div className="container py-4 flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-3 cursor-pointer">
              <img src={APP_LOGO} alt="1PageCo" className="h-10" />
            </div>
          </Link>
          <Link href="/">
            <Button variant="ghost">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center py-12">
        <div className="container max-w-md">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Create Your Account</CardTitle>
              <CardDescription>
                {selectedPlan 
                  ? `You've selected the ${selectedPlan.toUpperCase()} plan. Let's get started!`
                  : "Sign up to start building your website"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-muted p-4 rounded-lg text-sm">
                <p className="font-semibold mb-2">What happens next:</p>
                <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
                  <li>Create your account (takes 30 seconds)</li>
                  <li>Answer a few questions about your business</li>
                  <li>Upload your logo and photos</li>
                  <li>Choose your plan and payment</li>
                  <li>Your website goes live!</li>
                </ol>
              </div>

              <Button 
                className="w-full" 
                size="lg"
                onClick={handleSignup}
              >
                Sign Up with Manus
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                By signing up, you agree to our{" "}
                <a href="/terms" className="underline hover:text-foreground">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="/privacy" className="underline hover:text-foreground">
                  Privacy Policy
                </a>
              </p>

              <div className="text-center pt-4 border-t">
                <p className="text-sm text-muted-foreground">
                  Already have an account?{" "}
                  <a 
                    href={getLoginUrl()} 
                    className="text-primary font-semibold hover:underline"
                  >
                    Sign in
                  </a>
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Trust Indicators */}
          <div className="mt-8 text-center space-y-2">
            <p className="text-sm text-muted-foreground">🔒 Secure signup • 30-day money-back guarantee</p>
            <p className="text-sm text-muted-foreground">✓ No credit card required to start</p>
          </div>
        </div>
      </div>
    </div>
  );
}

