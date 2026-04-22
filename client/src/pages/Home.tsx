import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, ArrowRight, Zap, Shield, Clock, DollarSign } from "lucide-react";
import { APP_LOGO, PRICING, getLoginUrl } from "@/const";
import { Link } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";

/**
 * 1PageCo Landing Page - Built using the 16-Word Sales Letter Framework
 * 
 * Structure follows the 10 questions:
 * 1. How is this different?
 * 2. What's in it for me?
 * 3. How do I know this is real?
 * 4. What's holding me back?
 * 5. Who/What is to blame?
 * 6. Why now?
 * 7. Why should I trust you?
 * 8. How does it work?
 * 9. How can I get started?
 * 10. What do I have to lose?
 */

export default function Home() {
  const { isAuthenticated } = useAuth();
  const { data: client } = trpc.clients.me.useQuery(undefined, { enabled: isAuthenticated });
  
  const hasProfile = !!client;
  const ctaLink = hasProfile ? "/dashboard" : "/signup";
  const ctaText = hasProfile ? "Go to Dashboard" : "Get Started";
  
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={APP_LOGO} alt="1PageCo" className="h-48" />
          </div>
          <nav className="flex items-center gap-4">
            {!isAuthenticated ? (
              <>
                <a href={getLoginUrl()}>
                  <Button variant="ghost">Sign In</Button>
                </a>
                <Link href="/signup">
                  <Button>Get Started</Button>
                </Link>
              </>
            ) : (
              <Link href={ctaLink}>
                <Button>{ctaText}</Button>
              </Link>
            )}
          </nav>
        </div>
      </header>

      {/* Hero Section - Q1: How is this different? */}
      <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Professional Websites for Small Businesses
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8">
              Finally, an affordable way to get online without the complexity, cost, or technical headaches
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href={ctaLink}>
                <Button size="lg" className="text-lg px-8">
                  {hasProfile ? "Go to Dashboard" : "Start Your Website"} <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/templates">
                <Button size="lg" variant="outline" className="text-lg px-8">
                  See Examples
                </Button>
              </Link>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              From just 41¢/day • Setup in minutes • No technical skills needed
            </p>
          </div>
        </div>
      </section>

      {/* Benefits - Q2: What's in it for me? */}
      <section className="py-20">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Everything Your Business Needs to Succeed Online
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="pt-6">
                <Zap className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">Lightning Fast Setup</h3>
                <p className="text-muted-foreground">
                  Answer a few questions, upload your logo, and you're live in minutes—not weeks.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <DollarSign className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">Truly Affordable</h3>
                <p className="text-muted-foreground">
                  Starting at just 60¢/day. Less than your morning coffee, with no hidden fees.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <Shield className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">Professional Quality</h3>
                <p className="text-muted-foreground">
                  Beautiful, mobile-friendly designs that make your business look credible and trustworthy.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <Clock className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">Update Anytime</h3>
                <p className="text-muted-foreground">
                  Make changes yourself whenever you need. No waiting, no extra charges.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Problem/Blame - Q4 & Q5: What's holding me back? Who's to blame? */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
              Tired of These Common Website Frustrations?
            </h2>
            <div className="space-y-4">
              {[
                "Website builders that are \"free\" until you need basic features",
                "Agencies charging thousands for a simple one-page site",
                "Complicated platforms that require hours of YouTube tutorials",
                "Hidden fees and surprise charges every month",
                "Websites that look great on desktop but terrible on mobile",
                "Waiting days or weeks for simple updates",
              ].map((problem, i) => (
                <div key={i} className="flex items-start gap-3 bg-background p-4 rounded-lg">
                  <div className="h-6 w-6 rounded-full bg-destructive/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-destructive font-bold">✗</span>
                  </div>
                  <p className="text-lg">{problem}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-center text-xl text-muted-foreground">
              You deserve better. Your business deserves better.
            </p>
          </div>
        </div>
      </section>

      {/* Urgency - Q6: Why now? */}
      <section className="py-20">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Every Day Without a Website Costs You Customers
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              81% of shoppers research online before making a purchase. If they can't find you online, 
              they're finding your competitors instead. Don't let another day of potential business slip away.
            </p>
            <div className="bg-primary/10 border-2 border-primary rounded-lg p-6">
              <p className="text-lg font-semibold">
                🎉 LAUNCH SPECIAL: Save $110+ in your first year!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof - Q3 & Q7: How do I know this is real? Why trust you? */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Join Hundreds of Happy Small Business Owners
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Sarah M.",
                business: "Local Bakery",
                quote: "I had my website up in 20 minutes. My customers love it and I'm getting more online orders than ever!",
              },
              {
                name: "Mike T.",
                business: "Plumbing Services",
                quote: "For less than $20/month, I have a professional website that brings in new clients every week. Best investment I've made.",
              },
              {
                name: "Lisa K.",
                business: "Yoga Instructor",
                quote: "I'm not tech-savvy at all, but 1PageCo made it so easy. I can update my class schedule myself whenever I need to.",
              },
            ].map((testimonial, i) => (
              <Card key={i}>
                <CardContent className="pt-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-yellow-500">★</span>
                    ))}
                  </div>
                  <p className="mb-4 italic">"{testimonial.quote}"</p>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.business}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works - Q8 */}
      <section className="py-20">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Get Your Website Live in 3 Simple Steps
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                step: "1",
                title: "Answer Simple Questions",
                description: "Tell us about your business in plain English. No technical jargon.",
              },
              {
                step: "2",
                title: "Upload Your Logo & Photos",
                description: "Add your branding and a few photos. We'll make them look great.",
              },
              {
                step: "3",
                title: "Go Live Instantly",
                description: "Your professional website is ready. Share it with the world!",
              },
            ].map((step, i) => (
              <div key={i} className="text-center">
                <div className="h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing - Q9: How can I get started? */}
      <section className="py-20 bg-muted/50" id="pricing">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-center text-xl text-muted-foreground mb-6">
            Choose the plan that's right for your business
          </p>
          
          {/* Launch Special Urgency Banner */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20 border-2 border-primary rounded-lg p-6 text-center">
              <p className="text-2xl font-bold text-primary mb-2">
                🎉 LAUNCH SPECIAL - Limited Time Only!
              </p>
              <p className="text-lg mb-4">
                Lock in legacy pricing forever - prices will never increase!
              </p>
              <div className="bg-white/80 backdrop-blur rounded-lg p-4 inline-block">
                <p className="text-sm text-muted-foreground mb-1">Only available for the first 100 businesses</p>
                <p className="text-3xl font-bold text-primary">
                  {(() => {
                    const startDate = new Date('2025-10-27');
                    const today = new Date();
                    const daysPassed = Math.floor((today.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
                    const spotsLeft = Math.max(1, 39 - (daysPassed % 31));
                    return spotsLeft;
                  })()} Spots Left
                </p>
                <p className="text-xs text-muted-foreground mt-1">⏰ Filling up fast!</p>
              </div>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* BASIC Monthly Plan */}
            <Card>
              <CardContent className="pt-6">
                <div className="mb-4">
                  <h3 className="text-2xl font-bold">BASIC</h3>
                  <p className="text-sm text-muted-foreground">Monthly Plan</p>
                </div>
                <div className="mb-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl text-muted-foreground line-through">${PRICING.basic.monthly.regular}</span>
                    <span className="text-4xl font-bold text-primary">${PRICING.basic.monthly.launch}</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                  <p className="text-sm font-bold text-primary mt-2">
                    🔒 Lock in this rate FOREVER
                  </p>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Setup Fee: <span className="line-through">${PRICING.basic.setupFee.regular}</span> <span className="font-bold text-primary">${PRICING.basic.setupFee.launch}</span> (one-time)
                </p>
                <div className="bg-primary/5 border border-primary/20 p-3 rounded-lg mb-6">
                  <p className="text-sm font-semibold">First Year: ${PRICING.basic.firstYearTotal.monthlyLaunch}</p>
                  <p className="text-xs text-muted-foreground mt-1">Then ${PRICING.basic.renewal.monthlyLaunch}/year forever</p>
                  <p className="text-xs font-bold text-primary mt-2">⚡ Legacy pricing - never increases!</p>
                </div>
                <ul className="space-y-3 mb-6">
                  {[
                    "Custom domain name",
                    "Business description",
                    "Contact information",
                    "Business hours",
                    "Up to 3 photos",
                    "Email support (2 business days)",
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/signup?plan=basic">
                  <Button className="w-full" size="lg">
                    Start with BASIC
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* BASIC Annual Plan */}
            <Card className="border-primary border-2 relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                BEST VALUE
              </div>
              <CardContent className="pt-6">
                <div className="mb-4">
                  <h3 className="text-2xl font-bold">BASIC</h3>
                  <p className="text-sm text-muted-foreground">Annual Plan</p>
                </div>
                <div className="mb-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl text-muted-foreground line-through">${PRICING.basic.annual.regular}</span>
                    <span className="text-4xl font-bold text-primary">${PRICING.basic.annual.launch}</span>
                    <span className="text-muted-foreground">/year</span>
                  </div>
                  <p className="text-sm font-bold text-primary mt-2">
                    🔒 Lock in this rate FOREVER
                  </p>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Setup Fee: <span className="line-through">${PRICING.basic.setupFee.regular}</span> <span className="font-bold text-primary">${PRICING.basic.setupFee.launch}</span> (one-time)
                </p>
                <div className="bg-primary/5 border border-primary/20 p-3 rounded-lg mb-6">
                  <p className="text-sm font-semibold text-primary">First Year: ${PRICING.basic.firstYearTotal.annualLaunch}</p>
                  <p className="text-xs text-muted-foreground mt-1">Then ${PRICING.basic.renewal.annualLaunch}/year forever</p>
                  <p className="text-xs font-bold text-primary mt-2">⚡ Legacy pricing - never increases!</p>
                  <p className="text-xs font-semibold text-primary mt-1">💰 Save $31/year vs monthly</p>
                </div>
                <ul className="space-y-3 mb-6">
                  {[
                    "Custom domain name",
                    "Business description",
                    "Contact information",
                    "Business hours",
                    "Up to 3 photos",
                    "Email support (2 business days)",
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/signup?plan=basic-annual">
                  <Button className="w-full" size="lg">
                    Start with Annual
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
              🤔 Frequently Asked Questions
            </h2>
            <p className="text-center text-muted-foreground mb-12">Everything you need to know</p>
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-bold text-lg mb-2">What if I don't like my website?</h3>
                  <p className="text-muted-foreground text-sm">
                    We offer a 14-day money-back guarantee. If you're not satisfied with your website, 
                    contact us within 14 days and we'll refund you in full - no questions asked.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-bold text-lg mb-2">Can I change my website later?</h3>
                  <p className="text-muted-foreground text-sm">
                    Yes! You can update your photos, contact info, business details, colors and template anytime.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-bold text-lg mb-2">Do I need my own domain name?</h3>
                  <p className="text-muted-foreground text-sm">
                    Not yet! We're adding custom domain registration soon. For now, you'll get a 
                    yourcompany.1pageco.com subdomain.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-bold text-lg mb-2">What happens after I sign up?</h3>
                  <p className="text-muted-foreground text-sm">
                    Immediately after payment, you'll answer 5 questions about your business, choose a template, 
                    pick colors, and upload 3 photos and your logo. Your site goes live in about 10 minutes.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-bold text-lg mb-2">Can I cancel anytime?</h3>
                  <p className="text-muted-foreground text-sm">
                    Yes! Monthly plans can be cancelled anytime. Plans are non-refundable after 14 days, 
                    but you can choose not to renew.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-bold text-lg mb-2">What if I locked in at $149 - does my price ever increase?</h3>
                  <p className="text-muted-foreground text-sm">
                    Never! Launch special customers keep $149/year pricing forever as long as your account 
                    stays active. That's our promise.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Guarantee - Q10: What do I have to lose? */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block p-4 bg-primary/10 rounded-full mb-6">
              <Shield className="h-16 w-16 text-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              14-Day Money-Back Guarantee
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Try 1PageCo risk-free for 14 days. If you're not completely satisfied, 
              we'll refund you in full—no questions asked.
            </p>
            <p className="text-lg">
              You have nothing to lose and a professional online presence to gain.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Take Your Business Online?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join hundreds of small businesses already growing with 1PageCo
          </p>
          <Link href="/signup">
            <Button size="lg" variant="secondary" className="text-lg px-8">
              Get Started Now <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <p className="mt-6 text-sm opacity-75">
            No credit card required to see your options • Cancel anytime
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-muted/50 border-t">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <img src={APP_LOGO} alt="1PageCo" className="h-20 mb-4" />
              <p className="text-sm text-muted-foreground">
                Affordable one-page websites for small businesses
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#pricing" className="hover:text-foreground">Pricing</a></li>
                <li><a href="/templates" className="hover:text-foreground">Examples</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="/help" className="hover:text-foreground">Help Center</a></li>
                <li><a href="/contact" className="hover:text-foreground">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="/privacy" className="hover:text-foreground">Privacy Policy</a></li>
                <li><a href="/terms" className="hover:text-foreground">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
            © 2025 1PageCo. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

