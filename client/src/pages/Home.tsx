import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Check, ArrowRight, ShieldCheck, PenTool, DollarSign, Settings } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-background text-foreground selection:bg-primary/20">
      {/* Navigation */}
      <header className="border-b border-border/40 sticky top-0 bg-background/80 backdrop-blur-md z-50">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="font-serif text-2xl font-bold tracking-tight text-primary">1PageCo.</div>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#process" className="hover:text-foreground transition-colors">Process</a>
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
            <a href="#faq" className="hover:text-foreground transition-colors">FAQ</a>
          </nav>
          <div className="flex items-center gap-4">
            <Button variant="outline" className="hidden sm:inline-flex border-primary/20 hover:bg-primary/5">
              Client Login
            </Button>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm">
              Book Consultation
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-24 pb-32 md:pt-32 md:pb-40 overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-[0.03] mix-blend-multiply pointer-events-none"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8 border border-primary/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Premium Hand-Crafted Websites
              </div>
              <h1 className="font-serif text-5xl md:text-7xl font-bold tracking-tight text-foreground mb-8 leading-[1.1]">
                Your Website. Your Control. <br className="hidden md:block" />
                <span className="text-primary italic font-normal">Your Business Online</span> - Without the Hassle.
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
                A professional one-page website, hand-crafted for your business. No templates. No hostage situations. Just a real website you own, built by a real person.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" className="h-14 px-8 text-lg w-full sm:w-auto shadow-lg shadow-primary/20 group">
                  Book Your Free Consultation
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
              <p className="mt-6 text-sm text-muted-foreground font-medium">
                One 60-minute call. Live in 3-5 days. $297 setup + $29.97/month.
              </p>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section id="process" className="py-24 bg-secondary/30 border-y border-border/50">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">How It Works</h2>
              <p className="text-lg text-muted-foreground">We've replaced the complicated tech setup with a simple human conversation.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {[
                {
                  step: "01",
                  title: "Free Strategy Call",
                  time: "60 minutes",
                  desc: "We talk about your business, your customers, and your goals. No tech jargon - just a real conversation."
                },
                {
                  step: "02",
                  title: "We Build It For You",
                  time: "3-5 days",
                  desc: "A real person (not AI) hand-crafts your website with strategic copy, professional design, and everything you need to convert visitors into customers."
                },
                {
                  step: "03",
                  title: "You Own It Forever",
                  time: "Ongoing",
                  desc: "Your domain, your logins, your website. We host it, maintain it, and support it - but YOU own it. No hostages here."
                }
              ].map((item, i) => (
                <div key={i} className="relative p-8 bg-background border border-border rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="text-primary/20 font-serif text-6xl font-bold absolute top-4 right-6 pointer-events-none select-none">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold mb-2 mt-4">{item.title}</h3>
                  <div className="text-sm font-medium text-primary mb-4">{item.time}</div>
                  <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Your Website. Your Control. */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
              <div>
                <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Most Agencies Hold Your Website Hostage. <span className="text-primary italic">We Don't.</span>
                </h2>
                <div className="space-y-6 text-lg text-muted-foreground">
                  <p>
                    Ever tried to leave your web designer? Most agencies lock you into their platforms, control your logins, and make leaving a nightmare.
                  </p>
                  <p className="font-medium text-foreground">Not us.</p>
                  <p>With 1PageCo:</p>
                  <ul className="space-y-4 mt-4">
                    {[
                      "You own your domain name",
                      "You control your own logins",
                      "You can leave anytime - no drama, no fees",
                      "We don't touch your site without permission",
                      "Your content is yours. Forever."
                    ].map((point, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="mt-1 bg-primary/10 p-1 rounded-full text-primary">
                          <Check className="h-4 w-4" />
                        </div>
                        <span className="text-foreground">{point}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="pt-4 font-serif text-xl text-foreground italic">This is how it should be.</p>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square rounded-2xl overflow-hidden border border-border shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop" 
                    alt="Business owner working" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-8 -left-8 bg-background p-6 rounded-xl border border-border shadow-xl max-w-xs hidden md:block">
                  <div className="flex items-center gap-4 mb-2">
                    <ShieldCheck className="h-8 w-8 text-primary" />
                    <div className="font-bold text-lg">100% Ownership</div>
                  </div>
                  <p className="text-sm text-muted-foreground">You hold the keys to your digital property. Always.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Real Copy That Actually Converts */}
        <section className="py-24 bg-foreground text-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
              <div className="order-2 lg:order-1 relative">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?q=80&w=2070&auto=format&fit=crop" 
                    alt="Writing copy" 
                    className="w-full h-full object-cover opacity-90"
                  />
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 leading-tight text-white">
                  Strategic Copy + SEO. <br/><span className="text-primary/80 italic">Not AI Fluff.</span>
                </h2>
                <div className="space-y-6 text-lg text-white/70">
                  <p>
                    Most cheap websites are filled with generic AI-generated text that sounds like every other website on the internet. It doesn't connect with your customers. It doesn't rank on Google. It doesn't convert.
                  </p>
                  <p className="font-medium text-white">We do it differently.</p>
                  <p>Every 1PageCo website includes:</p>
                  <ul className="space-y-4 mt-4">
                    {[
                      "Strategic sales copy written using proven conversion frameworks (AIDA, PAS, and more)",
                      "Real SEO optimization so you actually get found on Google",
                      "Copy that speaks directly to YOUR customers in YOUR voice",
                      "Messaging that turns visitors into paying customers",
                      "No empty AI-generated text that fills space but says nothing"
                    ].map((point, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="mt-1 bg-primary/20 p-1 rounded-full text-primary">
                          <Check className="h-4 w-4" />
                        </div>
                        <span className="text-white/90">{point}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="pt-4 font-serif text-xl text-white italic">Your website should work FOR your business. Not just exist online.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-secondary/30 border-y border-border/50">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Premium Simplicity</h2>
              <p className="text-lg text-muted-foreground">We're not the cheapest DIY option. We're the hassle-free "done for you" option that respects your time and ownership.</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {[
                {
                  icon: <PenTool className="h-6 w-6" />,
                  title: "Hand-Crafted Quality",
                  desc: "Every website is built by a real person who takes the time to understand your business. No cookie-cutter templates. No AI-generated fluff."
                },
                {
                  icon: <Check className="h-6 w-6" />,
                  title: "Strategic Copy + SEO",
                  desc: "Real sales copy written with proven conversion frameworks. Real SEO that helps you rank on Google. No empty AI text."
                },
                {
                  icon: <DollarSign className="h-6 w-6" />,
                  title: "Truly Affordable",
                  desc: "Starting at just 99¢/day. Less than your morning coffee, with no hidden fees or surprise charges."
                },
                {
                  icon: <Settings className="h-6 w-6" />,
                  title: "You're In Control",
                  desc: "Update anytime, cancel anytime, or leave with your website intact. No contracts, no hostage situations."
                }
              ].map((feature, i) => (
                <Card key={i} className="border-border/60 shadow-sm hover:shadow-md transition-shadow bg-background">
                  <CardContent className="p-8">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-6">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Frustrations Section */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto bg-background border border-border rounded-2xl p-8 md:p-12 shadow-xl">
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-8 text-center">Tired of These Common Website Frustrations?</h2>
              <div className="grid md:grid-cols-2 gap-x-12 gap-y-6">
                {[
                  "Website builders that are \"free\" until you need basic features",
                  "Agencies charging $2,000-$5,000 for a simple one-page site",
                  "Complicated platforms that require hours of YouTube tutorials",
                  "Designers who hold your website hostage when you want to leave",
                  "Generic AI-generated copy that doesn't convert visitors",
                  "Hidden fees, contracts, and surprise charges",
                  "Spending 3-5 hours/month fighting with your own website"
                ].map((point, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="mt-1 text-destructive font-bold text-lg leading-none">✕</div>
                    <span className="text-muted-foreground">{point}</span>
                  </div>
                ))}
              </div>
              <div className="mt-10 text-center pt-8 border-t border-border/50">
                <p className="font-serif text-2xl text-foreground italic">You deserve better. Your business deserves better.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Why One Page? */}
        <section className="py-24 bg-secondary/30 border-y border-border/50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8 text-center">
                Why Just One Page? <br/>
                <span className="text-primary italic text-3xl md:text-4xl">Because That's All Most Businesses Need.</span>
              </h2>
              
              <div className="prose prose-lg max-w-none text-muted-foreground">
                <p>
                  You've probably been told you need a "real" website with an About page, Services page, Blog, Portfolio, Contact page, Team page, Testimonials page...
                </p>
                <p className="font-medium text-foreground text-xl">That's overkill for most small businesses.</p>
                
                <div className="bg-background p-8 rounded-xl border border-border my-10 shadow-sm">
                  <p className="font-bold text-foreground mb-4">Here's the truth: Your customers don't want to click through 15 pages. They want to know three things:</p>
                  <ol className="list-decimal pl-5 space-y-2 font-medium text-foreground">
                    <li>What you do</li>
                    <li>If they can trust you</li>
                    <li>How to contact you</li>
                  </ol>
                  <p className="mt-6 mb-0">A well-crafted one-page website delivers all three instantly - no navigation confusion, no lost visitors, no wasted time.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-12">
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-4">One-page websites are perfect for:</h3>
                    <ul className="space-y-3">
                      {[
                        "Local service businesses (trades, contractors, salons)",
                        "Solo entrepreneurs and consultants",
                        "Side hustlers and hobby businesses",
                        "Farmers market vendors and craft makers",
                        "Home-based service providers",
                        "Anyone with a focused, single offer"
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-2">Need more pages later?</h3>
                      <p>No problem. We add additional pages for just $195 each - whether at setup or later as your business grows. Start simple, expand when you're ready.</p>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-2">When you might need more pages right away:</h3>
                      <p>If you sell dozens of products online, run a blog, or need detailed service pages for SEO - we'll talk about that on your consultation call. We'd rather build you the right site than the wrong one.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What You Bring */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="flex flex-col md:flex-row gap-12 items-center">
                <div className="md:w-1/3">
                  <div className="aspect-square rounded-full overflow-hidden border-8 border-secondary shadow-xl">
                    <img 
                      src="https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=2070&auto=format&fit=crop" 
                      alt="Collaboration" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="md:w-2/3">
                  <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">A Quick Note on Content</h2>
                  <p className="text-lg text-muted-foreground mb-6">To build your website, we'll need a few things from you:</p>
                  
                  <ul className="space-y-3 mb-8">
                    {[
                      "Your business information (hours, contact info, services)",
                      "Your logo (if you have one - we can work without it)",
                      "A few photos of your work, products, or business (3-5 is ideal)",
                      "Any existing branding materials (colors, fonts you love)"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-foreground">
                        <div className="mt-1 bg-primary/10 p-1 rounded-full text-primary shrink-0">
                          <Check className="h-3 w-3" />
                        </div>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <div className="space-y-4 text-muted-foreground">
                    <p><strong className="text-foreground">Don't have photos yet?</strong> No problem. We can use professional stock imagery or create custom AI-generated images to get you launched. You can swap them out for real photos anytime - we'll update your site for free.</p>
                    <p><strong className="text-foreground">Don't have a logo?</strong> We can work with a text-based logo to start. When you're ready for a custom logo, we can help with that too.</p>
                    <p className="font-serif italic text-xl text-foreground pt-2">We make this as easy as possible. You don't need to be a designer or marketer - you just need to know your business.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-24 bg-foreground text-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-white">Simple, Transparent Pricing</h2>
              <p className="text-lg text-white/70">Choose the plan that's right for your business</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {/* Monthly Plan */}
              <Card className="bg-background text-foreground border-none shadow-xl flex flex-col">
                <CardContent className="p-8 flex-1 flex flex-col">
                  <div className="mb-8">
                    <h3 className="text-2xl font-bold mb-2">MONTHLY</h3>
                    <div className="flex items-baseline gap-1 mb-2">
                      <span className="text-4xl font-bold">$29.97</span>
                      <span className="text-muted-foreground">/month</span>
                    </div>
                    <p className="text-sm font-medium text-primary">+ $297 one-time setup fee</p>
                  </div>
                  
                  <ul className="space-y-4 mb-8 flex-1">
                    {[
                      "One 60-minute strategy call",
                      "Hand-crafted one-page website",
                      "Strategic sales copy (AIDA/PAS frameworks)",
                      "Real SEO optimization",
                      "Mobile-optimized design",
                      "Hosting & SSL certificate",
                      "Monthly updates included",
                      "You own your domain & logins",
                      "Cancel anytime",
                      "Additional pages: $195 each"
                    ].map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-primary shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button size="lg" className="w-full h-14 text-lg" variant="outline">
                    Book Free Consultation
                  </Button>
                </CardContent>
              </Card>

              {/* Annual Plan */}
              <Card className="bg-primary text-primary-foreground border-none shadow-2xl relative flex flex-col transform md:-translate-y-4">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-foreground text-background px-4 py-1 rounded-full text-sm font-bold tracking-wider uppercase">
                  Best Value
                </div>
                <CardContent className="p-8 flex-1 flex flex-col">
                  <div className="mb-8">
                    <h3 className="text-2xl font-bold mb-2">ANNUAL</h3>
                    <div className="flex items-baseline gap-1 mb-2">
                      <span className="text-4xl font-bold">$299</span>
                      <span className="text-primary-foreground/80">/year</span>
                    </div>
                    <p className="text-sm font-medium text-primary-foreground/90 mb-1">+ $297 one-time setup fee</p>
                    <p className="text-sm font-bold bg-white/20 inline-block px-2 py-0.5 rounded text-white">Save ~$60/year</p>
                  </div>
                  
                  <ul className="space-y-4 mb-8 flex-1">
                    <li className="flex items-start gap-3 font-bold">
                      <Check className="h-5 w-5 shrink-0" />
                      <span>Everything in Monthly, plus:</span>
                    </li>
                    {[
                      "2 months free",
                      "Priority support",
                      "Annual strategy check-in",
                      "Additional pages: $195 each"
                    ].map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check className="h-5 w-5 shrink-0" />
                        <span className="text-primary-foreground/90">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button size="lg" className="w-full h-14 text-lg bg-background text-foreground hover:bg-background/90">
                    Book Free Consultation
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-24 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Frequently Asked Questions</h2>
              <p className="text-lg text-muted-foreground">Everything you need to know</p>
            </div>
            
            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="w-full bg-background rounded-xl border border-border px-6 py-2 shadow-sm">
                {[
                  {
                    q: "How long does it take to build my website?",
                    a: "After our 60-minute strategy call, we typically have your website live within 3-5 business days."
                  },
                  {
                    q: "Who owns my website?",
                    a: "You do. Your domain, your logins, your content. We just host and maintain it for you. If you ever want to leave, you can take everything with you."
                  },
                  {
                    q: "Can I update my website myself?",
                    a: "You can request unlimited updates from us (included in your monthly fee), OR we can give you access to edit it yourself - your choice."
                  },
                  {
                    q: "Do you use AI to write my website content?",
                    a: "No. Every word of copy is written strategically using proven conversion frameworks like AIDA and PAS. We write copy that actually connects with your audience and drives action - not generic AI fluff that fills space."
                  },
                  {
                    q: "Do you do SEO?",
                    a: "Yes, real SEO is included in every website. Proper meta tags, schema markup, optimized headings, and copy written with search intent in mind. Your website will be built to rank."
                  },
                  {
                    q: "Can a one-page website rank on Google?",
                    a: "Yes, for local searches and focused keywords. We optimize your page for your primary services and location (e.g., \"plumber in Vernon BC\"). For most local small businesses, this is exactly what you need."
                  },
                  {
                    q: "What if I need more than one page?",
                    a: "We can add additional pages for $195 each - either at setup or later as your business grows. Most small businesses do great with just one well-crafted page, but we're happy to expand your site whenever you're ready."
                  },
                  {
                    q: "What do I need to provide?",
                    a: "Your business info, a few photos (3-5 ideal), and your logo if you have one. Don't have photos yet? We can use professional stock imagery or custom AI-generated images to launch, then swap them out when you're ready - at no extra charge."
                  },
                  {
                    q: "What if I don't like my website?",
                    a: "We offer a 14-day money-back guarantee. If you're not happy, we refund you in full."
                  },
                  {
                    q: "Do you use templates?",
                    a: "No. Every website is hand-crafted based on your business, your brand, and your goals. No cookie-cutter designs."
                  },
                  {
                    q: "What's included in the setup fee?",
                    a: "The $297 setup covers your 60-minute strategy call, custom design, strategic sales copywriting, SEO optimization, initial imagery, mobile optimization, and launch. Everything you need to go live."
                  }
                ].map((faq, i) => (
                  <AccordionItem key={i} value={`item-${i}`} className="border-b border-border/50 last:border-0">
                    <AccordionTrigger className="text-left font-bold text-lg hover:text-primary py-6">{faq.q}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-32 bg-background border-t border-border/50 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-primary/5 blur-3xl rounded-full pointer-events-none"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-serif text-5xl md:text-6xl font-bold mb-8 leading-tight">
                Ready for a Website <br/><span className="text-primary italic">You Actually Own?</span>
              </h2>
              <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
                Let's hop on a free 15-minute call. No pressure, no sales pitch - just a real conversation about what your business needs.
              </p>
              <Button size="lg" className="h-16 px-10 text-xl shadow-xl shadow-primary/20 group">
                Book Your Free Call
                <ArrowRight className="ml-2 h-6 w-6 group-hover:translate-x-1 transition-transform" />
              </Button>
              <p className="mt-6 text-sm text-muted-foreground font-medium">
                No credit card required • Cancel anytime • 14-day money-back guarantee
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-foreground text-background/60 py-12 border-t border-white/10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="font-serif text-2xl font-bold text-white">1PageCo.</div>
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
            <div className="text-sm">
              &copy; {new Date().getFullYear()} 1PageCo. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
